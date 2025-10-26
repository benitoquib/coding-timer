# ⚙️ Ejemplos de Configuración

## Configuración Básica

Abre tu `settings.json` (Ctrl+, o Cmd+,) y agrega:

```json
{
  "codeTimeMeter.inactivityTimeout": 5,
  "codeTimeMeter.breakReminder": true,
  "codeTimeMeter.breakReminderInterval": 120,
  "codeTimeMeter.trackGitRepositories": true
}
```

## 🎯 Perfiles de Configuración Recomendados

### 1. Modo Freelancer
Ideal para rastrear tiempo por proyecto cliente:

```json
{
  "codeTimeMeter.inactivityTimeout": 3,
  "codeTimeMeter.breakReminder": true,
  "codeTimeMeter.breakReminderInterval": 90,
  "codeTimeMeter.trackGitRepositories": true
}
```

**Por qué:**
- Timeout corto (3 min) para mayor precisión
- Recordatorios cada 1.5h para mantener productividad
- Tracking Git activo para separar por cliente/proyecto

### 2. Modo Estudiante
Para aprender y evitar burnout:

```json
{
  "codeTimeMeter.inactivityTimeout": 5,
  "codeTimeMeter.breakReminder": true,
  "codeTimeMeter.breakReminderInterval": 60,
  "codeTimeMeter.trackGitRepositories": false
}
```

**Por qué:**
- Timeout moderado
- Recordatorios frecuentes (cada hora) para descansar
- Git tracking desactivado (no siempre necesario al aprender)

### 3. Modo Maratón de Código
Para hackathons o sesiones intensivas:

```json
{
  "codeTimeMeter.inactivityTimeout": 10,
  "codeTimeMeter.breakReminder": false,
  "codeTimeMeter.breakReminderInterval": 180,
  "codeTimeMeter.trackGitRepositories": true
}
```

**Por qué:**
- Timeout largo para no interrumpir el flow
- Recordatorios desactivados para máxima concentración
- Git tracking para ver contribuciones

### 4. Modo Relajado
Para programación casual o hobbies:

```json
{
  "codeTimeMeter.inactivityTimeout": 10,
  "codeTimeMeter.breakReminder": true,
  "codeTimeMeter.breakReminderInterval": 150,
  "codeTimeMeter.trackGitRepositories": false
}
```

**Por qué:**
- Timeout largo, sin presión
- Recordatorios espaciados (2.5h)
- Sin tracking Git (más simple)

### 5. Modo Trabajo Remoto
Para jornada laboral estándar de 8 horas:

```json
{
  "codeTimeMeter.inactivityTimeout": 5,
  "codeTimeMeter.breakReminder": true,
  "codeTimeMeter.breakReminderInterval": 120,
  "codeTimeMeter.trackGitRepositories": true
}
```

**Por qué:**
- Balance entre precisión y flexibilidad
- Recordatorios cada 2h (estilo Pomodoro extendido)
- Tracking completo para reportes

## 🔧 Configuraciones Avanzadas

### Workspace vs User Settings

**User Settings** (Global):
```json
// ~/.config/Code/User/settings.json
{
  "codeTimeMeter.inactivityTimeout": 5,
  "codeTimeMeter.breakReminder": true
}
```

**Workspace Settings** (Por proyecto):
```json
// .vscode/settings.json en tu proyecto
{
  "codeTimeMeter.inactivityTimeout": 3,
  "codeTimeMeter.trackGitRepositories": true
}
```

### Desactivar Temporalmente

Para desactivar notificaciones sin borrar la config:

```json
{
  "codeTimeMeter.breakReminder": false
}
```

Para pausar el tracking (la extensión seguirá activa pero no contará):
- Simplemente no escribas código por más del `inactivityTimeout`

## 📱 Atajos de Teclado Personalizados

Agrega estos a tu `keybindings.json`:

```json
[
  {
    "key": "ctrl+alt+t",
    "command": "code-time-meter.showStats",
    "when": "editorTextFocus"
  },
  {
    "key": "ctrl+alt+w",
    "command": "code-time-meter.showWeeklyStats",
    "when": "editorTextFocus"
  },
  {
    "key": "ctrl+alt+g",
    "command": "code-time-meter.showGitStats",
    "when": "editorTextFocus"
  }
]
```

## 🎨 Personalización Visual

Aunque la extensión usa los colores de tu tema actual, puedes forzar ciertos estilos:

### Tema Oscuro
La extensión detecta automáticamente tu tema y ajusta los colores.

### Tema Claro
Lo mismo para temas claros - todo se adapta automáticamente.

## 💡 Tips de Uso

1. **Para mayor precisión**: Reduce `inactivityTimeout` a 2-3 minutos
2. **Para menos interrupciones**: Aumenta `breakReminderInterval` a 180-240 minutos
3. **Para proyectos múltiples**: Activa siempre `trackGitRepositories`
4. **Para estudiar**: Activa recordatorios frecuentes
5. **Para deep work**: Desactiva recordatorios temporalmente

## 🔄 Cambiar Configuración en Tiempo Real

Todos los cambios se aplican inmediatamente sin necesidad de reiniciar VS Code:

1. Abre Settings (Ctrl+,)
2. Busca "Code Time Meter"
3. Modifica los valores
4. ¡Listo! Los cambios se aplican al instante

## 📊 Configuración para Equipos

Si trabajas en equipo, puedes compartir la configuración:

```json
// .vscode/settings.json en el repositorio
{
  "codeTimeMeter.inactivityTimeout": 5,
  "codeTimeMeter.trackGitRepositories": true,
  // Nota: Los datos de tiempo NO se comparten, solo la configuración
}
```

**Importante**: Los datos de tiempo son locales y privados. Solo la configuración puede compartirse.

---

¿Tienes alguna configuración cool? ¡Compártela en las issues de GitHub! 🚀
