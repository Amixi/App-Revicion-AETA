# QA Integral - Ejecución Diaria

**Período:** 14-19 de Abril, 2026  
**Objetivo:** Validación completa antes de beta testing  
**Status Actual:** Pendiente de iniciar

---

## DÍA 1: Lunes 14 de Abril - Testing de Integración (Parte 1)

### Mañana: Agente Ciudadano (AC)

```
AC-INT-001 - Parser carga PDF
  ☐ Preparar: borrador_2025.pdf (245 KB)
  ☐ Ejecutar: upload en SAFI ciudadano
  ☐ Validar: parsed data en JSON
  ☐ Status: ⏳ PENDIENTE
  ☐ Tiempo: ___

AC-INT-002 - Entrevista preguntas educativas
  ☐ Preparar: ciudadano sin documentación
  ☐ Ejecutar: responder entrevista
  ☐ Validar: 5-7 preguntas, sin jerga
  ☐ Status: ⏳ PENDIENTE
  ☐ Tiempo: ___

AC-INT-003 - Analizador genera oportunidades
  ☐ Preparar: datos completos
  ☐ Ejecutar: generar análisis
  ☐ Validar: oportunidades + colores 🟢/🟡/🔴
  ☐ Status: ⏳ PENDIENTE
  ☐ Tiempo: ___

AC-INT-004 - Escalada automática ≥70
  ☐ Preparar: caso riesgoso (score 75)
  ☐ Ejecutar: intentar proceder
  ☐ Validar: BLOQUEADO + asesores listados
  ☐ Status: ⏳ PENDIENTE
  ☐ Tiempo: ___

AC-INT-005 - Exportación PDF/Excel
  ☐ Preparar: análisis completado
  ☐ Ejecutar: descargar archivos
  ☐ Validar: archivos válidos + contenido OK
  ☐ Status: ⏳ PENDIENTE
  ☐ Tiempo: ___
```

**Subtotal AC:** 0/5 PASS | Tiempo: ___

### Tarde: Router Central (RT)

```
RT-INT-001 - Detección ciudadano
  ☐ Preparar: usuario sin certificación
  ☐ Ejecutar: acceso a SAFI
  ☐ Validar: UI ciudadano, enrutamiento correcto
  ☐ Status: ⏳ PENDIENTE
  ☐ Tiempo: ___

RT-INT-002 - Detección asesor
  ☐ Preparar: usuario con certificación AEAT válida
  ☐ Ejecutar: acceso a SAFI
  ☐ Validar: UI asesor, enrutamiento correcto
  ☐ Status: ⏳ PENDIENTE
  ☐ Tiempo: ___

RT-INT-003 - Downgrade certificación falsa
  ☐ Preparar: usuario con certificado fake
  ☐ Ejecutar: intento acceso asesor
  ☐ Validar: downgrade a ciudadano automático
  ☐ Status: ⏳ PENDIENTE
  ☐ Tiempo: ___
```

**Subtotal RT (Día 1):** 0/3 PASS | Tiempo: ___

**TOTAL DÍA 1:** 0/8 PASS

---

## DÍA 2: Martes 15 de Abril - Testing de Integración (Parte 2)

### Mañana: Agente Asesor (AS)

```
AS-INT-001 - Parser exhaustivo XML
  ☐ Preparar: cliente_xml_detallado.xml
  ☐ Ejecutar: upload como asesor
  ☐ Validar: análisis técnico, scoring 0-100
  ☐ Status: ⏳ PENDIENTE
  ☐ Tiempo: ___

AS-INT-002 - Marco Legal exhaustivo
  ☐ Preparar: cambio estructura asalariado→autónomo
  ☐ Ejecutar: generar análisis
  ☐ Validar: referencias art+ley, jurisprudencia
  ☐ Status: ⏳ PENDIENTE
  ☐ Tiempo: ___

AS-INT-003 - Analizador scoring técnico
  ☐ Preparar: 3 cambios paralelos
  ☐ Ejecutar: generar scoring
  ☐ Validar: fórmula correcta (audit% × doc × juris)
  ☐ Status: ⏳ PENDIENTE
  ☐ Tiempo: ___

AS-INT-004 - Bloqueo automático ≥80
  ☐ Preparar: cambio score 85
  ☐ Ejecutar: intentar proceder
  ☐ Validar: BLOQUEADO + opción override
  ☐ Status: ⏳ PENDIENTE
  ☐ Tiempo: ___

AS-INT-005 - Multi-cliente benchmarking
  ☐ Preparar: 5 clientes con análisis
  ☐ Ejecutar: generar cartera analytics
  ☐ Validar: percentiles + comparación correcta
  ☐ Status: ⏳ PENDIENTE
  ☐ Tiempo: ___

AS-INT-006 - Exportación 7 documentos
  ☐ Preparar: análisis completado
  ☐ Ejecutar: descargar todos documentos
  ☐ Validar: 7 archivos válidos, sin errores
  ☐ Status: ⏳ PENDIENTE
  ☐ Tiempo: ___
```

**Subtotal AS:** 0/6 PASS | Tiempo: ___

### Tarde: Router Central (RT) - continuación

```
RT-INT-004 - Gestión sesión 180 días
  ☐ Preparar: usuario accede día 1
  ☐ Ejecutar: regresa día 90
  ☐ Validar: sesión activa, datos preservados
  ☐ Status: ⏳ PENDIENTE
  ☐ Tiempo: ___

RT-INT-005 - Multi-documento paralelo
  ☐ Preparar: asesor con 5 documentos
  ☐ Ejecutar: carga simultánea
  ☐ Validar: procesamiento paralelo, tiempo < 5 min
  ☐ Status: ⏳ PENDIENTE
  ☐ Tiempo: ___
```

**Subtotal RT (Día 2):** 0/2 PASS | Tiempo: ___

**TOTAL DÍA 2:** 0/8 PASS  
**TOTAL INTEGRACIÓN (Día 1-2):** 0/16 PASS | Criterio: 16/16

---

## DÍA 3: Miércoles 16 de Abril - Testing E2E

### Mañana: Flujos Ciudadano

```
FLOW-C1 - Ciudadano simple (verde)
  ☐ Paso 1: Login
  ☐ Paso 2: Detección ciudadano
  ☐ Paso 3: Carga PDF
  ☐ Paso 4: Entrevista
  ☐ Paso 5: Resultados 🟢
  ☐ Paso 6: Descarga guía
  ☐ Status: ⏳ PENDIENTE
  ☐ Tiempo: ___

FLOW-C2 - Ciudadano escalada (rojo)
  ☐ Paso 1: Carga documento riesgoso
  ☐ Paso 2: Detección score ≥70
  ☐ Paso 3: BLOQUEO
  ☐ Paso 4: Asesores listados
  ☐ Paso 5: Presupuesto visible
  ☐ Status: ⏳ PENDIENTE
  ☐ Tiempo: ___

FLOW-C3 - Ciudadano múltiples cambios
  ☐ Paso 1: Carga (4 cambios)
  ☐ Paso 2: Análisis integrado
  ☐ Paso 3: Cronograma por semana
  ☐ Paso 4: Exporta guía coordinada
  ☐ Status: ⏳ PENDIENTE
  ☐ Tiempo: ___
```

**Subtotal Ciudadano:** 0/3 PASS | Tiempo: ___

### Tarde: Flujos Asesor

```
FLOW-A1 - Asesor análisis exhaustivo
  ☐ Paso 1: Login asesor
  ☐ Paso 2: Carga XML cliente
  ☐ Paso 3: Análisis exhaustivo (5 min)
  ☐ Paso 4: Scoring 0-100
  ☐ Paso 5: Exporta 7 documentos
  ☐ Status: ⏳ PENDIENTE
  ☐ Tiempo: ___

FLOW-A2 - Asesor multi-cliente
  ☐ Paso 1: Carga 5 clientes paralelo
  ☐ Paso 2: Procesamiento simultáneo
  ☐ Paso 3: Benchmarking se ejecuta
  ☐ Paso 4: Percentiles mostrados
  ☐ Paso 5: Cartera analytics lista
  ☐ Status: ⏳ PENDIENTE
  ☐ Tiempo: ___

FLOW-A3 - Asesor override crítico
  ☐ Paso 1: Score 85 BLOQUEADO
  ☐ Paso 2: Proporciona justificación
  ☐ Paso 3: Firma digitalmente
  ☐ Paso 4: Sistema acepta override
  ☐ Paso 5: Audit trail registrado
  ☐ Status: ⏳ PENDIENTE
  ☐ Tiempo: ___
```

**Subtotal Asesor:** 0/3 PASS | Tiempo: ___

**TOTAL E2E (Día 3):** 0/6 PASS | Criterio: 6/6

---

## DÍA 4: Jueves 17 de Abril - Testing de Performance

### Día completo: Métricas y Carga

```
PERF-001 - Ciudadano análisis (<2 min)
  ☐ Ejecutar: análisis ciudadano
  ☐ Medir: tiempo total
  ☐ Validar: < 2 min (tolerancia: 2.5 min)
  ☐ Resultado: ___ min
  ☐ Status: ⏳ PENDIENTE

PERF-002 - Asesor análisis (<5 min)
  ☐ Ejecutar: análisis asesor
  ☐ Medir: tiempo total
  ☐ Validar: < 5 min (tolerancia: 6 min)
  ☐ Resultado: ___ min
  ☐ Status: ⏳ PENDIENTE

PERF-003 - Multi-cliente asesor (<10 min)
  ☐ Ejecutar: 5 clientes paralelo
  ☐ Medir: tiempo total
  ☐ Validar: < 10 min (tolerancia: 12 min)
  ☐ Resultado: ___ min
  ☐ Status: ⏳ PENDIENTE

PERF-004 - Exportación PDF (<10 sec)
  ☐ Ejecutar: generar PDF
  ☐ Medir: tiempo descarga
  ☐ Validar: < 10 sec (tolerancia: 15 sec)
  ☐ Resultado: ___ sec
  ☐ Status: ⏳ PENDIENTE

PERF-005 - Descarga archivo (<5 sec)
  ☐ Ejecutar: descargar Excel
  ☐ Medir: tiempo descarga
  ☐ Validar: < 5 sec (tolerancia: 7 sec)
  ☐ Resultado: ___ sec
  ☐ Status: ⏳ PENDIENTE

PERF-006 - Router clasificación (<1 sec)
  ☐ Ejecutar: detección usuario
  ☐ Medir: tiempo clasificación
  ☐ Validar: < 1 sec (tolerancia: 2 sec)
  ☐ Resultado: ___ sec
  ☐ Status: ⏳ PENDIENTE
```

**Testing de Carga:**

```
LOAD-001 - 10 ciudadanos simultáneos
  ☐ Setup: simulador de 10 usuarios
  ☐ Ejecutar: análisis paralelo
  ☐ Validar: todos completan en < 3 min
  ☐ Status: ⏳ PENDIENTE
  ☐ Resultado: ___

LOAD-002 - 5 asesores × 5 clientes
  ☐ Setup: 25 análisis simultáneos
  ☐ Ejecutar: procesamiento paralelo
  ☐ Validar: todos completan en < 10 min
  ☐ Status: ⏳ PENDIENTE
  ☐ Resultado: ___
```

**TOTAL Performance (Día 4):** 0/8 PASS | Criterio: 6/6 métricas OK

---

## DÍA 5: Viernes 18 de Abril - Testing de Seguridad

### Autenticación & Autorización

```
SEC-001 - JWT token expiry
  ☐ Ejecutar: token expirado intenta acceso
  ☐ Validar: error 401, redirige login
  ☐ Status: ⏳ PENDIENTE
  ☐ Resultado: ___

SEC-002 - Token tampering
  ☐ Ejecutar: modifica JWT payload
  ☐ Validar: firma inválida, rechazado
  ☐ Status: ⏳ PENDIENTE
  ☐ Resultado: ___

SEC-003 - Certificación falsa
  ☐ Ejecutar: certificado AEAT fake
  ☐ Validar: validación falla, downgrade
  ☐ Status: ⏳ PENDIENTE
  ☐ Resultado: ___

SEC-004 - Session hijacking
  ☐ Ejecutar: usa cookie de otro usuario
  ☐ Validar: sesión rechazada
  ☐ Status: ⏳ PENDIENTE
  ☐ Resultado: ___
```

### Encriptación & Protección

```
SEC-005 - HTTPS enforced
  ☐ Ejecutar: HTTP vs HTTPS
  ☐ Validar: solo HTTPS permitido
  ☐ Status: ⏳ PENDIENTE
  ☐ Resultado: ___

SEC-006 - Datos en reposo
  ☐ Ejecutar: acceso directo BD
  ☐ Validar: datos encriptados (AES-256)
  ☐ Status: ⏳ PENDIENTE
  ☐ Resultado: ___

SEC-007 - Autorización archivos
  ☐ Ejecutar: accesa archivo otro usuario
  ☐ Validar: acceso denegado
  ☐ Status: ⏳ PENDIENTE
  ☐ Resultado: ___
```

### Inyecciones & Validación

```
SEC-008 - SQL injection
  ☐ Ejecutar: input "'; DROP TABLE...
  ☐ Validar: treated como string literal
  ☐ Status: ⏳ PENDIENTE
  ☐ Resultado: ___

SEC-009 - XSS prevention
  ☐ Ejecutar: input "<script>alert..."
  ☐ Validar: escapado/sanitizado
  ☐ Status: ⏳ PENDIENTE
  ☐ Resultado: ___

SEC-010 - XML injection
  ☐ Ejecutar: XML malformado
  ☐ Validar: parse error controlado
  ☐ Status: ⏳ PENDIENTE
  ☐ Resultado: ___

SEC-011 - File upload validation
  ☐ Ejecutar: .exe disfrazado de .pdf
  ☐ Validar: MIME validation falla
  ☐ Status: ⏳ PENDIENTE
  ☐ Resultado: ___
```

### Compliance & Auditoría

```
SEC-012 - Audit logging
  ☐ Ejecutar: usuario realiza análisis
  ☐ Validar: evento registrado
  ☐ Status: ⏳ PENDIENTE
  ☐ Resultado: ___

SEC-013 - Data retention
  ☐ Ejecutar: sesión > 90 días
  ☐ Validar: datos archivados
  ☐ Status: ⏳ PENDIENTE
  ☐ Resultado: ___

SEC-014 - GDPR compliance
  ☐ Ejecutar: derecho al olvido
  ☐ Validar: borrado en 30 días
  ☐ Status: ⏳ PENDIENTE
  ☐ Resultado: ___
```

**TOTAL Seguridad (Día 5):** 0/14 PASS | Criterio: 14/14 PASS

---

## DÍA 6: Sábado 19 de Abril - Validación Final

### Ambiente Producción

```
PROD-001 - SSL/TLS válido
  ☐ Verificar: certificado no expirado
  ☐ Status: ☐ OK  ☐ ISSUE
  ☐ Resultado: ___

PROD-002 - CORS configurado
  ☐ Verificar: dominios permitidos
  ☐ Status: ☐ OK  ☐ ISSUE
  ☐ Resultado: ___

PROD-003 - Rate limiting
  ☐ Verificar: 10 req/min ciudadano, 50 asesor
  ☐ Status: ☐ OK  ☐ ISSUE
  ☐ Resultado: ___

PROD-004 - Backups
  ☐ Verificar: diarios, 90-días retención
  ☐ Status: ☐ OK  ☐ ISSUE
  ☐ Resultado: ___

PROD-005 - Health checks
  ☐ Verificar: cada 1 minuto activo
  ☐ Status: ☐ OK  ☐ ISSUE
  ☐ Resultado: ___

PROD-006 - Alertas
  ☐ Verificar: CPU, memoria, latencia configuradas
  ☐ Status: ☐ OK  ☐ ISSUE
  ☐ Resultado: ___

PROD-007 - Logging
  ☐ Verificar: logs centralizados
  ☐ Status: ☐ OK  ☐ ISSUE
  ☐ Resultado: ___

PROD-008 - APM
  ☐ Verificar: Application Performance Monitoring activo
  ☐ Status: ☐ OK  ☐ ISSUE
  ☐ Resultado: ___

PROD-009 - Runbooks
  ☐ Verificar: incidentes documentados
  ☐ Status: ☐ OK  ☐ ISSUE
  ☐ Resultado: ___

PROD-010 - Rollback
  ☐ Verificar: guías de rollback preparadas
  ☐ Status: ☐ OK  ☐ ISSUE
  ☐ Resultado: ___

PROD-011 - Encriptación
  ☐ Verificar: datos validados AES-256
  ☐ Status: ☐ OK  ☐ ISSUE
  ☐ Resultado: ___

PROD-012 - Audit logging
  ☐ Verificar: audit logging verificado
  ☐ Status: ☐ OK  ☐ ISSUE
  ☐ Resultado: ___

PROD-013 - GDPR
  ☐ Verificar: GDPR readiness confirmada
  ☐ Status: ☐ OK  ☐ ISSUE
  ☐ Resultado: ___

PROD-014 - T&C
  ☐ Verificar: términos servicio actualizados
  ☐ Status: ☐ OK  ☐ ISSUE
  ☐ Resultado: ___
```

**TOTAL Ambiente (Día 6):** 0/14 items | Criterio: 14/14 OK

### Consolidación de Resultados

```
Resumen Final:
├─ Integración: ☐ 16/16 PASS
├─ E2E: ☐ 6/6 PASS
├─ Performance: ☐ 6/6 OK
├─ Seguridad: ☐ 14/14 PASS
├─ Ambiente: ☐ 14/14 OK
└─ Bugs Críticos: ☐ 0

DECISIÓN GO/NO-GO:
  ☐ VERDE: Todos OK → PROCEDER A BETA (Apr 20)
  ☐ ROJO: Issues detectados → DIFERIR BETA
```

---

## Resumen Semanal

| Día | Fase | Target | Alcanzado | Status |
|-----|------|--------|-----------|--------|
| **14** | Integración AC+RT | 8/8 | 0/8 | ⏳ |
| **15** | Integración AS+RT | 8/8 | 0/8 | ⏳ |
| **16** | E2E Ciudadano + Asesor | 6/6 | 0/6 | ⏳ |
| **17** | Performance | 8/8 | 0/8 | ⏳ |
| **18** | Seguridad | 14/14 | 0/14 | ⏳ |
| **19** | Ambiente + Decisión | 14/14 | 0/14 | ⏳ |
| **TOTAL** | QA Integral | 58/58 | 0/58 | ⏳ |

---

*QA Ejecución Diaria*  
*Período: 14-19 Abril, 2026*  
*Status: PENDIENTE DE INICIAR*
