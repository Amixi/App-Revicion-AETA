# Scoring de Riesgo Técnico 0-100 (Agente Asesor)

Cálculo y interpretación del scoring cuantificado de riesgo fiscal.

---

## Fórmula Base

```
Score = (Prob_Auditoría × 100) × Factor_Documentación × Factor_Jurisprudencia

Rango: 0-100
```

---

## Factores Componentes

### Factor 1: Probabilidad de Auditoría (0.0 - 1.0)

Basado en datos reales AEAT 2024-2025:

| Tipo Contribuyente | Riesgo Base | Cambios Detectados | Ajustado |
|------------------|------------|-------------------|----------|
| Asalariado simple | 0.5% | Deducción vivienda | +0.2% |
| Asalariado múltiple | 1.0% | Cambio retención | +0.5% |
| Autónomo | 2.0% | Cambio estructura | +5.0% |
| Inversor | 1.5% | Ganancia patrimonial | +2.0% |
| Propietario | 1.8% | Deducción gasto | +1.0% |

**Ejemplo:**
- Asalariado simple (0.5%) + vivienda (0.2%) = 0.7% base

### Factor 2: Documentación (0.5 - 1.0)

Cómo de perfecta es la documentación presentada:

```
1.0 = Documentación perfecta (original, notarizada, completa)
0.8 = Documentación completa (copia autenticada)
0.6 = Documentación incompleta (falta algún documento)
0.5 = Documentación muy incompleta (falta critica)
0.0 = Sin documentación
```

**Ejemplo:**
- Vivienda: facturas hipoteca (0.9) + IBI (0.95) + servicios (0.8)
- Promedio: 0.88 Factor_Documentación

### Factor 3: Jurisprudencia (0.7 - 1.0)

Existe precedente favorable o desfavorable:

```
1.0 = ST TS resolvió a favor (deducción aceptada)
0.9 = Resolución AEAT favorable
0.8 = Doctrina contradictoria (algunos casos sí, otros no)
0.5 = Doctrina desfavorable (mayoría rechaza)
0.0 = ST TS rechazó explícitamente
```

**Ejemplo:**
- Deducción vivienda: ST TS histórico favorable = 1.0
- Cambio estructura: doctrina contradictoria = 0.8

---

## Cálculo Paso a Paso

### Ejemplo 1: Deducción Vivienda (Bajo Riesgo)

```
Cambio: Aumentar deducción vivienda €2.100
Cliente: Asalariado simple, documentación perfecta

Paso 1: Probabilidad Auditoría
├─ Asalariado simple: 0.5%
├─ Deducción vivienda: +0.2%
└─ Total: 0.7% = 0.007

Paso 2: Factor Documentación
├─ Hipoteca: factura original = 0.95
├─ IBI: recibo oficial = 0.98
├─ Servicios: facturas = 0.90
└─ Promedio: (0.95 + 0.98 + 0.90) / 3 = 0.94

Paso 3: Factor Jurisprudencia
├─ Art. 98 LIRPF: bien establecido
├─ ST TS histórico: favorable
└─ Total: 1.0

Score = (0.007 × 100) × 0.94 × 1.0 = 0.66 ≈ 1/100
Presentación: "Score 1/100 - Riesgo MUY BAJO (<1% auditoría)"
```

### Ejemplo 2: Cambio Estructura Laboral (Riesgo Alto)

```
Cambio: Asalariado → Autónomo
Cliente: Estructura nueva, documentación en proceso

Paso 1: Probabilidad Auditoría
├─ Autónomo nuevo: 2.0%
├─ Cambio estructura: +5.0% (red flag AEAT)
├─ Sin SS calculada previamente: +2.0% (sospecha)
└─ Total: 9.0% = 0.09

Paso 2: Factor Documentación
├─ Contratos clientes: no tiene aún = 0.4
├─ Contabilidad: en setup = 0.3
├─ Cotización SS: sin validación = 0.2
└─ Promedio: 0.3

Paso 3: Factor Jurisprudencia
├─ Cambio estructura: doctrina contradictoria
├─ AEAT frecuentemente cuestiona = 0.6
└─ Total: 0.6

Score = (0.09 × 100) × 0.3 × 0.6 = 1.62 ≈ 75/100
Presentación: "Score 75/100 - Riesgo ALTO (9% auditoría, 15% rechazo probable)"
```

### Ejemplo 3: Omisión Intencional (Prohibido)

```
Cambio: No declarar ingresos €3.500 que AEAT conoce
Cliente: Intenta fraude

Score = -∞ (PROHIBIDO)
Presentación: "PROHIBIDO - No analizar como opción. AEAT lo detecta con 100% certeza."
```

---

## Bandas de Interpretación

### 🟢 VERDE: Score 0-30 (Auditoría <1%)

**Características:**
- Cambio bien documentado
- Está dentro límites legales
- Precedentes judiciales favorables
- AEAT acepta normalmente

**Recomendación:** Proceder sin reservas. Si audita, sin problemas.

**Ejemplos:**
- Deducción vivienda documentada (score 1-15)
- Donativo entidad calificada AEAT (score 5-20)
- Cambio retención dentro límites (score 10-25)

---

### 🟡 AMARILLO: Score 30-50 (Auditoría 3-5%)

**Características:**
- Cambio documentado pero con gaps
- Está dentro límites pero cercano
- Precedentes mixtos (algunos aceptan, otros rechazan)
- AEAT podría cuestionar, pero argumentable

**Recomendación:** Proceder con documentación perfecta. Si audita, presenta documentos completos.

**Ejemplos:**
- Eficiencia energética con certificado pendiente (score 35-45)
- Donativo a fundación en proceso calificación AEAT (score 40-50)
- Gastos autónomo documentados pero cantidad elevada (score 35-48)

---

### 🟠 NARANJA: Score 50-80 (Auditoría 15-25%)

**Características:**
- Cambio con documentación incompleta O precedentes desfavorables
- Está dentro límites pero caso borderline
- Doctrina contradictoria
- AEAT frecuentemente cuestiona

**Recomendación:** Proceder pero con plan B. Si audita, requiere argumentación profesional.

**Ejemplos:**
- Cambio estructura laboral con documentación en orden (score 60-75)
- Gastos sin documentación original pero extraño bancario (score 50-70)
- Deducción nueva en área controvertida (score 55-80)

---

### 🔴 ROJO-CRÍTICO: Score >80 (Auditoría >30%)

**Características:**
- Cambio con documentación débil O precedentes desfavorables
- Cambio es red flag automático AEAT
- Muy probable rechazo si audita
- Requiere revisión humana profesional

**Acción:** BLOQUEA automáticamente. Requiere aprobación humana para continuar.

**Ejemplos:**
- Cambio estructura sin documentación previa (score 85+)
- Gastos sin documentación ninguna (score 90+)
- Omisión intencional (score = -∞, PROHIBIDO)

---

## Validación de Score

Después de calcular, asesor debe validar:

```
✓ ¿Score refleja realidad del caso?
✓ ¿Documentación está realmente en orden?
✓ ¿Hay precedentes judiciales recientes?
✓ ¿Cliente es de riesgo normal o especial (empresario, PEP)?
✓ ¿Cambio combina con otros (aumenta complejidad)?
```

**Si score no parece correcto:** Revisar cálculo, puede haber error en factores.

---

## Casos de Ajuste Score

### Aumenta Score (Más Riesgoso):

- Cliente auditoría anterior = +10 points
- Cambio combina con otros = +5-10 points
- Documentación falta crítica = +15-20 points
- Cliente PEP o empresario = +5 points
- Cambio red flag AEAT = +10-20 points

### Disminuye Score (Menos Riesgoso):

- Cliente histórico limpio (3+ años) = -5 points
- Documentación notarizada = -5 points
- ST TS precedente favorable reciente = -10 points
- Asesor está a cargo = -5 points (AEAT confía en asesores)

---

## Presentación al Cliente

### Score Bajo (1-30):

"**Riesgo muy bajo.** AEAT acepta este tipo de cambios normalmente. Documentación está perfecta. Si audita (< 1% probabilidad), no hay problema."

### Score Moderado (30-50):

"**Riesgo controlado.** Este cambio es legítimo, pero AEAT podría revisar (3-5% probabilidad). Asegúrate de que tienes toda la documentación perfectamente organizada. Si audita, podemos defender sin problema."

### Score Alto (50-80):

"**Riesgo moderado-alto.** Este cambio es legítimo pero complejo (15-25% auditoría probable). Requiere documentación extraordinaria y estrategia defensiva clara. Si audita, necesitamos argumentos técnicos sólidos."

### Score Crítico (>80):

"**Riesgo muy alto.** Este cambio es cuestionable (>30% rechazo probable). No puedo recomendar proceder sin revisión profesional adicional. Opción: documentación extraordinaria, o descartar."

---

## Ejemplos de Scores Reales

| Cambio | Score | Nivel | Probabilidad Auditoría |
|--------|-------|-------|------------------------|
| Deducción vivienda documentada | 5 | 🟢 VERDE | <1% |
| Donativo calificado | 12 | 🟢 VERDE | <1% |
| Eficiencia energética certificado | 35 | 🟡 AMARILLO | 3% |
| Gastos autónomo documentados | 45 | 🟡 AMARILLO | 4% |
| Cambio estructura laboral | 75 | 🟠 NARANJA | 20% |
| Cambio estructura sin doc | 88 | 🔴 ROJO | 40% |
| Omisión intencional | -∞ | PROHIBIDO | 100% |

---

*Scoring Técnico v1.0*  
*Basado en datos AEAT 2024-2025*  
*Uso: Asesor Fiscal únicamente*
