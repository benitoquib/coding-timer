import * as vscode from 'vscode';
import { TimerManager } from './timerManager';

export class StatusBarManager {
    private statusBarItem: vscode.StatusBarItem;
    private timerManager: TimerManager;
    private updateInterval: NodeJS.Timeout | null = null;

    constructor(timerManager: TimerManager) {
        this.timerManager = timerManager;
        
        // Crear el item de la barra de estado
        this.statusBarItem = vscode.window.createStatusBarItem(
            vscode.StatusBarAlignment.Right,
            100
        );
        
        this.statusBarItem.command = 'code-time-meter.showStats';
        this.statusBarItem.show();
        
        // Actualizar cada 10 segundos
        this.updateDisplay();
        this.updateInterval = setInterval(() => {
            this.updateDisplay();
        }, 10000);
    }

    private formatTime(minutes: number): string {
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;
        
        if (hours > 0) {
            return `${hours}h ${mins}m`;
        } else {
            return `${mins}m`;
        }
    }

    public updateDisplay() {
        const minutes = this.timerManager.getTodayMinutes();
        const timeStr = this.formatTime(minutes);
        
        this.statusBarItem.text = `⏱️ ${timeStr} coding today`;
        this.statusBarItem.tooltip = `Has programado ${timeStr} hoy. Click para ver estadísticas.`;
    }

    public dispose() {
        if (this.updateInterval) {
            clearInterval(this.updateInterval);
        }
        this.statusBarItem.dispose();
    }
}
