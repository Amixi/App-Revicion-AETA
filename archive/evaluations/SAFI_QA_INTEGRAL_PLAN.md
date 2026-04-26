# QA Integral Fase 3 - Plan de Validación

**Versión:** 1.0  
**Fecha:** 13 de Abril, 2026  
**Duración Estimada:** 3-4 días (Apr 14-19)  
**Objective:** Validación completa antes de despliegue beta

---

## Resumen Ejecutivo

QA Integral valida que la arquitectura triple-agente funciona correctamente en ambiente controlado antes del beta testing. Cobertura total de:

- ✅ Integración de componentes (3 agentes + 5 skills)
- ✅ Flujos end-to-end (ciudadano, asesor, router)
- ✅ Performance y escalabilidad
- ✅ Seguridad y compliance
- ✅ Experiencia de usuario

**Criterio de Éxito:** 100% de test cases PASS + 0 bugs críticos

---

## Fase 1: Testing de Integración (2 días - Apr 14-15)

### 1.1 Validación de Componentes Individuales

**Objetivo:** Verificar que cada componente funciona aisladamente

#### Agente Ciudadano
```
Test: AC-INT-001 - Parser carga PDF correctamente
├─ Input: borrador_2025.pdf (245 KB)
├─ Expected: Parsed data en formato JSON
└─ Validation: ✅ [field: content, field: metadata, field: ingresos]

Test: AC-INT-002 - Entrevista formula preguntas educativas
├─ Input: ciudadano sin documentación
├─ Expected: 5-7 preguntas personalizadas
└─ Validation: ✅ [sin jerga técnica, sin referencias artículos]

Test: AC-INT-003 - Analizador genera oportunidades
├─ Input: datos completados ciudadano
├─ Expected: array de oportunidades con risk 🟢/🟡/🔴
└─ Validation: ✅ [scores educativos 0-100, conversion a colores]

Test: AC-INT-004 - Escalada automática ≥70
├─ Input: ciudadano con cambio score 75
├─ Expected: BLOQUEADO + contactos asesores
└─ Validation: ✅ [no permite continuar, ofrece alternativas]

Test: AC-INT-005 - Exportación PDF/Excel
├─ Input: análisis completado
├─ Expected: archivos descargables
└─ Validation: ✅ [PDF imprimible, Excel editable, sin errores formato]
```

#### Agente Asesor
```
Test: AS-INT-001 - Parser exhaustivo XML
├─ Input: cliente_xml_detallado.xml
├─ Expected: análisis técnico completo
└─ Validation: ✅ [detección discrepancias vs AEAT, scoring 0-100]

Test: AS-INT-002 - Marco Legal exhaustivo
├─ Input: cambio estructura asalariado→autónomo
├─ Expected: referencias legales + jurisprudencia
└─ Validation: ✅ [art+ley, STS references, actualizado 2024-2025]

Test: AS-INT-003 - Analizador scoring técnico
├─ Input: 3 cambios paralelos
├─ Expected: scoring individual + agregado
└─ Validation: ✅ [fórmula: audit% × doc_factor × juris_factor = score]

Test: AS-INT-004 - Bloqueo automático ≥80
├─ Input: asesor con cambio score 85
├─ Expected: BLOQUEADO + opción override
└─ Validation: ✅ [permite override con justificación + firma]

Test: AS-INT-005 - Multi-cliente benchmarking
├─ Input: 5 clientes con análisis
├─ Expected: cartera analytics + percentiles
└─ Validation: ✅ [comparación relativa correcta, percentil 0-100]

Test: AS-INT-006 - Exportación 7 documentos
├─ Input: análisis completado
├─ Expected: ejecutivo, matrices, cartas, templates, etc.
└─ Validation: ✅ [PDF/Excel/Word válidos, sin errores contenido]
```

#### Router Central
```
Test: RT-INT-001 - Detección ciudadano
├─ Input: usuario sin certificación AEAT
├─ Expected: enrutado a /agents/ciudadano
└─ Validation: ✅ [confidence >90%, UI educativa]

Test: RT-INT-002 - Detección asesor
├─ Input: usuario con certificación válida
├─ Expected: enrutado a /agents/asesor
└─ Validation: ✅ [validación AEAT correcta, UI técnica]

Test: RT-INT-003 - Downgrade certificación falsa
├─ Input: usuario dice "asesor" pero certificado fake
├─ Expected: downgrade a ciudadano
└─ Validation: ✅ [mensaje educativo, cambio automático]

Test: RT-INT-004 - Gestión sesión 180 días
├─ Input: usuario accede, se va, vuelve día 90
├─ Expected: sesión aún activa, datos preservados
└─ Validation: ✅ [cookie válida, histórico recuperado]

Test: RT-INT-005 - Multi-documento paralelo
├─ Input: asesor carga 5 documentos simultáneamente
├─ Expected: procesamiento paralelo, resultados coordinados
└─ Validation: ✅ [tiempo < 5 minutos, sin race conditions]
```

**Timeline Phase 1:** 2 días (Apr 14-15)  
**Criterio de Éxito:** 16/16 test cases PASS

---

## Fase 2: Testing de Flujos End-to-End (1.5 días - Apr 16-17)

### 2.1 Flujos Ciudadano Completos

```
Test: FLOW-C1 - Ciudadano simple (verde)
├─ Precondición: usuario nuevo
├─ Pasos:
│  1. Login con DNI/contraseña
│  2. Sistema detecta ciudadano
│  3. Carga PDF borrador
│  4. Completa entrevista
│  5. Obtiene resultados 🟢 VERDE
│  6. Descarga guía visual
└─ Validación: ✅ [flujo 6 pasos completo, sin errores]

Test: FLOW-C2 - Ciudadano escalada automática (rojo)
├─ Precondición: usuario con cambio riesgoso
├─ Pasos:
│  1. Carga documento
│  2. SAFI detecta score ≥70
│  3. Sistema BLOQUEA cambio
│  4. Ofrece 3+ asesores certificados
│  5. Presupuesto estimado mostrado
└─ Validación: ✅ [escalada funciona, asesores reales listados]

Test: FLOW-C3 - Ciudadano cambios múltiples
├─ Precondición: usuario con 4+ cambios paralelos
├─ Pasos:
│  1. Carga documento
│  2. SAFI detecta múltiples cambios
│  3. Análisis integrado (no 4 análisis separados)
│  4. Cronograma por semana generado
│  5. Exporta guía coordinada
└─ Validación: ✅ [cronograma lógico, no confuso]
```

### 2.2 Flujos Asesor Completos

```
Test: FLOW-A1 - Asesor análisis exhaustivo
├─ Precondición: asesor certificado, 1 cliente
├─ Pasos:
│  1. Login con certificado AEAT
│  2. Sistema reconoce asesor
│  3. Carga XML cliente
│  4. Análisis exhaustivo 5 minutos
│  5. Obtiene scoring 0-100
│  6. Exporta 7 documentos
└─ Validación: ✅ [scoring preciso, documentos completos]

Test: FLOW-A2 - Asesor multi-cliente benchmarking
├─ Precondición: asesor con 5 clientes
├─ Pasos:
│  1. Carga 5 clientes paralelo (max 5)
│  2. Sistema procesa simultáneamente
│  3. Benchmarking se ejecuta
│  4. Percentiles mostrados
│  5. Cartera analytics generada
└─ Validación: ✅ [tiempo < 10 min, benchmarking acurado]

Test: FLOW-A3 - Asesor override crítico
├─ Precondición: cambio score 85 (bloqueado)
├─ Pasos:
│  1. SAFI bloquea cambio
│  2. Asesor proporciona justificación
│  3. Firma digitalmente
│  4. Sistema acepta override
│  5. Audit trail registrado
└─ Validación: ✅ [override legal, registro inmutable]
```

### 2.3 Flujos Router

```
Test: FLOW-R1 - Router transición ciudadano→asesor
├─ Precondición: usuario inicia como ciudadano
├─ Pasos:
│  1. Usuario decide cambiar a asesor mid-sesión
│  2. Router detecta cambio
│  3. Cierra sesión ciudadano
│  4. Abre sesión asesor
│  5. Documento anterior reutilizado
└─ Validación: ✅ [sin perder datos, sin errores sesión]
```

**Timeline Phase 2:** 1.5 días (Apr 16-17)  
**Criterio de Éxito:** 6/6 flujos PASS

---

## Fase 3: Testing de Performance (1 día - Apr 18)

### 3.1 Métricas de Rendimiento

| Métrica | Target | Tolerance |
|---------|--------|-----------|
| Ciudadano análisis | <2 min | <2.5 min |
| Asesor análisis | <5 min | <6 min |
| Asesor multi-cliente (5) | <10 min | <12 min |
| Exportación PDF | <10 sec | <15 sec |
| Descarga archivo | <5 sec | <7 sec |
| Router clasificación | <1 sec | <2 sec |

### 3.2 Testing de Carga

```
Test: PERF-001 - Ciudadano simultáneos
├─ Load: 10 ciudadanos analizando en paralelo
├─ Expected: todos completan en <3 min
└─ Validation: ✅ [sin timeouts, sin errores, respuesta rápida]

Test: PERF-002 - Asesor simultáneos
├─ Load: 5 asesores con 5 clientes cada uno
├─ Expected: todos completan en <10 min
└─ Validation: ✅ [sin race conditions, datos consistentes]

Test: PERF-003 - Picos de tráfico
├─ Load: spike de 50 usuarios en 1 minuto
├─ Expected: sistema maneja sin crashes
└─ Validation: ✅ [graceful degradation, queue management]
```

### 3.3 Testing de Escalabilidad

```
Test: SCALE-001 - Crecimiento datos
├─ Scenario: 100 ciudadanos, 50 asesores, 500 análisis acumulados
├─ Expected: sistema funciona sin lentitud
└─ Validation: ✅ [database performance OK, queries optimized]
```

**Timeline Phase 3:** 1 día (Apr 18)  
**Criterio de Éxito:** 6/6 métricas dentro de tolerancia

---

## Fase 4: Testing de Seguridad (1 día - Apr 19)

### 4.1 Autenticación & Autorización

```
Test: SEC-001 - JWT token expiry
├─ Scenario: token expirado intenta acceso
├─ Expected: error 401, redirige a login
└─ Validation: ✅ [sin acceso no autorizado]

Test: SEC-002 - Token tampering
├─ Scenario: usuario modifica JWT payload
├─ Expected: firma inválida, rechazado
└─ Validation: ✅ [RS256 signature validation funciona]

Test: SEC-003 - Certificación AEAT falsa
├─ Scenario: asesor con certificado fake intenta acceso
├─ Expected: validación falla, downgrade a ciudadano
└─ Validation: ✅ [AEAT validation endpoint consultado]

Test: SEC-004 - Session hijacking prevention
├─ Scenario: intento usar cookie de otro usuario
├─ Expected: sesión rechazada
└─ Validation: ✅ [session binding a IP + user-agent]
```

### 4.2 Encriptación & Protección de Datos

```
Test: SEC-005 - Datos en tránsito (HTTPS)
├─ Scenario: conexión HTTP vs HTTPS
├─ Expected: solo HTTPS permitido
└─ Validation: ✅ [HSTS headers presentes, SSL válido]

Test: SEC-006 - Datos en reposo
├─ Scenario: acceso directo a base datos
├─ Expected: datos encriptados (AES-256)
└─ Validation: ✅ [plaintext no visible, keys rotadas]

Test: SEC-007 - Archivos usuario
├─ Scenario: intento acceder archivo de otro usuario
├─ Expected: acceso denegado
└─ Validation: ✅ [authorization checks en lugar]
```

### 4.3 Inyección & Validación

```
Test: SEC-008 - SQL injection
├─ Scenario: input "'; DROP TABLE users; --"
├─ Expected: treated como string literal
└─ Validation: ✅ [parameterized queries usadas]

Test: SEC-009 - XSS prevention
├─ Scenario: input "<script>alert('xss')</script>"
├─ Expected: escapado/sanitizado
└─ Validation: ✅ [output encoding correcto]

Test: SEC-010 - XML injection
├─ Scenario: XML malformado cargado
├─ Expected: parse error controlado
└─ Validation: ✅ [sin exposición de stack trace]

Test: SEC-011 - File upload validation
├─ Scenario: intento cargar .exe disfrazado de .pdf
├─ Expected: MIME type validation falla
└─ Validation: ✅ [magic bytes verificados]
```

### 4.4 Compliance & Auditoría

```
Test: SEC-012 - Audit logging
├─ Scenario: usuario realiza análisis
├─ Expected: evento registrado en audit log
└─ Validation: ✅ [timestamp, user_id, action, resultado logged]

Test: SEC-013 - Data retention
├─ Scenario: sesión expirada >90 días
├─ Expected: datos archivados/eliminados
└─ Validation: ✅ [retention policy implementada]

Test: SEC-014 - GDPR compliance
├─ Scenario: usuario pide "derecho al olvido"
├─ Expected: datos borrados en 30 días
└─ Validation: ✅ [delete procedure documentada]
```

**Timeline Phase 4:** 1 día (Apr 19)  
**Criterio de Éxito:** 14/14 tests PASS + informe de vulnerabilidades = 0 críticas

---

## Fase 5: Testing de Experiencia de Usuario (Paralelo a Phases 1-4)

### 5.1 Usabilidad Ciudadano

```
Test: UX-C001 - Lenguaje accesible
├─ Evaluación: ¿Entiende ciudadano promedio sin asesor?
├─ Method: Leer guías + mensajes sistema
└─ Validation: ✅ [sin jerga técnica detectada]

Test: UX-C002 - Navegación clara
├─ Evaluación: ¿Puede ir de login a resultado sin confusión?
├─ Method: Flujo completo ciudadano
└─ Validation: ✅ [menús claros, botones evidentes]

Test: UX-C003 - Exportaciones útiles
├─ Evaluación: ¿PDF guía es realmente imprimible/usable?
├─ Method: Descargar + abrir en navegador + imprimir
└─ Validation: ✅ [formato limpio, sin errores impresión]

Test: UX-C004 - Mensajes de error claros
├─ Evaluación: ¿Entiende qué salió mal?
├─ Method: Provocar errores comunes
└─ Validation: ✅ [mensajes en español, solución propuesta]
```

### 5.2 Usabilidad Asesor

```
Test: UX-A001 - Dashboard intuitivo
├─ Evaluación: ¿Encuentra fácilmente sus clientes?
├─ Method: Interfaz review
└─ Validation: ✅ [información jerárquica clara]

Test: UX-A002 - Scoring explícito
├─ Evaluación: ¿Entiende por qué cada cambio tiene ese score?
├─ Method: Revisar ejemplos de cálculo
└─ Validation: ✅ [fórmula visible + desglose por factor]

Test: UX-A003 - Exportación profesional
├─ Evaluación: ¿Puede presentar documentos a cliente directamente?
├─ Method: Revisar calidad estética + contenido
└─ Validation: ✅ [formato profesional, sin errores tipografía]
```

**Timeline Phase 5:** Paralelo a 1-4 (evaluación simultánea)  
**Criterio de Éxito:** 7/7 tests PASS

---

## Validación de Ambiente Producción

### 5.1 Checklist Pre-Despliegue

```
SEGURIDAD
☐ SSL/TLS válido (certificado no expirado)
☐ CORS configurado correctamente (solo dominios permitidos)
☐ Rate limiting activado (10 req/min ciudadano, 50 asesor)
☐ WAF (Web Application Firewall) activo
☐ DDoS protection configurada

DATABASE
☐ Backups configurados (diarios, 90-días retención)
☐ Disaster recovery plan documentado
☐ Read replicas para alta disponibilidad
☐ Connection pooling optimizado

MONITOREO
☐ Health checks cada 1 minuto
☐ Alertas configuradas (CPU, memoria, latencia)
☐ Logs centralizados (ELK stack o similar)
☐ APM (Application Performance Monitoring) activo

DOCUMENTACIÓN
☐ Runbooks de incidentes escritos
☐ Procedimiento escalación definido
☐ Números de contacto soporte actualizados
☐ Guías de rollback preparadas

COMPLIANCE
☐ Encriptación de datos validada
☐ Audit logging verificado
☐ GDPR readiness confirmada
☐ Términos de servicio/privacidad actualizados
```

---

## Criterios de Aceptación Final

| Área | Métrica | Target | Status |
|------|---------|--------|--------|
| **Integración** | Test cases PASS | 16/16 | ⏳ |
| **Flujos E2E** | Flujos PASS | 6/6 | ⏳ |
| **Performance** | Métricas en rango | 6/6 | ⏳ |
| **Seguridad** | Tests críticos PASS | 14/14 | ⏳ |
| **UX** | Evaluaciones PASS | 7/7 | ⏳ |
| **Ambiente Prod** | Checklist items | 20/20 | ⏳ |
| **TOTAL** | Go/No-Go Decision | GREEN | ⏳ |

---

## Timeline Ejecución

```
Apr 14 (Día 1-2)
├─ Phase 1: Testing integración
│  ├─ AC: 5 tests
│  ├─ AS: 6 tests
│  └─ RT: 5 tests
│  └─ Target: 16/16 PASS

Apr 16 (Día 3-4)
├─ Phase 2: Testing E2E
│  └─ Target: 6/6 flujos PASS
└─ Phase 3: Performance
   └─ Target: 6/6 métricas OK

Apr 18 (Día 5)
├─ Phase 4: Seguridad
│  └─ Target: 14/14 PASS
└─ Ambient Prod checklist
   └─ Target: 20/20 items

Apr 19 (Día 6)
├─ Consolidación resultados
├─ Decisión Go/No-Go
└─ Si PASS: Aprobación para Beta
```

---

## Decisión Go/No-Go

### Criterio GREEN (Proceder a Beta)

✅ **16/16** testing integración PASS  
✅ **6/6** flujos E2E PASS  
✅ **6/6** métricas performance dentro rango  
✅ **14/14** tests seguridad PASS  
✅ **7/7** evaluaciones UX PASS  
✅ **20/20** items ambiente producción verificados  
✅ **0** bugs críticos identificados

**Resultado:** ✅ **LISTO PARA BETA** (Apr 20)

### Criterio RED (Diferir Beta)

❌ Algún test crítico FAIL  
❌ Bug crítico detectado (security, data loss, etc.)  
❌ Métrica performance fuera de tolerancia  
❌ Ambiente producción incompleto

**Resultado:** ❌ **DIFERIR BETA** + Plan correcciones

---

## Contactos y Escalación

| Rol | Persona | Contacto | Responsabilidad |
|-----|---------|----------|-----------------|
| **QA Lead** | TBD | TBD | Ejecutar plan QA |
| **Dev Lead** | TBD | TBD | Fijar bugs críticos |
| **Sec Lead** | TBD | TBD | Validar seguridad |
| **Product Owner** | TBD | TBD | Decisión Go/No-Go |

---

*QA Integral Fase 3 - Plan Completo*  
*Actualizado: 13 de Abril, 2026*  
*Status: ✅ LISTO PARA EJECUTAR*
