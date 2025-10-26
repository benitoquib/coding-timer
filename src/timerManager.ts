import * as vscode from 'vscode';

export interface DailyStats {
    date: string; // YYYY-MM-DD
    totalMinutes: number;
    sessions: Session[];
    gitRepos: { [repoName: string]: number }; // minutos por repo
}

export interface Session {
    startTime: number;
    endTime?: number;
    minutes: number;
}

export class TimerManager {
    private context: vscode.ExtensionContext;
    private currentSessionStart: number | null = null;
    private lastActivityTime: number | null = null;
    private todayMinutes: number = 0;
    private currentDate: string;
    private inactivityTimer: NodeJS.Timeout | null = null;
    private updateInterval: NodeJS.Timeout | null = null;
    private currentRepo: string | null = null;

    constructor(context: vscode.ExtensionContext) {
        this.context = context;
        this.currentDate = this.getTodayDate();
        this.loadTodayStats();
        this.checkForNewDay();
        this.startSession();
        
        // Actualizar cada minuto
        this.updateInterval = setInterval(() => {
            this.updateCurrentSession();
        }, 60000); // 60 segundos
    }

    private getTodayDate(): string {
        const now = new Date();
        return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    }

    private loadTodayStats() {
        const today = this.getTodayDate();
        const stats: DailyStats = this.context.globalState.get(`stats_${today}`) || {
            date: today,
            totalMinutes: 0,
            sessions: [],
            gitRepos: {}
        };
        this.todayMinutes = stats.totalMinutes;
    }

    private async saveStats() {
        const stats: DailyStats = this.context.globalState.get(`stats_${this.currentDate}`) || {
            date: this.currentDate,
            totalMinutes: 0,
            sessions: [],
            gitRepos: {}
        };

        stats.totalMinutes = this.todayMinutes;

        // Si hay sesión activa, actualizar o agregar
        if (this.currentSessionStart) {
            const sessionMinutes = Math.floor((Date.now() - this.currentSessionStart) / 60000);
            const lastSession = stats.sessions[stats.sessions.length - 1];
            
            if (lastSession && !lastSession.endTime) {
                lastSession.minutes = sessionMinutes;
            } else {
                stats.sessions.push({
                    startTime: this.currentSessionStart,
                    minutes: sessionMinutes
                });
            }

            // Actualizar tiempo por repo
            if (this.currentRepo) {
                stats.gitRepos[this.currentRepo] = (stats.gitRepos[this.currentRepo] || 0) + 1;
            }
        }

        await this.context.globalState.update(`stats_${this.currentDate}`, stats);
    }

    private checkForNewDay() {
        setInterval(() => {
            const today = this.getTodayDate();
            if (today !== this.currentDate) {
                this.currentDate = today;
                this.todayMinutes = 0;
                this.loadTodayStats();
            }
        }, 60000); // Verificar cada minuto
    }

    public startSession() {
        if (!this.currentSessionStart) {
            this.currentSessionStart = Date.now();
            this.lastActivityTime = Date.now();
            this.detectCurrentRepo();
        }
    }

    public recordActivity() {
        this.lastActivityTime = Date.now();
        
        if (!this.currentSessionStart) {
            this.startSession();
        }

        // Reiniciar timer de inactividad
        if (this.inactivityTimer) {
            clearTimeout(this.inactivityTimer);
        }

        const config = vscode.workspace.getConfiguration('codeTimeMeter');
        const inactivityTimeout = config.get<number>('inactivityTimeout', 5);

        this.inactivityTimer = setTimeout(() => {
            this.pauseSession();
        }, inactivityTimeout * 60 * 1000);
    }

    private pauseSession() {
        if (this.currentSessionStart) {
            const sessionMinutes = Math.floor((Date.now() - this.currentSessionStart) / 60000);
            this.todayMinutes += sessionMinutes;
            
            // Finalizar sesión actual
            const stats: DailyStats = this.context.globalState.get(`stats_${this.currentDate}`) || {
                date: this.currentDate,
                totalMinutes: 0,
                sessions: [],
                gitRepos: {}
            };

            const lastSession = stats.sessions[stats.sessions.length - 1];
            if (lastSession && !lastSession.endTime) {
                lastSession.endTime = Date.now();
                lastSession.minutes = sessionMinutes;
            }

            this.currentSessionStart = null;
            this.saveStats();
        }
    }

    private updateCurrentSession() {
        if (this.currentSessionStart) {
            const sessionMinutes = Math.floor((Date.now() - this.currentSessionStart) / 60000);
            
            // Actualizar minutos del día
            const previousTotal = this.todayMinutes;
            const stats: DailyStats = this.context.globalState.get(`stats_${this.currentDate}`) || {
                date: this.currentDate,
                totalMinutes: 0,
                sessions: [],
                gitRepos: {}
            };
            
            // Calcular total de sesiones previas
            const previousSessionsTotal = stats.sessions
                .filter(s => s.endTime)
                .reduce((sum, s) => sum + s.minutes, 0);
            
            this.todayMinutes = previousSessionsTotal + sessionMinutes;
            this.saveStats();
        }
    }

    public getTodayMinutes(): number {
        return this.todayMinutes;
    }

    public async resetToday() {
        this.todayMinutes = 0;
        this.currentSessionStart = null;
        await this.context.globalState.update(`stats_${this.currentDate}`, {
            date: this.currentDate,
            totalMinutes: 0,
            sessions: [],
            gitRepos: {}
        });
    }

    public async getWeeklyStats(): Promise<DailyStats[]> {
        const stats: DailyStats[] = [];
        const today = new Date();
        
        for (let i = 6; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            const dateStr = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
            
            const dayStats: DailyStats = this.context.globalState.get(`stats_${dateStr}`) || {
                date: dateStr,
                totalMinutes: 0,
                sessions: [],
                gitRepos: {}
            };
            
            stats.push(dayStats);
        }
        
        return stats;
    }

    public async getGitStats(): Promise<{ [repoName: string]: number }> {
        const allRepos: { [repoName: string]: number } = {};
        const keys = this.context.globalState.keys();
        
        for (const key of keys) {
            if (key.startsWith('stats_')) {
                const stats: DailyStats | undefined = this.context.globalState.get(key);
                if (stats && stats.gitRepos) {
                    for (const [repo, minutes] of Object.entries(stats.gitRepos)) {
                        allRepos[repo] = (allRepos[repo] || 0) + minutes;
                    }
                }
            }
        }
        
        return allRepos;
    }

    private async detectCurrentRepo() {
        const config = vscode.workspace.getConfiguration('codeTimeMeter');
        const trackGit = config.get<boolean>('trackGitRepositories', true);
        
        if (!trackGit) {
            return;
        }

        try {
            const gitExtension = vscode.extensions.getExtension('vscode.git')?.exports;
            const git = gitExtension?.getAPI(1);
            
            if (git && git.repositories.length > 0) {
                const repo = git.repositories[0];
                const rootUri = repo.rootUri;
                if (rootUri) {
                    this.currentRepo = rootUri.fsPath.split(/[\\/]/).pop() || null;
                }
            }
        } catch (error) {
            // Git no disponible
            this.currentRepo = null;
        }
    }

    public dispose() {
        if (this.inactivityTimer) {
            clearTimeout(this.inactivityTimer);
        }
        if (this.updateInterval) {
            clearInterval(this.updateInterval);
        }
        this.pauseSession();
    }
}
