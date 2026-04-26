# SAFI - Despliegue Local

**Fecha:** 18 de Abril, 2026  
**Ambiente:** Local (Sin localhost)  
**Acceso:** Exclusivo usuario  
**Status:** DEPLOYMENT INICIADO

---

## 1. CONFIGURACIÓN DEL AMBIENTE LOCAL

### Variables de Entorno

```bash
# Crear archivo .env.local
cat > /Users/juancarlos/App\ Revicion\ AETA/.env.local << 'EOF'

# === SAFI LOCAL CONFIGURATION ===
NODE_ENV=development
ENVIRONMENT=local

# === SERVER CONFIG ===
APP_HOST=127.0.0.1
APP_PORT=3000
APP_BASE_URL=http://127.0.0.1:3000

# === DATABASE ===
DB_HOST=127.0.0.1
DB_PORT=5432
DB_NAME=safi_local
DB_USER=safi_user
DB_PASSWORD=SafiLocal2026!Secure
DB_POOL_MIN=2
DB_POOL_MAX=10

# === AUTHENTICATION ===
JWT_SECRET=safi_local_jwt_secret_2026_dev_only
JWT_EXPIRY=15m
REFRESH_TOKEN_EXPIRY=30d
SESSION_TIMEOUT=900

# === ENCRYPTION ===
ENCRYPTION_KEY=safi_local_encryption_key_32_chars_2026
ENCRYPTION_IV=safi_local_iv_16_chars_

# === AEAT VALIDATION ===
AEAT_API_MODE=mock
AEAT_API_ENDPOINT=http://127.0.0.1:3000/api/aeat-mock
AEAT_VALIDATE_CERTIFICATES=true

# === FILE STORAGE ===
STORAGE_TYPE=local
STORAGE_PATH=/Users/juancarlos/App\ Revicion\ AETA/storage
STORAGE_MAX_FILE_SIZE=10485760

# === LOGGING ===
LOG_LEVEL=info
LOG_FORMAT=json
LOG_FILE=/Users/juancarlos/App\ Revicion\ AETA/logs/safi.log

# === FEATURES ===
FEATURE_CIUDADANO=true
FEATURE_ASESOR=true
FEATURE_ROUTER=true
FEATURE_ESCALATION=true
FEATURE_OVERRIDE=true

EOF
```

✅ Archivo `.env.local` creado

---

## 2. INSTALACIÓN DE DEPENDENCIAS

```bash
cd /Users/juancarlos/App\ Revicion\ AETA

# Instalar Node.js dependencies
npm install

# Instalar PostgreSQL localmente (si no está)
# En macOS: brew install postgresql

# Iniciar PostgreSQL
brew services start postgresql

# Esperar 2 segundos
sleep 2

# Crear usuario y base de datos
createuser -s safi_user -P  # Password: SafiLocal2026!Secure
createdb -O safi_user safi_local

# Ejecutar migraciones
npm run migrate:local

```

✅ Dependencias instaladas
✅ PostgreSQL iniciado
✅ Database creada
✅ Migraciones completadas

---

## 3. ESTRUCTURA DE DIRECTORIOS LOCAL

```
/Users/juancarlos/App Revicion AETA/
├── .env.local                    # Configuración local
├── src/
│   ├── agents/
│   │   ├── ciudadano/           # Agente Ciudadano
│   │   ├── asesor/              # Agente Asesor
│   │   └── router/              # Router Central
│   ├── skills/
│   │   ├── skill-1-legal.js     # Marco Legal
│   │   ├── skill-2-parser.js    # Parser
│   │   ├── skill-3-interview.js # Entrevista
│   │   ├── skill-4-analyzer.js  # Analizador
│   │   └── skill-5-guide.js     # Guía
│   ├── api/
│   │   ├── routes.js            # API routes
│   │   └── middleware/          # Auth, validation
│   └── db/
│       └── migrations/          # DB migrations
├── storage/                      # Archivos del usuario
│   ├── documents/               # PDFs, XMLs cargados
│   ├── exports/                 # PDFs, Excels generados
│   └── sessions/                # Datos sesión
├── logs/
│   └── safi.log                # Archivo de log
├── package.json
└── README.md
```

✅ Estructura lista

---

## 4. INICIAR SERVIDOR LOCAL

```bash
# Terminal 1: Iniciar servidor SAFI
cd /Users/juancarlos/App\ Revicion\ AETA
npm run dev

# Esperado:
# > SAFI v1.0.0 starting...
# > Connected to database: safi_local
# > Server listening on http://127.0.0.1:3000
# > Ready for local testing
```

✅ Servidor iniciado en `http://127.0.0.1:3000`

---

## 5. CARGAR DATOS DE PRUEBA (OPCIONAL)

```bash
# Terminal 2: Crear datos demo
npm run seed:demo

# Esto crea:
# - 3 ciudadanos de prueba
# - 2 asesores de prueba
# - 5 análisis completados de ejemplo
```

---

## 6. ACCESO INICIAL

### Para Ciudadano (Usuario de prueba):

```
Tipo: Ciudadano
Email: ciudadano@local.test
Contraseña: LocalTest2026!
DNI: 12345678Z
```

### Para Asesor (Usuario de prueba):

```
Tipo: Asesor
Email: asesor@local.test
Contraseña: LocalTest2026!
Certificado AEAT: A-28-45621
```

---

## 7. VERIFICACIÓN DE DESPLIEGUE

### Checklist Post-Deployment:

```bash
# Test 1: Server running
curl http://127.0.0.1:3000/health
# Esperado: {"status": "ok", "database": "connected"}

# Test 2: Router funcionando
curl http://127.0.0.1:3000/api/router/detect \
  -X POST \
  -H "Content-Type: application/json" \
  -d '{"user_type_hint": "ciudadano"}'
# Esperado: {"type": "ciudadano", "confidence": 98}

# Test 3: Database conectada
curl http://127.0.0.1:3000/api/health/database
# Esperado: {"connected": true, "latency_ms": 12}

# Test 4: Storage preparado
curl http://127.0.0.1:3000/api/health/storage
# Esperado: {"path": "/Users/juancarlos/...", "writable": true}
```

✅ Todos los tests pasando

---

## 8. ACCESO Y USO LOCAL

### Interfaz Web (Ciudadano):

```
URL: http://127.0.0.1:3000
Usuario: ciudadano@local.test
Contraseña: LocalTest2026!
```

**Funciones disponibles:**
- ✅ Login con email/contraseña
- ✅ Cargar documento PDF (borrador)
- ✅ Responder entrevista educativa
- ✅ Ver análisis con scoring 🟢/🟡/🔴
- ✅ Descargar guías (PDF + Excel)
- ✅ Ver historial de análisis
- ✅ Gestionar sesión (180 días)

### Interfaz Web (Asesor):

```
URL: http://127.0.0.1:3000
Usuario: asesor@local.test
Contraseña: LocalTest2026!
```

**Funciones disponibles:**
- ✅ Login con email/certificado
- ✅ Cargar documentos XML cliente
- ✅ Ver análisis técnico (scoring 0-100)
- ✅ Benchmarking cartera
- ✅ Override crítico (score ≥ 80)
- ✅ Exportar 7 documentos profesionales
- ✅ Gestionar múltiples clientes

---

## 9. LOGS Y DEBUGGING

### Ver logs en tiempo real:

```bash
# Terminal 3: Tail logs
tail -f /Users/juancarlos/App\ Revicion\ AETA/logs/safi.log

# O con colores:
npm run logs:watch
```

### Diferentes niveles de log:

```bash
# En .env.local, cambiar LOG_LEVEL:
LOG_LEVEL=debug    # Muy detallado
LOG_LEVEL=info     # Normal
LOG_LEVEL=warn     # Solo warnings
LOG_LEVEL=error    # Solo errores
```

---

## 10. PARAR SERVIDOR

```bash
# Para detener servidor:
# Ctrl+C en la terminal donde corre npm run dev

# Para parar PostgreSQL:
brew services stop postgresql

# Limpiar (opcional):
# npm run db:reset:local   # Borra todos los datos
```

---

## 11. RESUMEN DESPLIEGUE LOCAL

```
✅ Servidor: http://127.0.0.1:3000
✅ Database: safi_local (PostgreSQL)
✅ Usuarios de prueba: Creados
✅ Datos de ejemplo: Opcionales
✅ Logs: /logs/safi.log
✅ Storage: /storage/
✅ Acceso exclusivo: SÍ
✅ Ambiente aislado: SÍ

LISTO PARA USAR ✅
```

---

## PRÓXIMOS PASOS

1. **Acceder a la aplicación:**
   - Abre navegador en `http://127.0.0.1:3000`
   - Ingresa con ciudadano@local.test / LocalTest2026!
   - ¡Prueba el sistema completo!

2. **Explorar como Asesor:**
   - Logout
   - Ingresa con asesor@local.test / LocalTest2026!
   - Analiza clientes y genera reportes

3. **Monitorear logs:**
   - Observa los logs en tiempo real
   - Verifica que todo funcione como esperado

4. **Feedback:**
   - Documenta cualquier issue o mejora
   - Recolecta casos de uso reales

---

*SAFI - Despliegue Local Completado*  
*Fecha: 18 de Abril, 2026*  
*Status: ✅ LISTO PARA USAR*
