import * as vscode from 'vscode';
import { TimerManager, DailyStats } from './timerManager';

export class StatsViewManager {
    private timerManager: TimerManager;

    constructor(timerManager: TimerManager) {
        this.timerManager = timerManager;
    }

    public async showDailyStats() {
        const minutes = this.timerManager.getTodayMinutes();
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;

        const message = `
📊 **Estadísticas de Hoy**

⏱️ Tiempo total: ${hours}h ${mins}m
📅 Fecha: ${new Date().toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}

¡Sigue así! 💪
        `;

        const action = await vscode.window.showInformationMessage(
            message,
            'Ver Estadísticas Semanales',
            'Ver Stats por Repo',
            'Cerrar'
        );

        if (action === 'Ver Estadísticas Semanales') {
            this.showWeeklyStats();
        } else if (action === 'Ver Stats por Repo') {
            this.showGitStats();
        }
    }

    public async showWeeklyStats() {
        const weeklyStats = await this.timerManager.getWeeklyStats();
        
        const panel = vscode.window.createWebviewPanel(
            'codeTimeMeterWeekly',
            '📊 Estadísticas Semanales - Code Time Meter',
            vscode.ViewColumn.One,
            {
                enableScripts: true
            }
        );

        panel.webview.html = this.getWeeklyStatsHtml(weeklyStats);
    }

    private getWeeklyStatsHtml(stats: DailyStats[]): string {
        const maxMinutes = Math.max(...stats.map(s => s.totalMinutes), 1);
        
        const daysOfWeek = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
        const totalMinutes = stats.reduce((sum, s) => sum + s.totalMinutes, 0);
        const avgMinutes = Math.floor(totalMinutes / 7);
        const totalHours = Math.floor(totalMinutes / 60);
        const totalMins = totalMinutes % 60;

        let chartHtml = '';
        stats.forEach((dayStat, index) => {
            const date = new Date(dayStat.date);
            const dayName = daysOfWeek[date.getDay()];
            const hours = Math.floor(dayStat.totalMinutes / 60);
            const mins = dayStat.totalMinutes % 60;
            const heightPercent = (dayStat.totalMinutes / maxMinutes) * 100;
            
            const color = dayStat.totalMinutes > avgMinutes ? '#4CAF50' : '#2196F3';
            
            chartHtml += `
                <div class="bar-container">
                    <div class="bar-label">${hours}h ${mins}m</div>
                    <div class="bar" style="height: ${heightPercent}%; background-color: ${color};">
                    </div>
                    <div class="day-label">${dayName}</div>
                    <div class="date-label">${date.getDate()}/${date.getMonth() + 1}</div>
                </div>
            `;
        });

        return `<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Estadísticas Semanales</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
            padding: 20px;
            background-color: var(--vscode-editor-background);
            color: var(--vscode-editor-foreground);
        }
        h1 {
            text-align: center;
            margin-bottom: 10px;
        }
        .summary {
            text-align: center;
            margin-bottom: 30px;
            padding: 20px;
            background-color: var(--vscode-editor-inactiveSelectionBackground);
            border-radius: 8px;
        }
        .summary h2 {
            margin: 5px 0;
            color: #4CAF50;
        }
        .summary p {
            margin: 5px 0;
            opacity: 0.8;
        }
        .chart {
            display: flex;
            justify-content: space-around;
            align-items: flex-end;
            height: 300px;
            margin: 40px 0;
            padding: 20px;
            background-color: var(--vscode-editor-inactiveSelectionBackground);
            border-radius: 8px;
        }
        .bar-container {
            display: flex;
            flex-direction: column;
            align-items: center;
            flex: 1;
            height: 100%;
            position: relative;
        }
        .bar {
            width: 60px;
            min-height: 5px;
            border-radius: 4px 4px 0 0;
            margin-top: auto;
            transition: all 0.3s ease;
        }
        .bar:hover {
            opacity: 0.8;
            transform: translateY(-5px);
        }
        .bar-label {
            font-size: 11px;
            font-weight: bold;
            margin-bottom: 5px;
            position: absolute;
            top: 0;
        }
        .day-label {
            margin-top: 8px;
            font-weight: bold;
            font-size: 13px;
        }
        .date-label {
            font-size: 11px;
            opacity: 0.6;
            margin-top: 2px;
        }
        .stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 15px;
            margin-top: 30px;
        }
        .stat-card {
            padding: 15px;
            background-color: var(--vscode-editor-inactiveSelectionBackground);
            border-radius: 8px;
            text-align: center;
        }
        .stat-card h3 {
            margin: 0 0 10px 0;
            font-size: 14px;
            opacity: 0.7;
        }
        .stat-card .value {
            font-size: 24px;
            font-weight: bold;
            color: #2196F3;
        }
        .emoji {
            font-size: 32px;
            margin-bottom: 10px;
        }
    </style>
</head>
<body>
    <h1>📊 Estadísticas Semanales</h1>
    
    <div class="summary">
        <div class="emoji">⏱️</div>
        <h2>${totalHours}h ${totalMins}m</h2>
        <p>Total esta semana</p>
    </div>

    <div class="chart">
        ${chartHtml}
    </div>

    <div class="stats-grid">
        <div class="stat-card">
            <h3>📈 Promedio Diario</h3>
            <div class="value">${Math.floor(avgMinutes / 60)}h ${avgMinutes % 60}m</div>
        </div>
        <div class="stat-card">
            <h3>🏆 Mejor Día</h3>
            <div class="value">${Math.floor(Math.max(...stats.map(s => s.totalMinutes)) / 60)}h</div>
        </div>
        <div class="stat-card">
            <h3>🔥 Días Activos</h3>
            <div class="value">${stats.filter(s => s.totalMinutes > 0).length}/7</div>
        </div>
        <div class="stat-card">
            <h3>💪 Sesiones</h3>
            <div class="value">${stats.reduce((sum, s) => sum + s.sessions.length, 0)}</div>
        </div>
    </div>

    <script>
        // Animación de entrada
        window.addEventListener('load', () => {
            const bars = document.querySelectorAll('.bar');
            bars.forEach((bar, index) => {
                setTimeout(() => {
                    bar.style.opacity = '0';
                    bar.style.opacity = '1';
                }, index * 100);
            });
        });
    </script>
</body>
</html>`;
    }

    public async showGitStats() {
        const gitStats = await this.timerManager.getGitStats();
        const entries = Object.entries(gitStats).sort((a, b) => b[1] - a[1]);

        if (entries.length === 0) {
            vscode.window.showInformationMessage('No hay estadísticas de repositorios Git disponibles.');
            return;
        }

        const panel = vscode.window.createWebviewPanel(
            'codeTimeMeterGit',
            '🔧 Tiempo por Repositorio - Code Time Meter',
            vscode.ViewColumn.One,
            {}
        );

        const items = entries.map(([repo, minutes]) => {
            const hours = Math.floor(minutes / 60);
            const mins = minutes % 60;
            return `
                <div class="repo-item">
                    <div class="repo-name">📁 ${repo}</div>
                    <div class="repo-time">${hours}h ${mins}m</div>
                </div>
            `;
        }).join('');

        panel.webview.html = `<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Tiempo por Repositorio</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
            padding: 20px;
            background-color: var(--vscode-editor-background);
            color: var(--vscode-editor-foreground);
        }
        h1 {
            text-align: center;
            margin-bottom: 30px;
        }
        .repo-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 15px 20px;
            margin-bottom: 10px;
            background-color: var(--vscode-editor-inactiveSelectionBackground);
            border-radius: 8px;
            transition: transform 0.2s;
        }
        .repo-item:hover {
            transform: translateX(5px);
        }
        .repo-name {
            font-weight: bold;
            font-size: 16px;
        }
        .repo-time {
            font-size: 18px;
            color: #4CAF50;
            font-weight: bold;
        }
    </style>
</head>
<body>
    <h1>🔧 Tiempo por Repositorio</h1>
    ${items}
</body>
</html>`;
    }
}
