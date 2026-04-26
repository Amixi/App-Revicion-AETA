# 📖 Directrices para Claude Code - SAFI

Este archivo contiene instrucciones y contexto para trabajar en SAFI.

---

## 🎯 Sobre el Proyecto

**SAFI** es un sistema fiscal inteligente dual:
- **Ciudadanos:** Interfaz educativa, análisis simple
- **Asesores:** Interfaz profesional, análisis técnico

**Estado:** En desarrollo activo, fase UI/UX con Stitch  
**Ámbito:** Exclusivamente local (máquina del usuario)  
**Fecha:** Abril 2026

---

## 📁 Estructura del Proyecto

```
src/
├── api/               # Endpoints REST
├── ui/                # Frontend (HTML/CSS/JS)
│   ├── pages/
│   ├── styles/
│   └── js/
└── lib/               # Utilidades

docs/                  # Documentación activa
design/                # Mockups Stitch/Figma
tests/                 # Test structure
archive/               # Histórico (NO MODIFICAR)
```

---

## 👤 Usuario & Preferencias

**Perfil:** Project Manager, macOS, desarrollo local exclusivo

**Preferencias de Diseño:**
- 🎨 Minimalista y moderno
- ✨ FX en botones (hover, active, transitions)
- 🌓 Dark/Light mode integrados
- 📱 Desktop primero

**Preferencias de Trabajo:**
- ✅ Verificación en Stitch antes de implementar
- ✅ Documentación actualizada
- ✅ Iterativo y validado

---

## 🔐 Credenciales de Prueba

```
👤 Ciudadano:
   Email: ciudadano@local.test
   Password: LocalTest2026!

💼 Asesor:
   Email: asesor@local.test
   Password: LocalTest2026!
```

⚠️ Solo para desarrollo local.

---

## 🚀 Servidor

**Arrancar:**
```bash
npm run dev
# http://127.0.0.1:3000
```

**Endpoints:**
- `GET /health` - Health check
- `POST /api/auth/login` - Autenticación
- `POST /api/ciudadano/analyze` - Análisis ciudadano
- `POST /api/asesor/analyze` - Análisis asesor

---

## 🎨 Workflow Stitch (Aprobado)

1. **Diseño** - Claude genera mockups
2. **Preview** - Usuario ve en Stitch
3. **Aprobación** - Usuario aprueba/cambia
4. **Implementación** - Solo después de aprobación

**Pantallas pendientes:**
- Dashboard Ciudadano
- Dashboard Asesor
- Análisis (formularios)
- Resultados

---

## ⚡ OPTIMIZACIÓN DE TOKENS EN CLAUDE CODE

### Configuración Automática

El proyecto incluye:
- **`.claudeignore`** - Excluye archivos grandes e históricos
- **`.env.claude`** - Variables de optimización
- **Compaction automática** - Al 80% de tokens

### Archivos a NO Leer

❌ `archive/evaluations/*.md` - Histórico grande  
❌ `archive/agents/*/` - Agentes descontinuados  
❌ `archive/workspace/*/` - Workspaces viejos  
❌ `node_modules/` - Dependencias  
❌ `logs/safi.log` - Logs ejecutables  

### Archivos Prioritarios

✅ `src/` - Código activo  
✅ `docs/` - Documentación activa  
✅ `README.md` - Índice  
✅ `CLAUDE.md` - Este archivo  
✅ `design/` - Mockups Stitch  

### Comandos Útiles

```bash
# Iniciar limpio
/clear

# Ver estadísticas de tokens
/stats

# Compactar contexto (enfocado)
/compact "Focus on Stitch design"

# Cargar archivos específicos
@src/ui/pages/login.html
@docs/API.md
```

### Monitoreo de Tokens

**Indicadores:**
- 🟢 0-50% tokens = Contexto fresco
- 🟡 50-80% tokens = Compaction próxima
- 🔴 80%+ tokens = Compactar ahora

**Umbral de compaction:** 80% (automático)

---

## 📋 Convenciones

### Código
- **Archivos JS:** camelCase (`getUserData.js`)
- **Clases:** PascalCase (`UserManager`)
- **Funciones:** camelCase (`calculateRisk()`)
- **Constantes:** UPPER_SNAKE_CASE (`MAX_FILE_SIZE`)
- **HTML:** kebab-case (`login-form.html`)

### Estilos CSS
- **Framework:** Vanilla CSS
- **Método:** BEM
- **Variables CSS:** Para dark/light mode
- **Colores base:**
  - Primario: `#667eea` (azul)
  - Secundario: `#764ba2` (púrpura)

### Commits
```
feat: descripción corta
fix: descripción corta
docs: actualización docs
refactor: cambios internos
```

---

## ✅ Lo Que SÍ Hacer

- ✅ Proponer cambios antes de implementar
- ✅ Actualizar docs/ cuando sea necesario
- ✅ Usar Stitch para previews de diseño
- ✅ Responder en Español
- ✅ Verificar en navegador que funciona
- ✅ Avisar si hay bloqueadores

---

## ❌ Lo Que NO Hacer

- ❌ No agregar npm packages sin preguntar
- ❌ No cambiar estructura sin avisar
- ❌ No tocar `/archive/`
- ❌ No desplegar a producción sin autorización
- ❌ No crear commits sin visto bueno

---

## 🔗 Conexiones Importantes

- **API Ciudadano:** `/api/ciudadano/analyze` (POST)
- **API Asesor:** `/api/asesor/analyze` (POST)
- **Auth:** `/api/auth/login` (POST)
- **Storage:** `/storage/` (local)
- **Logs:** `/logs/safi.log` (persistente)

---

## 📞 Cuando Hay Problemas

```bash
# Ver logs
tail -f logs/safi.log

# Verificar servidor
curl http://127.0.0.1:3000/health

# Reiniciar
npm run dev
```

---

## 📚 Documentación Referencia

- `README.md` - Índice principal
- `docs/DEPLOYMENT.md` - Despliegue
- `docs/API.md` - Endpoints
- `docs/USER_GUIDE_CIUDADANO.md` - Guía ciudadano
- `docs/USER_GUIDE_ASESOR.md` - Guía asesor
- `docs/TECHNICAL_SPEC.md` - Especificación técnica
- `docs/ESTRUCTURA_PROYECTO.md` - Estructura de carpetas

---

*Última actualización: 19 de Abril, 2026*  
*Optimización de tokens integrada*
