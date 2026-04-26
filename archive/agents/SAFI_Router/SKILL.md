---
name: SAFI_Router
description: Punto de entrada único a SAFI. Detecta tipo usuario (ciudadano particular vs asesor profesional certificado), carga borrador IRPF (XML/PDF), gestiona sesión/preferencias, y enruta automáticamente al agente apropiado (Ciudadano educativo vs Asesor técnico). Maneja múltiples documentos simultáneamente para asesores.
compatibility: Requiere SAFI_Agente_Ciudadano y SAFI_Agente_Asesor activos
---

# SAFI ROUTER: Punto de Entrada Central

## Propósito

Orquestar la experiencia de usuario en SAFI mediante:
1. **Detección automática** de tipo usuario (ciudadano vs asesor)
2. **Carga documentos** IRPF (PDF borrador AEAT o XML datos cliente)
3. **Enrutamiento inteligente** al flujo apropiado
4. **Gestión sesión** (memoria usuario, preferencias, historial)
5. **Soporte multi-documento** (asesor carga múltiples clientes simultáneamente)

El Router es **transparente** al usuario - elige automáticamente el mejor flujo sin requerir decisiones manuales.

---

## Flujo Principal

```
┌─────────────────────────────────────┐
│  USUARIO ABRE SAFI (por 1ª vez)    │
└────────────┬────────────────────────┘
             │
             ▼
    ┌────────────────────┐
    │  DETECTAR USUARIO  │
    │  (primero: pregunta)│
    └────────┬───────────┘
             │
    ┌────────┴─────────┐
    │                  │
    ▼                  ▼
┌─────────┐      ┌──────────┐
│CIUDADANO│      │  ASESOR  │
│ (cookie)│      │(certificado)│
└────┬────┘      └────┬─────┘
     │                │
     │            ┌───┴──────────────┐
     │            │ ¿Múltiples docs? │
     │            │ (S/N)            │
     │            └───┬──────────┬───┘
     │                │          │
     │           Sí   ▼      No  ▼
     │           ┌─────┐   ┌──────┐
     │           │ X   │   │ 1    │
     │           │docs │   │ doc  │
     │           └──┬──┘   └──┬───┘
     │              │         │
     ├──────────────┴─────────┤
     │                        │
     ▼                        ▼
┌────────────────────┐  ┌──────────────────┐
│CARGAR DOCUMENTO(S) │  │ CARGAR DOCUMENTO │
│(PDF múltiple o XML)│  │(PDF o XML)       │
└────────┬───────────┘  └────────┬─────────┘
         │                       │
         ▼                       ▼
┌────────────────────┐  ┌──────────────────┐
│VERIFICAR TIPO DOC  │  │VERIFICAR TIPO DOC│
│(PDF=PDF,XML=XML)   │  │(PDF=PDF,XML=XML) │
└────────┬───────────┘  └────────┬─────────┘
         │                       │
         ▼                       ▼
┌────────────────────┐  ┌──────────────────┐
│CREAR SESIÓN        │  │CREAR SESIÓN      │
│(ID + metadata)     │  │(ID + metadata)   │
└────────┬───────────┘  └────────┬─────────┘
         │                       │
         ├───────────────────────┤
         │                       │
         ▼                       ▼
    AGENTE             AGENTE
   CIUDADANO           ASESOR
   (flujo único)    (flujo multi-doc)
```

---

## 1. DETECCIÓN DE TIPO USUARIO

### 1.1 Métodos de Detección (Orden Prioridad)

**Método 1: Cookie/Sesión Existente (Si no es primera vez)**
```
Si existe cookie SAFI_UserType:
  → Leer tipo (ciudadano | asesor)
  → Saltarse pregunta
  → Ir a paso 2 (Carga documento)
```

**Método 2: Pregunta Explícita (Primera vez)**
```
Usuario abre SAFI por primera vez (sin cookie)
→ Sistema pregunta:

┌─────────────────────────────────────┐
│ ¿ERES CIUDADANO O ASESOR?           │
│                                     │
│ [○] Ciudadano                       │
│     Soy particular, declaro IRPF    │
│     por mi cuenta                   │
│                                     │
│ [○] Asesor Profesional              │
│     Soy asesor certificado AEAT,    │
│     asesoro clientes                │
│                                     │
│ [○] No sé / Ayuda                   │
│     Quiero entender la diferencia   │
│                                     │
│           [CONTINUAR]               │
└─────────────────────────────────────┘
```

**Método 3: Heurística (Si usuario no responde clara)**
```
Si usuario carga documento:

  SI doc = XML técnico/profesional:
    → Probabilidad alta = ASESOR
    → Pregunta confirmación: "¿Eres asesor? Detectamos XML profesional"

  SI doc = PDF borrador simple:
    → Probabilidad media = CIUDADANO
    → Pregunta confirmación: "¿Eres ciudadano? Detectamos formato AEAT simple"

  SI ambiguo:
    → Ir a Método 2 (pregunta explícita)
```

**Método 4: Cambio Manual (En Cualquier Momento)**
```
En pie de página, opción:
  [Cambiar a modo asesor] | [Cambiar a modo ciudadano]

Cambiar modo = nueva sesión, olvida sesión anterior
```

### 1.2 Gestión Cookie

```json
{
  "SAFI_UserType": {
    "type": "ciudadano|asesor",
    "set_date": "2026-04-13T18:45:00Z",
    "last_access": "2026-04-13T18:45:00Z",
    "session_id": "sess_abc123xyz",
    "user_agent": "Mozilla/5.0...",
    "expiry": "180 días desde last_access"
  }
}
```

**Validación:**
- Cookie válida si < 180 días sin acceso
- Si expira, sistema pide tipo usuario nuevamente
- Usuario puede limpiar cookie manualmente (resetea preferencia)

---

## 2. CARGA DE DOCUMENTO

### 2.1 Formatos Aceptados

| Formato | Ciudadano | Asesor | Detalle |
|---------|-----------|--------|---------|
| **PDF** | ✅ (1) | ✅ (1-5) | Borrador AEAT impreso/escaneado |
| **XML** | ❌ | ✅ (1-20) | Datos técnicos cliente (Renta WEB) |
| **CSV** | ❌ | ✅ (batch) | Múltiples clientes (masivo) |

### 2.2 Proceso Carga

**Ciudadano (1 documento):**
```
[Botón] "Cargar mi borrador"
  │
  ├─ Aceptar: PDF o Imagen
  │
  ├─ Validar:
  │   ├─ Tamaño < 50 MB
  │   ├─ Formato válido
  │   └─ Legible (OCR si imagen)
  │
  ├─ Extraer datos (Skill 2 Parser)
  │
  └─ Ir a Agente Ciudadano
```

**Asesor (1-20 documentos):**
```
[Botón] "Cargar clientes"
  │
  ├─ Seleccionar múltiples archivos (Ctrl+Click)
  │
  ├─ Validar cada doc:
  │   ├─ Tamaño < 50 MB c/u
  │   ├─ Formato (XML primero, si no PDF)
  │   └─ Metadata cliente (NIF, nombre)
  │
  ├─ Procesar en PARALELO (máx 5 simultáneamente)
  │   ├─ Doc 1: Parser → Ciudadano_SKILL
  │   ├─ Doc 2: Parser → Ciudadano_SKILL
  │   ├─ Doc 3: ...
  │
  ├─ Crear matriz resultado:
  │   ├─ Cliente A: score, oportunidades, riesgo
  │   ├─ Cliente B: score, oportunidades, riesgo
  │   └─ ...
  │
  └─ Ir a Agente Asesor (matriz multi-cliente)
```

### 2.3 Validación Documento

```python
def validar_documento(file):
    # Verificaciones antes de procesar
    
    # 1. Tamaño
    if file.size > 50_MB:
        raise "Archivo demasiado grande (máx 50 MB)"
    
    # 2. Tipo MIME
    if file.type not in ["application/pdf", "application/xml", "text/csv"]:
        raise "Formato no soportado (PDF, XML o CSV)"
    
    # 3. Integridad
    if file.is_corrupted():
        raise "Archivo corrupto (verificar integridad)"
    
    # 4. Contenido
    if file.type == "PDF":
        # Verificar que es PDF AEAT (contiene palabras clave)
        if not has_aeat_keywords(file):
            raise "PDF no parece ser borrador AEAT válido"
    
    if file.type == "XML":
        # Verificar estructura XML válida
        if not is_valid_xml(file):
            raise "XML no tiene estructura válida"
    
    # 5. Privacidad
    if has_sensitive_data(file):
        warn("Documento contiene datos sensibles - serán encriptados")
    
    return True  # Válido, procesar
```

---

## 3. ENRUTAMIENTO INTELIGENTE

### 3.1 Lógica Enrutamiento

```
SI tipo_usuario = CIUDADANO:
    │
    ├─ 1 documento cargado
    │
    ├─ CREAR SESIÓN:
    │   ├─ ID sesión único
    │   ├─ NIF cliente (si se puede extraer)
    │   ├─ Timestamp inicio
    │   └─ IP origen (para seguridad)
    │
    └─ INVOCAR: SAFI_Agente_Ciudadano
       └─ Pasar: (documento, sesión_id, contexto)


SI tipo_usuario = ASESOR:
    │
    ├─ 1-20 documentos cargados
    │
    ├─ CREAR SESIÓN:
    │   ├─ ID sesión único
    │   ├─ Certificación AEAT asesor (validar)
    │   ├─ Timestamp inicio
    │   ├─ IPs clientes (si acceso remoto)
    │   └─ Metadatos asesor
    │
    └─ SI 1 documento:
       └─ INVOCAR: SAFI_Agente_Asesor
          └─ Pasar: (documento, sesión_id, contexto)

    └─ SI >1 documento:
       ├─ PROCESAR EN PARALELO (max 5 concurrent):
       │   ├─ Doc 1 → Skill 2 Parser
       │   ├─ Doc 2 → Skill 2 Parser
       │   ├─ Doc 3 → ...
       │
       └─ INVOCAR: SAFI_Agente_Asesor (MODO MULTI-CLIENTE)
          ├─ Pasar: (lista_docs, sesión_id, contexto)
          └─ Salida: Matriz comparativa + benchmarking
```

### 3.2 Validación Certificación Asesor

```
SI usuario se identifica como ASESOR:

    ├─ Solicitar: Número AEAT certificación
    │
    ├─ Validar contra:
    │   ├─ Base datos AEAT público (si disponible)
    │   ├─ Certificado digital (si presenta)
    │   └─ Firma criptográfica
    │
    ├─ SI certificación válida:
    │   └─ Activar "Modo Asesor" completo
    │
    └─ SI certificación NO válida / NO presenta:
        └─ Cambiar a "Modo Ciudadano"
           └─ Mostrar mensaje: "Detectamos que no eres asesor certificado. 
                              Utilizamos modo educativo para particulares."
```

---

## 4. GESTIÓN SESIÓN

### 4.1 Estructura Sesión

```json
{
  "session_id": "sess_ABC123XYZ789",
  "user_type": "ciudadano|asesor",
  "created_at": "2026-04-13T18:45:00Z",
  "last_activity": "2026-04-13T19:00:00Z",
  "expires_at": "2026-04-13T20:45:00Z",
  
  "user_metadata": {
    "user_agent": "Mozilla/5.0...",
    "ip_origin": "192.168.1.1",
    "device": "desktop|mobile|tablet"
  },
  
  "ciudadano": {
    "documento_id": "doc_001",
    "documento_tipo": "PDF|XML",
    "cliente_nif": "12345678A",
    "cliente_nombre": "Juan López",
    "parsed_data": {...},
    "current_step": "entrevista|analisis|guia",
    "progreso": 40
  },
  
  "asesor": {
    "asesor_nif": "87654321B",
    "asesor_nombre": "María García",
    "certificacion_aeat": "2025-ASESOR-123456",
    "documentos": [
      {"doc_id": "doc_001", "cliente_nif": "12345678A", "status": "processing"},
      {"doc_id": "doc_002", "cliente_nif": "87654321C", "status": "done"},
      ...
    ],
    "current_step": "seleccion|analisis|exportacion",
    "matriz_resultado": {...}
  },
  
  "seguridad": {
    "token_sesion": "eyJhbGci...",
    "token_refresh": "eyJhbGci...",
    "ultima_validacion": "2026-04-13T18:50:00Z"
  }
}
```

### 4.2 Operaciones Sesión

**Crear Sesión:**
```
router.create_session(user_type, metadata)
  → Genera ID único (UUID v4)
  → Almacena en memoria + cache temporal (Redis/Memcached)
  → Devuelve session_id al cliente
  → Durabilidad: 1 hora activa (se extiende con cada actividad)
```

**Recuperar Sesión:**
```
router.get_session(session_id)
  → Busca en cache
  → Valida token sesión
  → Si válida: devuelve contexto
  → Si expirada: borra sesión, redirige a inicio
```

**Guardar Progreso:**
```
router.save_progress(session_id, step, data)
  → Actualiza current_step
  → Guarda datos parciales
  → Permite REANUDAR si desconecta
```

**Limpiar Sesión:**
```
router.cleanup_session(session_id)
  → Borra datos temporales
  → Guarda historial (opcional, GDPR compliance)
  → Cierra conexión
```

### 4.3 Persistencia Sesión

| Duración | Contexto | Almacenamiento |
|----------|----------|-----------------|
| **1 min** | Usuario activo escribiendo | Memoria (RAM) |
| **30 min** | Usuario inactivo pero navegando | Cache temporal (Redis) |
| **1 día** | Cookie de preferencia tipo usuario | Cookie del navegador |
| **90 días** | Sesiones antiguas archivadas | Base datos (GDPR) |

---

## 5. CASOS ESPECIALES

### 5.1 Usuario que Cambia de Tipo

```
Escenario: Ciudadano que comienza simple, luego decide asesor

PASO 1: Ciudadano carga documento, comienza análisis
        (sesión tipo = "ciudadano")

PASO 2: A medio camino, decide contratar asesor
        Usuario: "Quiero modo profesional"

PASO 3: Sistema:
        ├─ Cierra sesión ciudadano
        ├─ Crea sesión ASESOR nueva
        ├─ Reutiliza documento existente
        ├─ Invoca Agente Asesor (MODO: documento_previo)
        └─ Muestra: "Cambiando a vista profesional..."

RESULTADO: Matriz técnica en lugar de guía educativa
```

### 5.2 Múltiples Dispositivos (Mismo Usuario)

```
Escenario: Asesor trabaja desde oficina (desktop) + mañana desde móvil

DISPOSITIVO 1 (oficina, desktop):
  Cookie: SAFI_UserType = asesor
  Sesión 1: sess_abc123 (activa)

DISPOSITIVO 2 (móvil, app):
  Cookie: Vacía (primer acceso en móvil)
  Sistema: ¿Eres asesor nuevamente? (pregunta seguridad)
  Sesión 2: sess_xyz789 (nueva sesión)

SEGURIDAD:
  → Dos sesiones activas simultáneamente OK
  → Si una sesión > 1 hora inactiva → cierra automáticamente
  → Log de ambas sesiones para auditoría
```

### 5.3 Fallo de Carga / Reintentos

```
Usuario: Intenta cargar documento, pero conexión falla

OPCIÓN 1: Reintentar
  ├─ Usuario hace click en [Reintentar]
  ├─ Sistema reintenta con mismo file descriptor
  └─ Si sigue fallando: ofrecer descarga local (procesar offline)

OPCIÓN 2: Cambiar archivo
  ├─ Usuario selecciona otro documento
  ├─ Sistema descarta intento anterior
  └─ Intenta con nuevo archivo

OPCIÓN 3: Soporte
  ├─ User hace click en [Contactar soporte]
  ├─ Sistema envía session_id a equipo soporte
  └─ Soporte puede revisar qué fue el error
```

---

## 6. FORMATO SALIDA ROUTER

El Router **NO procesa análisis** - solo detecta, carga, enruta.

Salida mínima:

```json
{
  "router_status": "success",
  "user_type": "ciudadano|asesor",
  "session_id": "sess_ABC123",
  "documento": {
    "id": "doc_001",
    "tipo": "PDF|XML",
    "tamaño_MB": 2.5,
    "timestamp_carga": "2026-04-13T18:45:00Z"
  },
  "proxima_etapa": "agente_ciudadano|agente_asesor",
  "contexto_para_agente": {
    "session_id": "sess_ABC123",
    "user_type": "ciudadano",
    "documento_id": "doc_001",
    "metadata": {...}
  }
}
```

Si hay error:

```json
{
  "router_status": "error",
  "error_code": "FILE_TOO_LARGE|INVALID_FORMAT|CORRUPTED",
  "error_message": "Archivo demasiado grande (máx 50 MB)",
  "sugerencia": "Intenta con un PDF más pequeño o fragmentado"
}
```

---

## 7. LOGS Y AUDITORÍA

El Router registra TODOS los movimientos para compliance + debugging:

```
[2026-04-13 18:45:00] [Router] Sesión nueva: ciudadano
[2026-04-13 18:45:15] [Router] Documento cargado: PDF, 2.5 MB
[2026-04-13 18:45:20] [Router] Validación OK
[2026-04-13 18:45:21] [Router] Enviando a Agente Ciudadano (sess_abc123)
[2026-04-13 18:46:00] [Router] Agente Ciudadano: Step entrevista (40%)
[2026-04-13 18:47:30] [Router] Usuario inactivo 90 seg
[2026-04-13 19:00:00] [Router] Sesión expirada > 1 hora

Log incluye:
  ✅ IP origen (privacidad: hasheada)
  ✅ Dispositivo (navegador, app móvil)
  ✅ Acciones usuario
  ✅ Errores y resoluciones
  ❌ NO incluye: datos personales, cálculos fiscales (eso es de agentes)
```

**Retención:** 
- Logs activos: 30 días
- Archivo: 1 año (GDPR compliance)
- Borrado automático: > 1 año

---

## 8. PARÁMETROS DE CONFIGURACIÓN

Ver `references/configuracion_router.md` para:
- Timeouts sesión (duración inactividad, expiración)
- Límites carga (max archivos, max tamaño)
- Validaciones (qué patrones aceptar)
- Endpoints agentes (URLs de Ciudadano + Asesor)
- Cache (estrategia, TTL)
- Logging (nivel detalle, rotación logs)

---

## DIAGRAMA ALTO NIVEL

```
                    ┌─────────────────┐
                    │   Usuario       │
                    │   Abre SAFI     │
                    └────────┬────────┘
                             │
                    ┌────────▼────────┐
                    │  ROUTER CENTRAL │
                    │                 │
                    │ 1. Detectar     │
                    │ 2. Cargar doc   │
                    │ 3. Validar      │
                    │ 4. Enrutar      │
                    └────────┬────────┘
                             │
                   ┌─────────┴─────────┐
                   │                   │
         ┌─────────▼────────┐ ┌───────▼──────────┐
         │ AGENTE CIUDADANO │ │ AGENTE ASESOR    │
         │                  │ │                  │
         │ ✓ Educativo      │ │ ✓ Técnico        │
         │ ✓ Simple         │ │ ✓ Múltiples docs │
         │ ✓ 1 documento    │ │ ✓ Benchmarking   │
         │ ✓ Escalada 70+   │ │ ✓ Bloqueo 80+    │
         └──────────────────┘ └──────────────────┘
                   │                   │
                   └─────────┬─────────┘
                             │
                    ┌────────▼────────┐
                    │  SKILLS 1-5     │
                    │ (Compartidos)   │
                    └─────────────────┘
```

---

*SAFI Router v1.0*  
*Punto de entrada central - Fase 3*  
*Última actualización: 13 Abril 2026*
