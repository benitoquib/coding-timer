import * as vscode from 'vscode';
import { TimerManager } from './timerManager';
import { StatusBarManager } from './statusBarManager';
import { NotificationManager } from './notificationManager';
import { StatsViewManager } from './statsViewManager';

let timerManager: TimerManager;
let statusBarManager: StatusBarManager;
let notificationManager: NotificationManager;
let statsViewManager: StatsViewManager;

export function activate(context: vscode.ExtensionContext) {
	// console.log('🚀 Coding Timer está activo!');

	// Inicializar managers
	timerManager = new TimerManager(context);
	statusBarManager = new StatusBarManager(timerManager);
	notificationManager = new NotificationManager(timerManager);
	statsViewManager = new StatsViewManager(timerManager);

	// Registrar eventos de actividad del usuario
	context.subscriptions.push(
		vscode.workspace.onDidChangeTextDocument((e) => {
			// El usuario está escribiendo código
			timerManager.recordActivity();
		})
	);

	context.subscriptions.push(
		vscode.window.onDidChangeActiveTextEditor((editor) => {
			// El usuario cambió de archivo
			if (editor) {
				timerManager.recordActivity();
			}
		})
	);

	context.subscriptions.push(
		vscode.workspace.onDidSaveTextDocument((document) => {
			// El usuario guardó un archivo
			timerManager.recordActivity();
		})
	);

	// Comando: Ver estadísticas del día
	context.subscriptions.push(
		vscode.commands.registerCommand('code-time-meter.showStats', () => {
			statsViewManager.showDailyStats();
		})
	);

	// Comando: Ver estadísticas semanales
	context.subscriptions.push(
		vscode.commands.registerCommand('code-time-meter.showWeeklyStats', () => {
			statsViewManager.showWeeklyStats();
		})
	);

	// Comando: Ver estadísticas por repositorio Git
	context.subscriptions.push(
		vscode.commands.registerCommand('code-time-meter.showGitStats', () => {
			statsViewManager.showGitStats();
		})
	);

	// Comando: Resetear tiempo de hoy
	context.subscriptions.push(
		vscode.commands.registerCommand('code-time-meter.resetToday', async () => {
			const response = await vscode.window.showWarningMessage(
				'¿Estás seguro de que quieres resetear el tiempo de hoy?',
				'Sí, resetear',
				'Cancelar'
			);

			if (response === 'Sí, resetear') {
				await timerManager.resetToday();
				statusBarManager.updateDisplay();
				vscode.window.showInformationMessage('⏱️ Tiempo reseteado correctamente');
			}
		})
	);

	// Actualizar la barra de estado cada vez que cambie el tiempo
	setInterval(() => {
		statusBarManager.updateDisplay();
	}, 30000); // Cada 30 segundos

	// Mensaje de bienvenida
	vscode.window.showInformationMessage('Code Time Meter iniciado. ¡A programar! 🚀');
}

export function deactivate() {
	if (timerManager) {
		timerManager.dispose();
	}
	if (statusBarManager) {
		statusBarManager.dispose();
	}
	if (notificationManager) {
		notificationManager.dispose();
	}
}
