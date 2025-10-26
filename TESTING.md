# 🧪 Guía de Testing - Code Time Meter

## Probar la Extensión

### 1️⃣ Modo Desarrollo (Recomendado)

1. Abre el proyecto en VS Code
2. Presiona `F5` o ve a `Run > Start Debugging`
3. Se abrirá una nueva ventana de VS Code con la extensión cargada
4. En esa ventana, verás el contador en la barra de estado

### 2️⃣ Instalar como VSIX

```bash
# Instalar vsce si no lo tienes
npm install -g @vscode/vsce

# Empaquetar la extensión
vsce package

# Instalar el archivo .vsix generado
code --install-extension coding-timer-0.0.1.vsix
```

## ✅ Checklist de Funcionalidades a Probar

### Contador Básico
- [ ] El contador aparece en la barra de estado al iniciar VS Code
- [ ] Muestra "⏱️ 0m coding today" al inicio
- [ ] El tiempo aumenta cuando escribes código
- [ ] Click en el contador muestra las estadísticas

### Detección de Actividad
- [ ] El contador se incrementa al escribir en un archivo
- [ ] El contador se incrementa al cambiar entre archivos
- [ ] El contador se incrementa al guardar archivos

### Pausa por Inactividad
- [ ] Después de 5 minutos sin escribir, el contador se pausa
- [ ] Al volver a escribir, el contador se reactiva
- [ ] El tiempo pausado no se cuenta

### Comandos
- [ ] `Code Time Meter: Ver Estadísticas` muestra el tiempo de hoy
- [ ] `Code Time Meter: Ver Estadísticas Semanales` abre el gráfico
- [ ] `Code Time Meter: Ver Tiempo por Repositorio` muestra repos
- [ ] `Code Time Meter: Resetear Tiempo de Hoy` funciona correctamente

### Estadísticas Semanales
- [ ] El gráfico muestra los últimos 7 días
- [ ] Las barras tienen la altura correcta
- [ ] Se muestra el total semanal
- [ ] Se muestra el promedio diario
- [ ] Se muestra el mejor día
- [ ] Se muestra el número de sesiones

### Notificaciones
- [ ] Aparecen recordatorios cada 2 horas (por defecto)
- [ ] Mensaje especial al completar 1 hora
- [ ] Mensaje especial al completar 2 horas
- [ ] Mensaje especial al completar 4 horas
- [ ] Mensaje especial al completar 8 horas

### Repositorios Git
- [ ] Detecta el repositorio actual correctamente
- [ ] Guarda el tiempo por repositorio
- [ ] La vista de repos muestra datos correctos

### Reinicio Diario
- [ ] El contador se resetea a medianoche
- [ ] Los datos del día anterior se guardan
- [ ] Puedes ver estadísticas de días anteriores

### Configuración
- [ ] Cambiar `inactivityTimeout` funciona
- [ ] Activar/desactivar `breakReminder` funciona
- [ ] Cambiar `breakReminderInterval` funciona
- [ ] Activar/desactivar `trackGitRepositories` funciona

## 🐛 Casos de Prueba Específicos

### Test 1: Sesión Continua
1. Abre VS Code
2. Crea un nuevo archivo
3. Escribe código durante 5 minutos
4. Verifica que el contador muestre ~5m

### Test 2: Múltiples Sesiones
1. Escribe código durante 2 minutos
2. Espera 6 minutos (se debe pausar)
3. Vuelve a escribir
4. El tiempo total debe ser correcto

### Test 3: Cambio de Día
1. Modifica la fecha del sistema (si es posible)
2. Verifica que el contador se resetee
3. Las estadísticas del día anterior deben estar guardadas

### Test 4: Múltiples Repositorios
1. Abre un repositorio Git
2. Programa durante 10 minutos
3. Cambia a otro repositorio
4. Programa otros 10 minutos
5. Verifica que ambos repos tengan tiempo registrado

### Test 5: Configuración en Tiempo Real
1. Abre Settings (Ctrl+,)
2. Cambia `codeTimeMeter.inactivityTimeout` a 2
3. Verifica que ahora se pause después de 2 minutos

## 📊 Métricas de Rendimiento

### Uso de Memoria
- La extensión debe usar < 50MB de RAM en promedio
- No debe haber memory leaks después de 8 horas

### Impacto en Rendimiento
- No debe ralentizar VS Code
- Los eventos de teclado deben responder instantáneamente

### Persistencia de Datos
- Los datos deben guardarse correctamente
- No debe haber pérdida de datos al cerrar VS Code

## 🔧 Debugging

### Ver Logs de la Extensión
1. Abre Developer Tools: `Help > Toggle Developer Tools`
2. Ve a la pestaña "Console"
3. Busca mensajes de "Code Time Meter"

### Verificar Datos Guardados
Los datos se guardan en `globalState`. Para verificarlos:

```typescript
// En el código de la extensión
console.log(context.globalState.keys());
console.log(context.globalState.get('stats_2025-10-24'));
```

### Resetear Todos los Datos
Si necesitas empezar de cero:

```typescript
// Ejecutar en la consola de VS Code
for (const key of context.globalState.keys()) {
  if (key.startsWith('stats_')) {
    await context.globalState.update(key, undefined);
  }
}
```

## 📝 Reportar Bugs

Si encuentras un bug, incluye:
1. Versión de VS Code
2. Sistema operativo
3. Pasos para reproducir
4. Comportamiento esperado vs actual
5. Screenshots o GIFs si es posible
6. Logs de la consola de desarrollador

---

**¡Gracias por probar Code Time Meter!** 🙏
