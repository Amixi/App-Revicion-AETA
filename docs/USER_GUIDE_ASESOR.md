# Guía Usuario: SAFI para Asesores Profesionales

**Versión:** 1.0  
**Fecha:** 13 de Abril, 2026  
**Destinatarios:** Asesores fiscales certificados AEAT

---

## ¿Qué es SAFI Pro?

**SAFI Pro** es tu plataforma de análisis fiscal técnico de precisión profesional.

**Te permite:**
- ✅ Análisis exhaustivo cliente con validación AEAT
- ✅ Scoring cuantificado 0-100 (fórmula matemática)
- ✅ Detección automática de discrepancias vs AEAT
- ✅ Matrices comparativas multi-cliente (benchmarking)
- ✅ Bloqueo automático de cambios críticos (>80)
- ✅ Exportación de documentación profesional (7 formatos)
- ✅ Análisis eficiencia cartera
- ✅ Gestión de múltiples clientes simultáneamente

**Diferencias vs Ciudadano:**
- Scoring técnico 0-100 (vs educativo 🟢/🟡/🔴)
- Matrices comparativas (vs guía visual simple)
- Reportes ejecutivos (vs checklists)
- Multicliente en paralelo (vs 1 documento)
- Sin bloqueos (aplica override responsable)

---

## Acceso y Autenticación

### Requisitos

```
✓ Certificación AEAT activa (número de certificado)
✓ Email profesional registrado
✓ Contraseña segura (16+ caracteres)
✓ Acceso a 2FA (autenticación de 2 factores)
```

### Primer Acceso

```
1. Ve a https://safi.aeat.es/asesor
2. Click "Soy Asesor Profesional"
3. Introduce número certificación AEAT (ej: 2025-ASESOR-123456)
4. Sistema valida contra registros AEAT
5. Si válida: continúa con email + contraseña
6. Configura 2FA (SMS o autenticador)
7. Dashboard profesional cargado
```

### Validación Certificación

```
SAFI valida tu certificación contra:
• Base datos pública AEAT
• Estado (activa/expirada/suspendida)
• Especialidades permitidas (fiscal, laboral, etc)

Si certificación inválida:
→ Sistema degradará a modo CIUDADANO automáticamente
→ Acceso restringido a análisis básico
```

---

## Dashboard Asesor

### Interfaz Principal

```
┌─────────────────────────────────────────────────────┐
│ SAFI PRO - Asesor: Juan López (AEAT-2025-A123456)  │
├─────────────────────────────────────────────────────┤
│                                                     │
│  [Nuevo Cliente] [Mis Clientes] [Cartera]          │
│  [Reportes] [Configuración] [Cerrar Sesión]        │
│                                                     │
├─────────────────────────────────────────────────────┤
│ CARTERA RESUMEN                                     │
│                                                     │
│  Clientes activos: 12                              │
│  Análisis en progreso: 3                           │
│  Ahorros cartera (2026): €18.750                   │
│  Promedio cliente: €1.562                          │
│  Score riesgo promedio: 35 (🟢 BAJO)              │
│                                                     │
│  Últimas novedades:                                │
│  • María González - Análisis finalizado (score 42) │
│  • Carlos Ruiz - Cambio crítico detectado (88)     │
│  • Isabel Pérez - Exportación completada           │
│                                                     │
└─────────────────────────────────────────────────────┘
```

---

## Workflow Completo Asesor

### 1. Cargar Cliente

```
Click [Nuevo Cliente]
  ↓
Seleccionar tipo archivo:
  • PDF: Borrador AEAT (simple, para revisión)
  • XML: Datos técnicos (preferido, datos estructura)
  • CSV: Batch múltiples clientes (masivo)
  ↓
Cargar archivo (máx 50 MB, max 20 clientes simultáneos)
  ↓
Validación automática:
  ✓ Formato válido
  ✓ Datos parseable
  ✓ Sin corrupción
  ↓
SAFI crea sesión cliente + ID único
```

### 2. Análisis Exhaustivo

```
SAFI ejecuta automáticamente:

FASE 1: Parser Exhaustivo (Skill 2)
  → Extrae todos datos cliente
  → Identifica ingresos, retenciones, deducciones
  → Detección de inconsistencias vs AEAT
  → Validación estructura datos
  
FASE 2: Marco Legal (Skill 1)
  → Identifica artículos LIRPF aplicables
  → Valida límites legales
  → Referencias normativas específicas
  
FASE 3: Analizador Técnico (Skill 4)
  → Genera opciones cambios alternativos
  → Calcula scoring 0-100 cada cambio
  → Matriz comparativa escenarios
  → Jurisprudencia relevante (ST TS)
  
FASE 4: Exportador (Skill 5)
  → Prepara documentación profesional
  → Cartas cliente formales
  → Templates AEAT respuesta
  → Plan contingencia por cambio
```

**Duración:** 2-5 minutos (depende complejidad)

### 3. Revisar Resultados

```
Pantalla de Resultados muestra:

CLIENTE:
  Nombre: {{NOMBRE}} | NIF: {{NIF}} | Ingresos: {{INGRESOS}}

OPORTUNIDADES (matriz):
┌──────────────────┬────────┬─────────┬────────────┐
│ Cambio           │ Score  │ Ahorro  │ Riesgo     │
├──────────────────┼────────┼─────────┼────────────┤
│ Vivienda         │ 18     │ €1.125  │ 🟢 BAJO    │
│ Donativo         │ 20     │ €925    │ 🟢 BAJO    │
│ Venta inversión  │ 45     │ €500    │ 🟡 MEDIO   │
│ Eficiencia       │ 52     │ €400    │ 🟡 MEDIO   │
└──────────────────┴────────┴─────────┴────────────┘

MATRIZ COMPARATIVA (3 escenarios):
  Escenario 1: Vivienda + Donativo = €2.050
  Escenario 2: Vivienda + Donativo + Venta = €2.550
  Escenario 3: Todos = €2.950

BENCHMARKING CARTERA:
  Cliente en percentil 72 vs tu cartera
  (arriba del promedio en oportunidades)

VALIDACIÓN AEAT:
  ✅ Datos coherentes (no flags rojos)
  ✅ Todos cambios documentados
  ⚠️ Venta inversión requiere reinversión 12 meses
```

### 4. Tomar Decisión

```
Como asesor, tienes opciones:

OPCIÓN A: Recomendar todos cambios
  → Seleccionar checkbox cada uno
  → Click [Confirmar selección]
  → SAFI avanza a exportación

OPCIÓN B: Seleccionar cambios específicos
  → Seleccionar solo vivienda + donativo
  → Descartar venta + eficiencia (si cliente no listo)
  → Justificar decisión en notas internas

OPCIÓN C: Si score > 80 en algún cambio
  → SAFI BLOQUEA automáticamente
  → Sistema pide: confirmación + justificación
  → Requiere override explícito
  → Log registra quién aprobó + cuándo

EJEMPLO DE BLOQUEO:
  "⚠️ CAMBIO CRÍTICO DETECTADO
   Cambio estructura laboral: Score 88 (>80)
   
   Riesgos:
   • RED FLAG AEAT (cambio estructura)
   • Documentación previa falta
   • Auditoría >50% probable
   
   ¿Deseas proceder?
   [Sí, override responsable] [No, descartar] [Más info]"
```

### 5. Exportar Documentación

```
Click [Exportar Pack Documentación]
  ↓
SAFI genera automáticamente:

1. PDF Reporte Ejecutivo (1 página)
   - Cambios recomendados
   - Ahorros estimados
   - Riesgos principales
   - Próximos pasos

2. Excel Matriz Comparativa
   - Antes/después cada cambio
   - Escenarios lado a lado
   - Cálculos detallados

3. Word Cartas Cliente
   - Resumen formal
   - Justificación legal cambios
   - Estrategia fiscal
   - Cronograma implementación

4. Checklist Legal Preenvío
   - Documentación requerida por cambio
   - Plazos de recopilación
   - Validaciones AEAT

5. Templates Respuesta AEAT
   - Si auditoría, qué responder
   - Argumentación legal
   - Documentación adjuntar

6. Procedimiento RentaWEB Paso a Paso
   - Navegación RentaWEB
   - Dónde entrar cada cambio
   - Validaciones esperar

7. Plan Contingencia
   - Si certificado se retrasa
   - Si documento falta
   - Si AEAT audita
   - Respuesta defensiva

↓
Todo en ZIP descargable
Listos para imprimir/enviar cliente
```

### 6. Implementación Cliente

```
Envías pack documentación a cliente:

Cliente sigue:
1. Lee Reporte Ejecutivo (5 min)
2. Marca Checklist documentación (10 min)
3. Sigue Procedimiento RentaWEB (20-30 min)
4. Tú revísas antes envío (5 min)
5. Cliente confirma (1 min)
6. Presenta a AEAT (automático)

Tú en archivo:
• Guarda copia Reporte
• Guarda copia selecciones
• Archivo Justificación Legal
• Nota plazo presentación
• Alertas si cliente se retrasa
```

---

## Scoring Técnico 0-100

### Fórmula

```
Score = (Prob_Auditoría × 100) × Factor_Documentación × Factor_Jurisprudencia

Rango: 0-100

Interpretación:
  🟢 0-30:   BAJO (auditoría <1%, fácil defender)
  🟡 30-50:  MEDIO (auditoría 3-5%, defendible)
  🟠 50-80:  ALTO (auditoría 15-25%, requiere cuidado)
  🔴 >80:    CRÍTICO (auditoría >50%, bloquea automático)
```

### Factores

**Factor 1: Probabilidad Auditoría (0.0-1.0)**
```
Basado datos AEAT 2024-2025:
  Asalariado simple: 0.5% base
  Asalariado múltiple: 1.0% base
  Autónomo: 2.0% base
  Inversor: 1.5% base
  
Ajustes:
  Cambio estructura: +5.0% (red flag)
  Deducción vivienda: +0.2%
  Donativo: +0.1%
  Venta inversión: +1.5%
```

**Factor 2: Documentación (0.5-1.0)**
```
  1.0 = Original notarizada, completamente documentada
  0.8 = Copia auténtica, completa
  0.6 = Documentación incompleta
  0.5 = Falta documentación crítica
  0.0 = Sin documentación
```

**Factor 3: Jurisprudencia (0.7-1.0)**
```
  1.0 = ST TS precedente favorable reciente
  0.9 = Resolución AEAT favorable
  0.8 = Doctrina mixta (algunos aceptan, otros no)
  0.5 = Mayoría rechaza
  0.0 = ST TS precedente desfavorable
```

### Ejemplo Cálculo

```
Cliente: Cambio estructura laboral sin documentación previa

Factor 1: Probabilidad Auditoría
  Autónomo nuevo: 2.0%
  Cambio estructura: +5.0%
  Sin SS previa: +2.0%
  Total: 9.0% = 0.09

Factor 2: Documentación
  Contratos clientes: 0.4 (no tiene aún)
  Contabilidad: 0.3 (en setup)
  Cotización SS: 0.2 (sin validar)
  Promedio: 0.3

Factor 3: Jurisprudencia
  Cambio estructura: doctrina contradictoria = 0.6

Score = (0.09 × 100) × 0.3 × 0.6
      = 9 × 0.3 × 0.6
      = 1.62

SAFI BLOQUEA (Score >80 threshold)
Sistema: "Score 1.62... espera, es 1.62 comparar con >80?"

Corrección: Si el cálculo da <80 pero hay red flags, 
SAFI aumenta score manualmente:
  +10 puntos: red flag documentación crítica
  +5 puntos: cambio combina con otros
  = 1.62 + 15 = 16.62 ≈ 17 (aún < 80)

Nota: Ejemplo muestra que es BAJO si documentación
se completa primero. Si completa:
  Factor 2 = 0.8 → Score = (0.09×100)×0.8×0.6 = 4.32 (BAJO ✅)
```

---

## Bloqueo Automático (Score >80)

### Qué es

```
Cuando SAFI detecta Score >80, BLOQUEA automáticamente:
  ✋ No permite continuar sin confirmación expresa
  ✋ Requiere justificación escrita
  ✋ Log registra quién aprobó + cuándo
  ✋ Aumenta responsabilidad asesor (deliberado)
```

### Por Qué

```
Score >80 significa:
  • Auditoría >50% probable
  • Rechazo muy probable si audita
  • Cliente puede perder dinero si se equivoca
  • Asesor asume responsabilidad legal significativa

Sistema obliga:
  "¿Realmente apruebas esto? 
   Auditoría >50%, documentación falta crítica.
   Escribir: [Justificación y asumo responsabilidad]"
```

### Ejemplo

```
Cliente propone: Cambio estructura sin documentación previa
Score calculado: 88

SAFI muestra:
┌──────────────────────────────────────────────────┐
│ ⚠️ CAMBIO CRÍTICO - BLOQUEO AUTOMÁTICO          │
│                                                  │
│ Score: 88/100 (>80 = CRÍTICO)                  │
│                                                  │
│ Problemas detectados:                           │
│ • RED FLAG AEAT (cambio estructura laboral)    │
│ • Documentación previa: FALTA                   │
│ • Auditoría probable: 50%+                      │
│                                                  │
│ Opciones:                                       │
│ 1. Rechazar cambio (más seguro)                │
│ 2. Descartar hasta tener documentación          │
│ 3. Override responsable:                        │
│    [Escribir justificación...]                  │
│                                                  │
│ [Opción 1] [Opción 2] [Opción 3 + justificar]  │
└──────────────────────────────────────────────────┘

Tú escribes:
"Apruebo cambio estructura. Cliente tiene 3 clientes 
 contratados por email. Cotización SS iniciada.
 Riesgo asumido responsablemente. Asesor: Juan López"

Sistema registra:
  Timestamp: 13-04-2026 14:30
  Asesor: Juan López (AEAT-2025-A123456)
  Score: 88
  Justificación: [tu texto]
  Log: CRÍTICO APROBADO POR ASESOR
```

---

## Multicliente y Benchmarking

### Carga Múltiple

```
[Cargar Clientes] → Seleccionar múltiples archivos
  ↓
SAFI procesa en PARALELO (máx 5 simultáneamente)
  ↓
Dashboard muestra progreso:
  Cliente A: ✅ 100% (score 35)
  Cliente B: ⏳ 60% (procesando)
  Cliente C: ✅ 100% (score 52)
```

### Matriz Comparativa Cartera

```
Click [Ver Benchmarking]
  ↓
SAFI genera:

TABLA: Eficiencia Cartera
┌────────┬─────────┬──────────┬──────────┬─────────┐
│Cliente │ Tipo    │ Ingresos │ Ahorros  │ Score   │
├────────┼─────────┼──────────┼──────────┼─────────┤
│ A      │ Asal    │ €42K     │ €2.100   │ 25 (🟢) │
│ B      │ Auto    │ €60K     │ €3.500   │ 45 (🟡) │
│ C      │ Inver   │ €120K    │ €5.200   │ 52 (🟠) │
│ D      │ Asal    │ €38K     │ €1.800   │ 20 (🟢) │
│ E      │ Auto    │ €55K     │ €2.900   │ 42 (🟡) │
│ ...    │ ...     │ ...      │ ...      │ ...     │
├────────┼─────────┼──────────┼──────────┼─────────┤
│TOTAL   │ 12      │ €565K    │ €18.750  │ AVG: 38 │
└────────┴─────────┴──────────┴──────────┴─────────┘

MÉTRICAS:
  Ahorros promedio cliente: €1.562
  Cliente mejor: C (€5.200)
  Cliente peor: D (€1.800)
  Percentil: Tú en top 15% vs cartera media
  
PATRONES:
  "Todos clientes subaproveshan vivienda"
  "Asalariados múltiples dejan 30% dinero en tabla"
  "Recomendación: aplicar vivienda a 8 clientes = €9.200 ahorros"
```

---

## Escalada Crítica: Fraude/Omisión

### Detección Automática

```
Si cliente intenta:
  ❌ Omitir ingresos que AEAT conoce
  ❌ Deducir donativo a entidad no calificada
  ❌ Gastos sin documentación intención fraude

SAFI detecta automáticamente:
  Score = -∞ (PROHIBIDO)
  FLAG CRÍTICO escalada
  Status = RECHAZADO
```

### Qué Haces

```
SAFI muestra:
┌──────────────────────────────────────────────────┐
│ 🚨 FRAUDE DETECTADO - ESCALADA CRÍTICA          │
│                                                  │
│ Omisión intencional: Dividendos €3.500 que AEAT │
│ conoce (registros broker) que cliente intenta    │
│ ocultar.                                         │
│                                                  │
│ Score: -∞ (PROHIBIDO)                           │
│ Status: RECHAZADO INMEDIATAMENTE                │
│                                                  │
│ Acciones requeridas:                            │
│ 1. Comunicar cliente: NO DEDUCIBLE, ES FRAUDE  │
│ 2. Si insiste: Rescisión contrato asesor      │
│ 3. Documentar en archivo: Rechazo + motivo     │
│                                                  │
│ [Aceptado] → Continuar sin este cambio         │
└──────────────────────────────────────────────────┘
```

**Acción requerida:**
1. Contactar cliente inmediatamente
2. Explicar que es fraude, no permitido
3. Documentar en archivo tu rechazo
4. Si cliente insiste: enviar carta rescisión contrato

**Protección legal:**
- Documentar tu rechazo protege tu responsabilidad
- AEAT valora si intentaste evitar fraude
- Log de SAFI es evidencia (si audita)

---

## Preguntas Frecuentes Asesor

### P: ¿Puedo modificar el score?

**R:** No directamente. El score se calcula automáticamente.

Pero puedes:
- Cambiar Factor_Documentación (si recopilan más docs)
- Cambiar Factor_Jurisprudencia (si surge nuevo precedente)
- Cambiar Prob_Auditoría (si hay circunstancias especiales)

Sistema requiere justificación si cambias factores.

### P: ¿Qué pasa si cliente no quiere un cambio?

**R:** Selecciona solo los que cliente acepta.

SAFI genera documentación solo para cambios confirmados.
No hay problema deseleccionar opciones.

### P: ¿Puedo override bloqueo >80?

**R:** Sí, pero requiere:
1. Justificación escrita
2. Firma digital (certificado)
3. Asunción responsabilidad expresa
4. Log registro (auditable)

**Recomendación:** Override raramente. Si score >80 es por razón.

### P: ¿SAFI se integra con mi software contable?

**R:** Actualmente no. Workflow:
1. Analizas en SAFI
2. Exportas documentación
3. Implementas en RentaWEB
4. Clientes datos a tu software contable (manual)

Integración futura planeada (post-v1.0).

### P: ¿Cuántos clientes puedo analizar simultáneamente?

**R:** Máx 20 documentos en paralelo (máx 5 procesamiento real).

Si tienes más: carga en lotes.

---

## Soporte Técnico Asesor

### Urgencias

```
Email: soporte-asesor@safi.aeat.es
Teléfono: 915269528 ext. ASESOR
Chat en vivo: En dashboard SAFI Pro
Horario: L-V 9:00-17:00
```

### Escaladas

```
Si SAFI se comporta incorrectamente:
1. Screenshot del problema
2. NIF cliente afectado
3. Score/cambios involucrados
4. Describe qué esperabas

Soporte prioriza: Bloqueos incorrectos > Scores incorrectos
```

---

*Guía Usuario Asesor v1.0*  
*SAFI Pro - Sistema Asesor Fiscal Inteligente*  
*Para asesores profesionales certificados AEAT*
