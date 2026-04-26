# Configuración Router SAFI

Parámetros técnicos, endpoints, y variables de configuración para el Router Central.

---

## 1. TIMEOUTS Y DURACIONES SESIÓN

### Sesión Ciudadano

```
Duración máxima activa:     60 minutos (1 hora)
Inactividad antes expiración: 30 minutos sin actividad
Extension automática:        Cada acción usuario extiende 30 min más
Limite total sesión:         No hay límite duro (se renueva)
```

**Ejemplo:**
```
18:45 - Usuario carga documento (sesión inicia)
19:00 - Usuario activo en entrevista
19:15 - Usuario activo (extensión automática otros 30 min)
19:35 - Usuario inactivo 20 min (todavía válida)
19:45 - Usuario inactivo 30 min → EXPIRACIÓN
20:00 - Si usuario intenta continuar → "Sesión expirada, carga documento nuevamente"
```

### Sesión Asesor

```
Duración máxima activa:     120 minutos (2 horas)
Inactividad antes expiración: 45 minutos sin actividad
Extension automática:        Cada acción extiende 45 min más
Limite total sesión:         No hay límite duro
```

**Razón:** Asesor puede tener múltiples clientes, requiere sesiones más largas.

### Procesamiento Paralelo Documentos

```
Máximo documentos simultáneamente:  5
Timeout por documento:               20 segundos (parsing)
Timeout total batch:                 120 segundos (5 docs × 20 + overhead)
Si falla un doc:                     Otros continúan, ese doc muestra error
```

---

## 2. LÍMITES DE CARGA

### Tamaño Archivo

```
Máximo por archivo:         50 MB
Máximo total (asesor):      200 MB (si carga 4 × 50 MB)
Unidad compresión:          ZIP no permitido (descomprimir primero)
```

### Cantidad Archivos

```
Ciudadano:      1 documento (exacto)
Asesor:         1-20 documentos (recomendado máx 10 para UX)
Extensión:      .pdf, .xml, .csv (CSV solo batch asesor)
```

### Validación Tipo MIME

```
application/pdf              → Válido PDF
application/xml              → Válido XML
text/xml                      → Válido XML
text/csv                      → Válido CSV (asesor batch)
application/zip              → RECHAZADO (descomprimir primero)
application/octet-stream     → Sospechar, validar headers
image/*                       → PDF con OCR (lento, máx 10 MB)
```

---

## 3. ENDPOINTS AGENTES

### Endpoint Agente Ciudadano

```
URL: {BASE_URL}/agents/ciudadano
Método: POST
Headers:
  Content-Type: application/json
  Authorization: Bearer {SESSION_TOKEN}
  X-Session-ID: {session_id}

Body:
{
  "session_id": "sess_abc123",
  "documento_id": "doc_001",
  "documento_data": {...},
  "user_metadata": {...}
}

Response (exitoso):
{
  "status": "success",
  "agente": "ciudadano",
  "analisis": {...},
  "siguiente_paso": "entrevista"
}

Response (error):
{
  "status": "error",
  "error": "documento_invalido",
  "mensaje": "No se pudo extraer datos..."
}

Timeout: 30 segundos
Reintentos: 2 (si falla transitorio)
```

### Endpoint Agente Asesor

```
URL: {BASE_URL}/agents/asesor
Método: POST
Headers:
  Content-Type: application/json
  Authorization: Bearer {SESSION_TOKEN}
  X-Session-ID: {session_id}
  X-Asesor-Cert: {certificacion_aeat}

Body:
{
  "session_id": "sess_xyz789",
  "documentos": [
    {
      "documento_id": "doc_001",
      "documento_data": {...}
    },
    {
      "documento_id": "doc_002",
      "documento_data": {...}
    }
  ],
  "asesor_metadata": {...},
  "modo": "simple|multi-cliente"
}

Response (exitoso):
{
  "status": "success",
  "agente": "asesor",
  "resultados": [
    {
      "doc_id": "doc_001",
      "cliente": "Juan López",
      "score": 35,
      "analisis": {...}
    },
    {
      "doc_id": "doc_002",
      "cliente": "María García",
      "score": 65,
      "analisis": {...}
    }
  ],
  "matriz_comparativa": {...}
}

Timeout: 60 segundos (multi-doc)
Reintentos: 1 (operación larga, no reintentar)
```

---

## 4. CACHE Y PERFORMANCE

### Estrategia Cache

```
Nivel 1: Memory (L1)
  Duración: 5 minutos
  Tamaño máx: 100 MB
  Contenido: Sesiones activas, últimos documentos parseados
  Evicción: LRU (Least Recently Used)

Nivel 2: Redis (L2)
  Duración: 30 minutos
  Tamaño máx: 1 GB
  Contenido: Sesiones inactivas, caché cookies tipo usuario
  Evicción: LRU

Nivel 3: Database (L3)
  Duración: 90 días
  Contenido: Historial sesiones (GDPR compliance)
  Evicción: Manual (después 90 días)
```

### Key Patterns

```
Sesión activa:        sess:{session_id}
Tipo usuario:         user_type:{user_id}
Documento parseado:   doc:{documento_id}
Cookie:               SAFI_UserType (navegador)
Token sesión:         token:{session_token}
```

---

## 5. VALIDACIÓN Y REGLAS

### Patrones Aceptar

**Documento PDF (Borrador AEAT):**
```
Debe contener al menos una:
  - Palabra "AEAT" (case-insensitive)
  - Palabra "Hacienda"
  - Número formato "12345678-A" (NIF)
  - Sección "Datos personales"

Si PDF sin estas palabras:
  → Preguntar: "¿Es este realmente un borrador AEAT?"
```

**Documento XML (Datos técnicos):**
```
Debe tener estructura válida:
  ✓ <?xml version="1.0"?>
  ✓ <root> válido
  ✓ Elementos bien cerrados
  ✓ Encoding UTF-8 (preferido)

Si XML no parseable:
  → Error: "XML tiene formato inválido"
```

### Heurística Detección Tipo Usuario

| Señal | Score | Conclusión |
|-------|-------|------------|
| Archivo es XML estructurado | +40 | Probable ASESOR |
| Archivo es PDF simple | +40 | Probable CIUDADANO |
| Usuario carga 5+ documentos | +30 | Definitivamente ASESOR |
| Usuario presenta certificación AEAT | +50 | ASESOR confirmado |
| Usuario selecciona "Ciudadano" explícito | +100 | CIUDADANO confirmado |
| Usuario selecciona "Asesor" explícito | +100 | ASESOR confirmado |

Lógica:
```
Si score > 70 → Asumir tipo (confirmar con usuario)
Si score < 70 → Preguntar explícitamente
```

---

## 6. LOGGING Y AUDITORÍA

### Nivel Detalle Logging

**Level: DEBUG (Desarrollo)**
```
[DEBUG] Router recibe request
[DEBUG] Extrayendo headers: {user_agent}, {ip}
[DEBUG] Validando cookie
[DEBUG] Detectando tipo usuario (score: 45)
[DEBUG] Leyendo archivo del disco (2.5 MB)
[DEBUG] Enviando a Agente Ciudadano
[DEBUG] Sesión creada: sess_abc123
```

**Level: INFO (Producción)**
```
[INFO] Sesión nueva: ciudadano
[INFO] Documento cargado: PDF, 2.5 MB
[INFO] Validación: OK
[INFO] Enrutando: Agente Ciudadano
[INFO] Sesión expirada
```

**Level: WARNING**
```
[WARN] Archivo sospechoso (PDF sin palabras AEAT)
[WARN] Certificación asesor expirada (2025-01-15)
[WARN] Sesión activa > 2 horas
```

**Level: ERROR**
```
[ERROR] Archivo corrupto: EOF inesperado
[ERROR] Agente Ciudadano timeout (>30 seg)
[ERROR] Certificación asesor NO válida
```

### Formato Log

```
[TIMESTAMP] [LEVEL] [COMPONENT] [SESSION_ID] [IP_HASH] [ACCION] [DETALLES]

Ejemplo:
[2026-04-13 18:45:00] [INFO] [Router] [sess_abc123] [a3f5...] 
  [SessionCreate] tipo=ciudadano, user_agent=Firefox, 
  documento=PDF, tamaño=2.5MB
```

### Retención Logs

```
Logs activos (últimas 24h):   /var/logs/safi/router_current.log
Archivo diario:               /var/logs/safi/router_2026-04-13.log
Compresión:                   router_2026-04-13.log.gz (>30 días)
Borrado:                      Automático después 1 año
```

---

## 7. SEGURIDAD

### Tokens Sesión

```
Algoritmo:          JWT (RS256)
Duración:           30 minutos
Refresh token:      14 días
Scope:              sesión única

Header JWT:
{
  "alg": "RS256",
  "typ": "JWT"
}

Payload JWT:
{
  "session_id": "sess_abc123",
  "user_type": "ciudadano",
  "iat": 1681412700,
  "exp": 1681414500,
  "iss": "safi-router"
}

Validación en cada request:
  ✓ Firma válida (con private key router)
  ✓ No expirado
  ✓ Issuer correcto
  ✓ Scope correcto
```

### IP Validation (Opcional, Seguridad Extra)

```
Si habilitado:
  - Primera solicitud: IP 192.168.1.1
  - Segunda solicitud: IP 192.168.1.1 ✓ OK
  - Tercera solicitud: IP 10.0.0.50 ✗ RECHAZO
    ("IP origen cambió, posible session hijacking")

Configuración:
  ENABLE_IP_VALIDATION: false (deshabilitado por defecto)
  ALLOW_IP_CHANGE: true (permitir cambios de IP de una vez)
  IP_WHITELIST: [] (lista blanca opcional)
```

### Encriptación Datos Sensibles

```
En tránsito:     HTTPS/TLS 1.2+
En cache:        AES-256-CBC (clave separada)
En disco:        AES-256-CBC (clave separada, bóveda)
En memoria:      Plaintext (pero volátil)

Datos sensibles:
  - NIFs (hashear siempre)
  - Nombres clientes (en contexto sesión, OK)
  - Datos fiscales (en documentos, encriptados)
```

---

## 8. VARIABLES DE ENTORNO

```bash
# Endpoints
SAFI_AGENT_CIUDADANO_URL=http://localhost:8001/agents/ciudadano
SAFI_AGENT_ASESOR_URL=http://localhost:8002/agents/asesor

# Timeouts
ROUTER_SESSION_TIMEOUT=60  # minutos
ROUTER_INACTIVITY_TIMEOUT=30  # minutos
ROUTER_PARSE_TIMEOUT=20  # segundos

# Límites
MAX_FILE_SIZE_MB=50
MAX_FILES_ASESOR=20
MAX_CONCURRENT_DOCS=5

# Logging
LOG_LEVEL=INFO  # DEBUG, INFO, WARN, ERROR
LOG_FORMAT=json  # json o text
LOG_RETENTION_DAYS=365

# Seguridad
ENABLE_IP_VALIDATION=false
JWT_SECRET_KEY=...
JWT_ALGORITHM=RS256

# Cache
CACHE_STRATEGY=redis  # memory, redis, hybrid
REDIS_HOST=localhost
REDIS_PORT=6379
CACHE_TTL_MINUTES=30

# AEAT Validación
AEAT_CERT_VALIDATION_ENABLED=true
AEAT_API_URL=https://api.aeat.es/certificaciones
```

---

## 9. MONITOREO Y ALERTS

### Métricas Principales

```
Métrica                       Alerta Si
─────────────────────────────────────────
Sesiones activas > 1000       → Possible attack
Latencia parseado > 30 seg    → Timeout próximo
Tasa errores > 5%             → Issue en agentes
CPU Router > 80%              → Scale up needed
Memoria > 90%                 → Cache evict o restart
Documentos rechazados > 20%   → Validación demasiado estricta
```

### Dashboard Monitoreo

```
Metrics to display:
  ✓ Sesiones activas (línea histórica)
  ✓ Tasa éxito enrutamiento (%)
  ✓ Tiempo promedio parseado (seg)
  ✓ Documentos procesados (contador)
  ✓ Errores últimas 24h (gráfico)
  ✓ Saturación agentes (%)
```

---

## 10. CHECKLIST DESPLIEGUE

```
Pre-producción:
  □ Todas variables env configuradas
  □ Certificados HTTPS válidos
  □ Endpoints agentes accesibles
  □ Redis/Cache funcionando
  □ Logs se escriben correctamente
  □ AEAT validation API disponible
  □ Load test: 100 sesiones simultáneamente
  □ Failover testado

Post-despliegue:
  □ Monitores activos
  □ Alertas configuradas
  □ Soporte notificado
  □ Usuarios piloto OK
  □ Dashboard visible
  □ Logs se rotan correctamente
```

---

*Configuración Router v1.0*  
*Basado en prácticas SAFI 2026*  
*Última actualización: 13 Abril 2026*
