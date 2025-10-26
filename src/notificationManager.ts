import * as vscode from 'vscode';
import { TimerManager } from './timerManager';

export class NotificationManager {
    private timerManager: TimerManager;
    private lastNotificationTime: number = 0;
    private checkInterval: NodeJS.Timeout | null = null;

    constructor(timerManager: TimerManager) {
        this.timerManager = timerManager;
        
        // Verificar cada 5 minutos si hay que mostrar notificación
        this.checkInterval = setInterval(() => {
            this.checkForNotification();
        }, 5 * 60 * 1000); // 5 minutos
    }

    private checkForNotification() {
        const config = vscode.workspace.getConfiguration('codeTimeMeter');
        const breakReminder = config.get<boolean>('breakReminder', true);
        
        if (!breakReminder) {
            return;
        }

        const breakInterval = config.get<number>('breakReminderInterval', 120); // minutos
        const minutes = this.timerManager.getTodayMinutes();
        const now = Date.now();

        // Si ha pasado suficiente tiempo desde la última notificación
        if (now - this.lastNotificationTime > breakInterval * 60 * 1000) {
            this.showBreakReminder(minutes);
            this.lastNotificationTime = now;
        }
    }

    private showBreakReminder(minutes: number) {
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;
        
        let message: string;
        
        if (hours >= 4) {
            message = `🔥 ¡Increíble! Llevas ${hours}h ${mins}m programando hoy. ¡Eres una máquina! Pero recuerda tomar un descanso largo ;)`;
        } else if (hours >= 2) {
            message = `💪 ¡Llevas ${hours}h ${mins}m programando hoy! Es hora de tomar un descanso ;)`;
        } else if (hours >= 1) {
            message = `⏱️ Llevas ${hours}h ${mins}m programando. Considera tomar un pequeño descanso 🚶`;
        } else if (minutes >= 30) {
            message = `✨ Llevas ${mins}m programando. ¡Buen ritmo! Recuerda mantenerte hidratado 💧`;
        } else {
            return; // No mostrar notificación si es muy poco tiempo
        }

        vscode.window.showInformationMessage(message, 'Ver Estadísticas', 'Recordar Después')
            .then(selection => {
                if (selection === 'Ver Estadísticas') {
                    vscode.commands.executeCommand('code-time-meter.showStats');
                }
            });
    }

    public showMilestone(minutes: number) {
        const hours = Math.floor(minutes / 60);
        
        // Mostrar notificaciones en hitos importantes
        if (minutes === 60) {
            vscode.window.showInformationMessage('🎉 ¡Primera hora de código completada!');
        } else if (minutes === 120) {
            vscode.window.showInformationMessage('🚀 ¡2 horas de código! Vas muy bien');
        } else if (minutes === 240) {
            vscode.window.showInformationMessage('💎 ¡4 horas! Eres imparable');
        } else if (minutes === 480) {
            vscode.window.showInformationMessage('👑 ¡8 horas de código! Día completo de programación');
        }
    }

    public dispose() {
        if (this.checkInterval) {
            clearInterval(this.checkInterval);
        }
    }
}
