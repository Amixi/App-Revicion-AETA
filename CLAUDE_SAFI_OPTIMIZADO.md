# 📖 Directrices para Claude Code - SAFI
**Sistema Fiscal Inteligente | Fase: Diseño Visual UI/UX**

---

## ⚡ QUICK START (Primeras 200 líneas para Claude Code)

### Proyecto
- **SAFI**: Sistema fiscal dual (Ciudadano educativo + Asesor profesional)
- **Fase**: UI/UX en Stitch → Implementación React
- **Status**: Backend ✅ 108/108 tests | UI 🎨 EN PROGRESO
- **Scope**: macOS, local only, Node.js nativo (sin npm dependencies)

### Estructura Actual
```
src/
├── api/          # Endpoints (ciudadano.js, asesor.js, auth.js)
├── ui/           # Frontend React + Stitch
│   ├── pages/    # HTML pages
│   ├── styles/   # CSS vanilla + BEM
│   └── js/       # JavaScript
├── lib/          # utils, logger, storage, auth
└── config.js

docs/            # Documentación técnica
design/          # Stitch + Figma mockups
tests/           # Test cases
archive/         # Histórico (NO TOCAR)
```

### Server
```bash
npm run dev  # http://127.0.0.1:3000
GET /health  # Health check
```

### Test Credentials (LOCAL ONLY)
```
Ciudadano: ciudadano@local.test / LocalTest2026!
Asesor:    asesor@local.test / LocalTest2026!
```

### Endpoints
- `POST /api/auth/login` - Auth
- `POST /api/ciudadano/analyze` - Análisis ciudadano
- `POST /api/asesor/analyze` - Análisis asesor

---

## 🎨 FASE ACTUAL: DISEÑO VISUAL

### Workflow Aprobado
1. **Diseño en Stitch** → Claude genera mockup
2. **Preview** → Usuario ve en Stitch
3. **Aprobación** → Usuario aprueba/pide cambios
4. **Implementación** → Solo DESPUÉS de aprobación

### Design System
| Aspecto | Valor |
|---------|-------|
| **Colores** | Azul #667eea + Púrpura #764ba2 |
| **Dark** | Fondo #1a1a1a, texto #e0e0e0 |
| **Light** | Fondo #ffffff, texto #2c3e50 |
| **Tipografía** | -apple-system, BlinkMacSystemFont |
| **Border radius** | 5-10px (minimalista) |
| **Efectos** | FX en botones (hover, active, transitions) |

### Pantallas TODO
- ✅ Login - APROBADO
- 📋 Dashboard Ciudadano
- 📋 Dashboard Asesor
- 📋 Análisis Ciudadano (formulario)
- 📋 Resultados Ciudadano
- 📋 Análisis Asesor (formulario)
- 📋 Resultados Asesor
- 📋 Carga de documentos

---

## 🔧 CONVENCIONES DE CÓDIGO

| Tipo | Convención | Ejemplo |
|------|-----------|---------|
| **Archivos JS** | camelCase | `getUserData.js` |
| **Clases** | PascalCase | `UserManager` |
| **Funciones** | camelCase | `calculateRisk()` |
| **Constantes** | UPPER_SNAKE_CASE | `MAX_FILE_SIZE` |
| **HTML** | kebab-case | `login-form.html` |
| **CSS** | BEM | `.btn-primary`, `.btn-primary:hover` |

---

## ⚡ OPTIMIZACIÓN DE TOKENS EN CLAUDE CODE

### Estrategia por Tarea

**Diseño UI (Stitch):**
```bash
/clear
@CLAUDE.md
@design/stitch/[pantalla].stitch
@docs/USER_GUIDE_[modalidad].md (si necesitas referencia)
# Trabaja, itera
/compact Focus on Stitch design and UI components
```

**Implementación React:**
```bash
/clear
@CLAUDE.md
@src/ui/pages/[pagina].html
@src/ui/styles/[pagina].css
@src/ui/js/[logica].js
# Trabaja
/compact Focus on React implementation
```

**Debugueo Backend:**
```bash
/clear
@CLAUDE.md
@src/api/[endpoint].js
@tests/[test-relacionado].js
# Debuguea
/compact Focus on API logic
```

**Revisar Documentación:**
```bash
/clear
@CLAUDE.md
@docs/[archivo-necesario].md
# Lee y responde
/compact Focus on documentation review
```

### Monitoreo
```bash
/stats           # Ver consumo antes de empezar
/stats           # Cada 30 minutos durante sesión
/compact [desc]  # Después de cambios importantes
```

### Archivos A NO Leer Manualmente
- `/archive/` (histórico completo, solo si debugueas)
- `package-lock.json` (usa package.json)
- `/logs/` (generado automáticamente)
- `node_modules/` (si existe, evita)

---

## 👤 PREFERENCIAS DEL USUARIO

- **Rol**: Project Manager / Product Owner
- **Contexto**: Desarrollo local, uso personal
- **Idioma**: Español (UI + comunicación)
- **Estilo**: Minimalista y moderno
- **Verificación**: Quiere confirmar cambios ANTES de implementar
- **Documentación**: Completa y actualizada

---

## 📊 MÉTRICAS ACTUALES

| Métrica | Valor |
|---------|-------|
| Tests Backend | 108/108 (100%) ✅ |
| Vulnerabilidades críticas | 0 |
| Documentación | 185 KB |
| Tiempo de desarrollo | 13 días |

---

## ✅ LO QUE SÍ HACER

- ✅ Proponer cambios ANTES de implementar
- ✅ Mantener documentación actualizada
- ✅ Crear backups antes de cambios grandes
- ✅ Usar git para trackear cambios
- ✅ Responder en Español
- ✅ Verificar en navegador que funciona
- ✅ Avisar si hay errores o bloqueadores

## ❌ LO QUE NO HACER

- ❌ Cambiar estructura sin avisar
- ❌ Agregar dependencias npm sin preguntar
- ❌ Tocar archivos en `/archive/`
- ❌ Crear commits sin aprobación
- ❌ Desplegar en producción sin autorización
- ❌ Cambiar puertos sin actualizar docs

---

## 🛠️ TROUBLESHOOTING RÁPIDO

| Problema | Solución |
|----------|----------|
| Servidor no arranca | `npm run dev` ó revisar puerto 3000 |
| Error en logs | Revisar `logs/safi.log` |
| Design no carga | Verificar ruta en `design/stitch/` |
| Test falla | 108/108 backend OK, revisar si es UI |
| Contexto lleno | Ejecutar `/compact Focus on [tarea]` |

---

## 📞 CUANDO HAY PROBLEMAS

1. Revisar `logs/safi.log`
2. Intentar: `curl http://127.0.0.1:3000/health`
3. Confirmar servidor corriendo
4. Reiniciar con `npm run dev`

---

## 🎓 HISTORIAL DE DECISIONES

| Fecha | Decisión | Razón |
|-------|----------|-------|
| Abr 14 | index-simple.js | npm install falló en Mac |
| Abr 14 | Node.js nativo | Evitar conflictos |
| Abr 15 | Reorganizar carpetas | Estructura profesional |
| Abr 15 | Stitch para diseño | Preview antes de implementar |

---

## 📝 TEMPLATE PARA NUEVAS TAREAS

Mencionar siempre:
1. **QUÉ**: Descripción clara
2. **POR QUÉ**: Contexto
3. **CUÁNDO**: Timeline
4. **VALIDACIÓN**: Cómo saber que está OK

Ejemplo:
```
Diseña Dashboard Asesor en Stitch.
Mantén estilo login (azul/púrpura, FX).
Incluye: lista clientes, benchmarking, tabla análisis.
Cuando puedas.
Validación: preview en Stitch para aprobar/cambiar.
```

---

## 🚀 CHECKLIST ANTES DE IMPLEMENTAR

- [ ] Diseño aprobado en Stitch
- [ ] Documentación actualizada
- [ ] Tests unitarios (si aplica)
- [ ] Verificado en navegador
- [ ] Sin errores en consola
- [ ] Logs limpios
- [ ] Commit con mensaje claro

---

## 📚 DOCUMENTACIÓN ADICIONAL

Ver en `/docs/`:
- `TECHNICAL_SPEC.md` - Especificación técnica completa
- `USER_GUIDE_CIUDADANO.md` - Flujo ciudadano
- `USER_GUIDE_ASESOR.md` - Flujo profesional
- `API.md` - Documentación endpoints
- `DEPLOYMENT.md` - Deploy a producción

---

*Última actualización: 15 Abril 2026*  
*Optimización tokens: 15 Abril 2026*  
*Mantenedor: Claude Code (SAFI Team)*
