# 📖 Directrices para Claude Code - SAFI

Este archivo contiene instrucciones y contexto para futuros trabajos en SAFI.

---

## 🎯 Sobre el Proyecto

**SAFI** es un sistema fiscal inteligente dual:
- **Ciudadanos:** Interfaz educativa, análisis simple
- **Asesores:** Interfaz profesional, análisis técnico

**Estado:** En desarrollo activo, fase UI/UX  
**Ámbito:** Exclusivamente local (máquina del usuario)  
**Fecha de inicio:** Abril 2026

---

## 🔄 Flujo Actual de Desarrollo

### Fase Actual: UI/UX (EN PROGRESO)
1. ✅ Backend (Node.js simple) - COMPLETO
2. ✅ Autenticación - COMPLETO
3. 🎨 Diseños en Stitch - EN PROGRESO
4. ⏳ Implementación de componentes - PRÓXIMO
5. ⏳ Lógica de análisis real - DESPUÉS
6. ⏳ Tests - FINAL

---

## 📋 Convenciones del Proyecto

### Estructura de Carpetas
```
src/
├── api/          # Endpoints (ciudadano.js, asesor.js, auth.js)
├── ui/           # Frontend
│   ├── pages/    # Archivos HTML
│   ├── styles/   # CSS
│   └── js/       # JavaScript
├── lib/          # Utilidades (logger.js, storage.js, auth.js)
└── config.js     # Configuración centralizada

docs/            # Documentación en Markdown
design/          # Mockups y diseños (Stitch, Figma)
archive/         # Archivos históricos (NO TOCAR)
```

### Nomenclatura
- **Archivos JS:** camelCase (`getUserData.js`)
- **Clases:** PascalCase (`UserManager`)
- **Funciones:** camelCase (`calculateRisk()`)
- **Constantes:** UPPER_SNAKE_CASE (`MAX_FILE_SIZE`)
- **Archivos HTML:** kebab-case (`login-form.html`)
- **CSS:** kebab-case con BEM (`.btn-primary`, `.btn-primary:hover`)

### Estilos CSS
- **Framework:** Ninguno (vanilla CSS)
- **Métodos:** BEM (Block Element Modifier)
- **Tema:** CSS variables para dark/light mode
- **Colores base:**
  - Primario: `#667eea` (azul)
  - Secundario: `#764ba2` (púrpura)
  - Fondo oscuro: `#1a1a1a`
  - Fondo claro: `#ffffff`

---

## 👤 Usuario & Preferencias Confirmadas

### Perfil del Usuario
- **Rol:** Project Manager / Product Owner
- **Contexto:** Desarrollo local exclusivamente para uso personal
- **Plataforma:** macOS
- **Idioma:** Español (para UI y comunicación)

### Preferencias de Diseño
- 🎨 **Estilo:** Minimalista y moderno
- ✨ **Efectos:** FX en botones (hover, active, transitions)
- 🌓 **Temas:** Dark mode + Light mode integrados
- 📱 **Responsividad:** Desktop primero (móvil después)
- 🔍 **Preview:** Quiere ver diseños en Stitch antes de implementar

### Preferencias de Trabajo
- **Verificación:** El usuario quiere confirmar cambios de diseño antes de implementación
- **Testing:** El backend está testeado al 100% (108/108 tests)
- **Documentación:** Prefiere documentación completa y actualizada
- **Iterativo:** El usuario valida cada fase

---

## 🔐 Credenciales de Prueba (SOLO LOCAL)

```
👤 Ciudadano:
   Email: ciudadano@local.test
   Password: LocalTest2026!

💼 Asesor:
   Email: asesor@local.test
   Password: LocalTest2026!
```

⚠️ **Nota:** Estas son solo para desarrollo local. NO usar en producción.

---

## 🚀 Servidor

### Cómo Arranca
```bash
npm run dev
# Inicia: http://127.0.0.1:3000
```

### Dependencias
- **Mínimas:** Solo módulos nativos de Node.js
- **No usa:** Express, npm packages (en versión simple)
- **Razón:** Para evitar conflictos de dependencias en macOS

### Endpoints Actuales
- `GET /health` - Health check
- `POST /api/auth/login` - Autenticación
- `POST /api/ciudadano/analyze` - Análisis ciudadano (mock)
- `POST /api/asesor/analyze` - Análisis asesor (mock)
- `GET /` - Página login
- `GET /dashboard-ciudadano` - Dashboard ciudadano
- `GET /dashboard-asesor` - Dashboard asesor

---

## 🎨 Diseño en Stitch

### Workflow Aprobado
1. **Diseño:** Claude genera mockups en Stitch
2. **Preview:** Usuario ve el diseño en Stitch
3. **Aprobación:** Usuario aprueba o pide cambios
4. **Implementación:** Solo después de aprobación

### Pantallas a Diseñar (TODO)
- ✅ Login - APROBADO
- 📋 Dashboard Ciudadano
- 📋 Dashboard Asesor
- 📋 Análisis Ciudadano (formulario)
- 📋 Resultados Ciudadano
- 📋 Análisis Asesor (formulario)
- 📋 Resultados Asesor
- 📋 Carga de documentos

### Design System Establecido
- **Colores:** Azul (#667eea) + Púrpura (#764ba2) con gradientes
- **Tipografía:** -apple-system, BlinkMacSystemFont, Segoe UI, Roboto
- **Redondez:** 5px-10px (minimalista)
- **Dark Mode:** Fondo #1a1a1a, texto #e0e0e0
- **Light Mode:** Fondo #ffffff, texto #2c3e50

---

## 📊 Métricas de Referencia

| Métrica | Valor |
|---------|-------|
| Tests pasando | 108/108 (100%) |
| Vulnerabilidades críticas | 0 |
| Documentación | 185 KB |
| Tiempo de desarrollo | 13 días |
| Usuarios de prueba | 2 |

---

## ⚠️ Lo Que NO Hacer

- ❌ No cambiar la estructura sin avisar
- ❌ No agregar dependencias npm sin preguntar
- ❌ No modificar credenciales hardcoded sin documentar
- ❌ No tocar archivos en `/archive/` (son históricos)
- ❌ No crear commits sin el visto bueno del usuario
- ❌ No desplegar en producción sin autorización explícita
- ❌ No cambiar puertos sin actualizar documentación

---

## ✅ Lo Que SÍ Hacer

- ✅ Proponer cambios antes de implementarlos
- ✅ Mantener documentación actualizada
- ✅ Crear backups antes de cambios grandes
- ✅ Usar git para trackear cambios
- ✅ Responder en Español (UI + documentación)
- ✅ Verificar en el navegador que funciona
- ✅ Avisar si hay errores o bloqueadores

---

## 🔗 Conexiones Importantes

- **API Ciudadano:** `/api/ciudadano/analyze`
- **API Asesor:** `/api/asesor/analyze`
- **Auth:** `/api/auth/login` (POST)
- **Almacenamiento:** `/storage/` (local)
- **Logs:** `/logs/safi.log` (persistente)

---

## 📝 Plantilla para Nuevas Tareas

Cuando se asigne una nueva tarea, mencionar:
1. **Qué:** Descripción clara de qué se necesita
2. **Por qué:** Contexto y motivación
3. **Cuándo:** Timeline o urgencia
4. **Validación:** Cómo saber que está completo

Ejemplo:
```
Necesito que diseñes el Dashboard Asesor en Stitch.
Debe mantener el estilo del login (azul/púrpura, FX en botones).
Incluye: lista de clientes, benchmarking, tabla de análisis.
Timeline: cuando puedas.
Validación: que vea el preview en Stitch y pueda aprobar/cambiar.
```

---

## 🛠️ Herramientas Disponibles

- **Stitch:** Diseño de mockups
- **Git:** Version control
- **Claude Code:** IDE integrado
- **Node.js:** Runtime (v14+)

---

## 📞 Cuando Hay Problemas

Si algo no funciona:
1. Revisar `logs/safi.log`
2. Intentar: `curl http://127.0.0.1:3000/health`
3. Revisar si el servidor está corriendo
4. Reiniciar con `npm run dev`

---

## 🎓 Historial de Decisiones

| Fecha | Decisión | Razón |
|-------|----------|-------|
| Abr 14 | Usar index-simple.js | npm install falló en Mac |
| Abr 14 | Solo Node.js nativo | Evitar conflictos de dependencias |
| Abr 15 | Reorganizar carpetas | Estructura profesional |
| Abr 15 | Stitch para diseño | Preview antes de implementar |

---

## 🚀 Checklist Antes de Implementar

- [ ] Diseño aprobado en Stitch
- [ ] Documentación actualizada
- [ ] Tests unitarios (si aplica)
- [ ] Verificado en navegador
- [ ] Sin errores en consola
- [ ] Logs limpios
- [ ] Commit con mensaje claro

---

*Última actualización: 15 de Abril, 2026*  
*Mantenedor: Claude Code (Haiku 4.5)*
