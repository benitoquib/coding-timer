# 🚀 Guía Rápida - Code Time Meter

## ⚡ Inicio Rápido (2 minutos)

### Paso 1: Instalar
La extensión ya está instalada si estás leyendo esto ;)

### Paso 2: Ver el Contador
Mira la esquina inferior derecha de VS Code → verás: **⏱️ 0m coding today**

### Paso 3: ¡Programa!
Empieza a escribir código. El contador se actualizará automáticamente.

### Paso 4: Ver Estadísticas
Click en el contador para ver tus stats del día.

---

## 🎯 Comandos Esenciales

| Comando | Atajo | Qué hace |
|---------|-------|----------|
| Ver Estadísticas | Click en el contador | Muestra tiempo de hoy |
| Estadísticas Semanales | Cmd/Ctrl+Shift+P → "Weekly" | Gráfico de 7 días |
| Tiempo por Repo | Cmd/Ctrl+Shift+P → "Git Stats" | Tiempo por proyecto |
| Resetear Hoy | Cmd/Ctrl+Shift+P → "Reset" | Reinicia contador |

---

## ⚙️ Configuración Rápida

Presiona `Ctrl+,` (o `Cmd+,` en Mac) y busca "Code Time Meter":

```
🕐 Timeout de Inactividad: 5 minutos (por defecto)
   ↳ Se pausa si no escribes durante X minutos

🔔 Recordatorios: Activados (por defecto)
   ↳ Te recuerda tomar descansos cada 2 horas

🔧 Tracking Git: Activado (por defecto)
   ↳ Rastrea tiempo por repositorio
```

---

## 📊 ¿Qué puedo ver?

### En el Contador
- Tiempo total de hoy en tiempo real
- Formato: `⏱️ 2h 45m coding today`

### En Estadísticas Diarias
- ⏱️ Tiempo total del día
- 📅 Fecha completa
- 💪 Mensaje motivacional

### En Estadísticas Semanales
- 📊 Gráfico de barras de 7 días
- 📈 Promedio diario
- 🏆 Mejor día de la semana
- 🔥 Días activos
- 💪 Número total de sesiones

### En Tiempo por Repo
- 📁 Lista de repositorios
- ⏱️ Tiempo dedicado a cada uno
- 🔧 Ideal para freelancers

---

## 🎓 Tips y Trucos

### 💡 Tip 1: Precisión Máxima
Reduce el timeout de inactividad a 2-3 minutos:
```json
"codingTimer.inactivityTimeout": 2
```

### 💡 Tip 2: Deep Work
Desactiva notificaciones cuando necesites concentración máxima:
```json
"codingTimer.breakReminder": false
```

### 💡 Tip 3: Tracking por Proyecto
Mantén activo el tracking Git para separar tiempo por cliente:
```json
"codingTimer.trackGitRepositories": true
```

### 💡 Tip 4: Pomodoro Style
Configura recordatorios cada 25 minutos:
```json
"codingTimer.breakReminderInterval": 25
```

### 💡 Tip 5: Jornada Completa
Para trabajo de 8 horas, usa recordatorios cada 90 minutos:
```json
"codingTimer.breakReminderInterval": 90
```

---

## 🔔 Notificaciones Especiales

Recibirás mensajes motivacionales automáticos al alcanzar:
- 🎉 **1 hora**: ¡Primera hora completada!
- 🚀 **2 horas**: ¡Vas muy bien!
- 💎 **4 horas**: ¡Eres imparable!
- 👑 **8 horas**: ¡Día completo!

---

## ❓ FAQ Rápido

**P: ¿El contador funciona offline?**
R: Sí, todo es local en tu máquina.

**P: ¿Se sincroniza entre dispositivos?**
R: No en esta versión. Está en el roadmap para v0.2.0

**P: ¿Afecta el rendimiento de VS Code?**
R: No, usa menos de 50MB de RAM y no ralentiza el editor.

**P: ¿Puedo exportar mis estadísticas?**
R: Próximamente en v0.1.0 (exportar a CSV/JSON).

**P: ¿Los datos se eliminan al desinstalar?**
R: Sí, todo se elimina limpiamente.

**P: ¿Puedo ver stats de meses anteriores?**
R: Actualmente solo 7 días. Stats mensuales en v0.2.0.

**P: ¿Cuenta tiempo en archivos no-código?**
R: Sí, cuenta toda actividad en VS Code.

**P: ¿Cómo lo pauso manualmente?**
R: Simplemente deja de escribir. Se pausa automáticamente.

**P: ¿Puedo cambiar el icono del contador?**
R: Actualmente no, pero es buena idea para el futuro.

**P: ¿Funciona en VS Code Web?**
R: Requiere pruebas, pero debería funcionar.

---

## 🆘 Resolución de Problemas

### El contador no aparece
1. Reinicia VS Code
2. Verifica que la extensión esté activada
3. Busca en Output → "Coding Timer"

### El tiempo no se actualiza
1. Escribe algo en un archivo
2. Espera 10-30 segundos
3. El contador se actualiza cada 10 segundos

### Las notificaciones no aparecen
1. Verifica: `"codingTimer.breakReminder": true`
2. Espera el intervalo configurado
3. Asegúrate de estar programando activamente

### Los datos se borraron
1. Los datos se guardan automáticamente
2. Verifica en Output si hay errores
3. Resetea con el comando si es necesario

---

## 📚 Más Información

- **README completo**: [README.md](./README.md)
- **Guía de configuración**: [CONFIGURATION.md](./CONFIGURATION.md)
- **Changelog**: [CHANGELOG.md](./CHANGELOG.md)

---

## 🤝 Soporte

¿Problemas? ¿Sugerencias?
1. Abre un issue en GitHub
2. Incluye capturas de pantalla
3. Describe el problema claramente

---

**¡Disfruta programando con Coding Timer!** 

*Recuerda: El objetivo es ayudarte a ser más productivo y saludable. ¡Toma descansos!* 
