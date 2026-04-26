# 📁 Estructura del Proyecto SAFI

**Fecha de reorganización:** 15 de Abril, 2026

---

## 🎯 Vista General

```
/App Revicion AETA (Raíz limpia)
│
├── 📄 Configuración y Documentación (Raíz)
│   ├── package.json                  ← Scripts y dependencias
│   ├── .env.local                    ← Variables de entorno
│   ├── .gitignore                    ← Control de versiones
│   ├── README.md                     ← Punto de entrada principal
│   └── CLAUDE.md                     ← Directrices para desarrollo
│
├── 📁 src/                           ← Código fuente de la aplicación
│   ├── index-simple.js               ← Servidor HTTP (actual)
│   ├── index.js                      ← Express (futuro)
│   ├── config.js                     ← Configuración centralizada
│   │
│   ├── api/                          ← Endpoints REST
│   │   ├── auth.js                   ← Autenticación
│   │   ├── ciudadano.js              ← Análisis ciudadano
│   │   └── asesor.js                 ← Análisis asesor
│   │
│   ├── ui/                           ← Frontend (HTML/CSS/JS)
│   │   ├── pages/                    ← Archivos HTML
│   │   │   ├── login.html
│   │   │   ├── dashboard-ciudadano.html
│   │   │   └── dashboard-asesor.html
│   │   │
│   │   ├── styles/                   ← Archivos CSS
│   │   │   ├── global.css            ← Estilos base
│   │   │   ├── theme.css             ← Dark/Light mode
│   │   │   └── components.css        ← Componentes reutilizables
│   │   │
│   │   └── js/                       ← Lógica JavaScript
│   │       ├── auth.js               ← Autenticación cliente
│   │       ├── app.js                ← App principal
│   │       └── theme.js              ← Toggle dark/light
│   │
│   └── lib/                          ← Utilidades internas
│       ├── logger.js                 ← Logging
│       ├── storage.js                ← Almacenamiento local
│       └── auth.js                   ← Lógica de autenticación
│
├── 📁 design/                        ← Diseños y mockups
│   ├── stitch/                       ← Proyectos de Stitch
│   │   ├── design-system.md          ← Tokens de diseño
│   │   └── screens/                  ← Pantallas en Stitch
│   │
│   └── figma/                        ← Prototipos (futuro)
│
├── 📁 docs/                          ← Documentación
│   ├── DEPLOYMENT.md                 ← Despliegue local
│   ├── API.md                        ← Documentación de endpoints
│   ├── FEATURES.md                   ← Funcionalidades principales
│   ├── USER_GUIDE_CIUDADANO.md      ← Guía de usuario ciudadano
│   ├── USER_GUIDE_ASESOR.md         ← Guía de usuario asesor
│   ├── TROUBLESHOOTING.md            ← FAQ y solución de problemas
│   ├── TECHNICAL_SPEC.md             ← Especificación técnica
│   └── ESTRUCTURA_PROYECTO.md        ← Este archivo
│
├── 📁 tests/                         ← Tests (para futuro)
│   ├── unit/                         ← Tests unitarios
│   ├── e2e/                          ← Tests end-to-end
│   ├── performance/                  ← Tests de rendimiento
│   └── security/                     ← Tests de seguridad
│
├── 📁 storage/                       ← Datos del usuario (no versionado)
│   ├── documents/                    ← PDFs/XMLs descargados
│   └── exports/                      ← PDFs/Excels generados
│
├── 📁 logs/                          ← Logs de la aplicación
│   └── safi.log                      ← Log principal (persistente)
│
├── 📁 archive/                       ← Archivos históricos (NO MODIFICAR)
│   ├── agents/                       ← Agentes descontinuados
│   │   ├── SAFI_Agente_Ciudadano/
│   │   ├── SAFI_Agente_Asesor/
│   │   └── SAFI_Router/
│   │
│   ├── evaluations/                  ← Evaluaciones y reportes previos
│   │   ├── SAFI_QA_*.md
│   │   ├── SAFI_VALIDACION_*.md
│   │   ├── SKILL_*.md
│   │   └── ... (185 KB de documentación histórica)
│   │
│   └── workspace/                    ← Workspaces descontinuados
│       └── SAFI_Skill_*-workspace/
│
└── 📁 .claude/                       ← Configuración de Claude Code
    ├── settings.json                 ← Configuración local
    └── memory/                       ← Sistema de memoria persistente
```

---

## 📊 Resumen de la Reorganización

### Archivos Movidos

#### A `docs/` (Documentación)
```
✅ DEPLOYMENT_LOCAL.md → DEPLOYMENT.md
✅ DOCUMENTACION_API_AGENTES.md → API.md
✅ DOCUMENTACION_GUIA_USUARIO_ASESOR.md → USER_GUIDE_ASESOR.md
✅ DOCUMENTACION_GUIA_USUARIO_CIUDADANO.md → USER_GUIDE_CIUDADANO.md
✅ DOCUMENTACION_TROUBLESHOOTING_FAQ.md → TROUBLESHOOTING.md
✅ SAFI_Especificacion_Tecnica_Integral.md → TECHNICAL_SPEC.md
```

#### A `archive/agents/` (Agentes)
```
✅ SAFI_Agente_Ciudadano/
✅ SAFI_Agente_Asesor/
✅ SAFI_Router/
```

#### A `archive/evaluations/` (Evaluaciones)
```
✅ SAFI_QA_*.md (Todos los reportes de QA)
✅ SAFI_VALIDACION_*.md
✅ SAFI_TESTING_*.md
✅ SKILL_*.md
✅ MATRIZ_*.md
✅ RESUMEN_*.md
✅ EVAL_*.md
✅ INDICE_*.md
✅ Y 15+ archivos más de evaluación histórica
```

#### A `archive/workspace/` (Workspaces)
```
✅ SAFI_Skill_*-workspace/ (Todos los workspaces)
```

### Archivos Creados

```
✅ README.md                          ← Índice principal
✅ CLAUDE.md                          ← Directrices de desarrollo
✅ .gitignore                         ← Control de versiones
✅ docs/ESTRUCTURA_PROYECTO.md        ← Este archivo
✅ Directorios: src/api, src/ui/*, src/lib
✅ Directorios: design/stitch, design/figma
✅ Directorios: tests/unit, tests/e2e, tests/performance, tests/security
```

---

## 🎯 Beneficios de Esta Estructura

### Organización
- ✅ Raíz limpia (solo archivos de configuración)
- ✅ Código en `src/`
- ✅ Documentación centralizada en `docs/`
- ✅ Histórico separado en `archive/`

### Escalabilidad
- ✅ Fácil agregar nuevos módulos en `src/`
- ✅ Estructura lista para componentes adicionales
- ✅ Tests separados por categoría

### Mantenibilidad
- ✅ Documentación cerca de lo que describe
- ✅ Directrices claras en CLAUDE.md
- ✅ Historial preservado pero no en el camino

### Profesionalismo
- ✅ Estructura estándar de proyectos Node.js
- ✅ Fácil para nuevos colaboradores
- ✅ Preparada para CI/CD

---

## 📝 Cómo Usar Esta Estructura

### Para Agregar una Nueva Funcionalidad
```
1. Endpoint API → src/api/nuevafuncion.js
2. Interfaz UI → src/ui/pages/nuevafuncion.html
3. Estilos → src/ui/styles/components.css (BEM)
4. Lógica cliente → src/ui/js/nuevafuncion.js
5. Documentación → docs/FEATURES.md
```

### Para Reportar Problemas
```
1. Check en src/lib/logger.js → logs/safi.log
2. Ver endpoint en src/api/
3. Revisar UI en src/ui/
```

### Para Documentar Cambios
```
1. Actualizar docs/ relevante
2. Actualizar README.md si es necesario
3. Actualizar CLAUDE.md si hay cambios en convenciones
```

---

## 🚀 Estado Actual

| Directorio | Estado | Notas |
|-----------|--------|-------|
| `src/` | ✅ Funcional | index-simple.js funciona, pronto modularizar |
| `docs/` | ✅ Completo | 6 documentos principales |
| `design/` | 🎨 En progreso | Stitch en uso actualmente |
| `tests/` | 📋 Preparado | Estructura lista, tests futuros |
| `archive/` | 📦 Completo | 185+ KB de historial preservado |

---

## 🔄 Próximos Pasos

1. **Modularizar `src/`** - Separar código en api/, ui/, lib/
2. **Agregar tests** - Estructura lista en `tests/`
3. **Stitch → Implementación** - Diseños a componentes
4. **CI/CD** - Scripts en package.json

---

## ✅ Checklist de Estructura

- ✅ Raíz limpia
- ✅ `src/` organizado
- ✅ `docs/` centralizado
- ✅ `archive/` preservado
- ✅ `.gitignore` configurado
- ✅ README y CLAUDE.md en su lugar
- ✅ Servidor sigue funcionando
- ✅ Sin archivos perdidos

---

*Reorganización completada: 15 de Abril, 2026*  
*Estructura profesional lista para desarrollo*
