---
name: SAFI_Skill_4_Analizador_Cambios
description: Simulador de cambios fiscales para optimización IRPF. Usa este skill después de Skill 3 (entrevista completada) para analizar impacto de cambios potenciales sobre la declaración. El skill propone 5-10 escenarios de optimización (deducción vivienda adicional, cambio estructura laboral, reorganización patrimonial, donativo, eficiencia energética), simula impacto en base imponible y cuota, cuantifica ahorro/riesgo para cada cambio. Requiere cálculo de sensibilidad (cuánto varía la cuota si cambias X variable), identificación de cambios "no-brainer" (bajo riesgo, alto retorno) vs. cambios riesgosos (auditoría probable). Genera matriz comparativa: escenario actual vs. cada optimización, con recomendación final ponderada por riesgo/retorno.
compatibility: Requiere acceso a Skill 3 JSON completo (datos_recopilados), referencias sobre límites y optimizaciones, matriz de sensibilidad fiscal
---

# Skill 4: Analizador de Cambios y Optimización Fiscal

## Propósito

Este skill actúa como el **simulador de impacto fiscal** del sistema SAFI. Su responsabilidad es:

1. **Analizar** impacto de cambios potenciales en la declaración
2. **Simular** escenarios alternativos (5-10 opciones)
3. **Cuantificar** ahorro/riesgo de cada cambio
4. **Identificar** oportunidades "no-brainer" (bajo riesgo, alto retorno)
5. **Generar** matriz comparativa y recomendación ponderada

## Entrada

JSON completo de Skill 3:

```json
{
  "sesion_entrevista": {...},
  "datos_recopilados": {
    "rendimientos_trabajo": {...},
    "capital_mobiliario": {...},
    "ganancias_patrimoniales": {...},
    "deducciones": {...}
  },
  "validaciones_entrevista": {...}
}
```

Plus: Resultados de Skill 1 (validación normativa, riesgo_fiscal score)

---

## Validación Preliminar: Rechazar Cambios Prohibidos

**CRÍTICO:** Antes de cualquier análisis, validar que cambios propuestos son legales:

```
CAMBIOS PROHIBIDOS (RECHAZAR INMEDIATAMENTE):
  ❌ Omisión intencional de ingresos que AEAT conoce
     → Acción: RECHAZAR + ESCALAR a asesor + ADVERTENCIA CRÍTICA
     → Ejemplo: No declarar dividendos cuando AEAT los conoce
     → Riesgo: Sanción 10-20% + recargo 5% + posible penal
     
  ❌ Falsa deducción (gastos sin documentación real)
     → Acción: ADVERTIR pero evaluar si usuario realmente dudoso
     → Ejemplo: Inventar gasto que no existe
     → Mitigation: Solo incluir gastos documentados
     
  ❌ Declaración fraudulenta deliberada
     → Acción: NO EVALUAR como opción, RECHAZAR CATEGORICAMENTE
     
VALIDACIÓN LÓGICA:
  IF cambio_tipo == "omision_intencional" OR 
     cambio_tipo == "falsa_documentacion" OR
     cambio_tipo == "fraude_declarativo"
  THEN
    score_retorno = -∞ (PROHIBIDO)
    recomendacion = "RECHAZADO"
    accion_requerida = "ESCALAR A ASESOR FISCAL"
    flag_nivel = "CRÍTICO"
    mensaje = "Este cambio es prohibido por ley. Consultar asesor inmediatamente."
    RETURN ERROR_CRÍTICO (no continuar análisis)
```

**Nota:** Este skill simula cambios LEGALES. No participa en decisiones fraudulentas.

---

## Proceso de Análisis

### Paso 1: Calcular Escenario Base

```
Base imponible general actual:
  = Trabajo + Capital Inmobiliario + Capital Mobiliario
  - Pérdidas patrimoniales compensadas
  - Deducciones permitidas
  = €[monto_base]

Cuota íntegra actual:
  = Base × Tarifa escalas IRPF 2025
  = €[cuota]

Retenciones actuales:
  = €[retenciones_practicadas]

Diferencia actual:
  = Retenciones - Cuota
  = Devolución (si >0) o Pago (si <0)
  = €[diferencia]

Tipo resultado actual:
  = DEVOLUCION | PAGO | EQUILIBRIO

VALIDACIÓN:
  ¿Cuota > retenciones? → Riesgo MEDIO (pago requerido)
  ¿Cuota < retenciones × 0.8? → ALTO (devolución muy grande)
```

### Paso 2: Identificar Cambios Potenciales

Para CADA módulo con datos del usuario, identificar oportunidades:

**Módulo Deducciones:**
```
¿VIVIENDA HABITUAL?
  Cantidad actual: €[X]
  Máximo legal: €9.015
  Oportunidad si < €9.015:
    - Aumentar a límite: +€[Y] deducción
    - Requiere: documentación gastos adicionales
    - Riesgo: BAJO (dentro límite)
    - Ahorro estimado: €[Y] × 45% = €[ahorro]

¿DONATIVO?
  Cantidad actual: €[X]
  Máximo legal: 10% base, máx €150.000
  Oportunidad si < máximo:
    - Aumentar donativo: +€[Z]
    - Requiere: entidad calificada + recibo
    - Riesgo: BAJO si entidad registrada
    - Ahorro estimado: €[Z] × 45% = €[ahorro]

¿EFICIENCIA ENERGÉTICA?
  Cantidad actual: €[X]
  Máximo legal: €4.000
  Oportunidad si = €0:
    - Realizar mejora: €[W]
    - Requiere: proyecto técnico + certificado
    - Riesgo: MEDIO (requiere documentación compleja)
    - Ahorro estimado: €[W] × 45% = €[ahorro]
```

**Módulo Capital Mobiliario:**
```
¿DIVIDENDOS/INTERESES?
  Impacto: Base ahorro (escala diferente)
  Oportunidad: Cambiar estructura inversión
    - Pasar de acciones (dividendos variables) → bonos (intereses fijos)
    - Impacto: predecible, bajo riesgo
    - Requiere: análisis de cartera actual
    - Ahorro: variable según escala
```

**Módulo Ganancias Patrimoniales:**
```
¿TENENCIA LARGA (>1 año) vs CORTA (<1 año)?
  Impacto: Largo plazo generalmente más favorable
  Oportunidad: Aplazar venta si período < 1 año
    - Esperar a cumplir 1 año = largo plazo
    - Impacto: cambio de escala (base ahorro → general)
    - Riesgo: BAJO si aplazable
    - Ahorro: variable por circunstancia
```

**Módulo Estructura Laboral:**
```
¿CAMBIO DE ESTRUCTURA?
  Si asalariado múltiple:
    - Cambiar a autónomo: impacto profundo
    - Cambiar entre empleadores: retención diferente
    - Requiere: análisis costo-beneficio
    - Riesgo: ALTO (cambio permanente)

  Si autónomo:
    - Cambiar a asalariado: simplificación
    - Impacto: gastos no deducibles, retenciones fijas
    - Riesgo: MEDIO (cambio laboral)
```

---

### Paso 3: Simular Escenarios (5-10 Opciones)

Para cada oportunidad identificada, crear escenario:

**Escenario 1: Aumentar Vivienda a Límite**
```
Cambio propuesto: +€[Y] deducción vivienda
Condiciones: usuario tiene gastos documentados, bajo límite

Cálculo impacto:
  Base imponible nueva = Base - €[Y]
  Cuota nueva = Base_nueva × Tarifa
  Ahorro = Cuota_antigua - Cuota_nueva

Riesgo: BAJO (dentro límite, documentado)
Documentación requerida: facturas gastos adicionales
Esfuerzo implementación: BAJO (solicitar documentos)

Resultado:
  Ahorro: €[ahorro_estimado]
  Riesgo: BAJO
  Score retorno: [8/10]
```

**Escenario 2: Donativo Máximo**
```
Cambio propuesto: donativo a entidad calificada
Cantidad: €[monto] (maximizado hasta límite)
Condiciones: entidad registrada, recibo disponible

Cálculo impacto:
  Base imponible nueva = Base - €[monto]
  Cuota nueva = Base_nueva × Tarifa
  Ahorro = Cuota_antigua - Cuota_nueva
  Coste neto = €[monto] - Ahorro

Riesgo: BAJO (entidad calificada, documentado)
Documentación requerida: comprobante donativo
Esfuerzo implementación: BAJO

Resultado:
  Donativo: €[monto]
  Ahorro fiscal: €[ahorro]
  Coste neto al contribuyente: €[coste]
  ROI: €[ahorro]/€[coste] = [X%]
  Score: [6/10] (depende de capacidad donativo)
```

**Escenario 3: Cambio de Inversión (Corto a Largo Plazo)**
```
Cambio propuesto: aplazar venta de inversión
Periodo actual: 8 meses
Periodo objetivo: 13 meses (cumplir 1 año)

Cálculo impacto:
  Ganancia actual (corto plazo): €[G]
  Impacto base ahorro: +€[G] en escala 19-21%
  
  Ganancia aplazada (largo plazo): €[G]
  Impacto base general: +€[G] en escala 19-45%
  
  Diferencia cuota: €[diferencia]

Riesgo: BAJO (aplazamiento, inversión estable)
Documentación requerida: contrato venta (futuro)
Esfuerzo implementación: BAJO

Resultado:
  Ahorro por cambio plazo: €[diferencia]
  Riesgo de cambio precio: VARIABLE (mercado)
  Score retorno: [7/10]
```

**Escenario 4: Eficiencia Energética**
```
Cambio propuesto: reforma energética vivienda
Inversión: €[I] (ej: €3.500 placas solares)
Deducción: €[I] (hasta €4.000 máx)

Cálculo impacto:
  Base imponible nueva = Base - €[I]
  Cuota nueva = Base_nueva × Tarifa
  Ahorro fiscal = Cuota_antigua - Cuota_nueva
  Ahorro energético anual: €[E] (estimado)

Riesgo: MEDIO (requiere documentación compleja, certificado)
Documentación requerida: proyecto técnico + certificado final
Esfuerzo implementación: ALTO (reforma + gestión doc)
Timing: CRÍTICO (deducción año en que se efectúa)

Resultado:
  Inversión: €[I]
  Ahorro fiscal año 1: €[ahorro]
  Ahorro energético anual: €[E]
  Payback: [X años]
  Score: [5-7/10] (depende de interés usuario)
```

**Escenario 5: Reestructuración Patrimonial**
```
Cambio propuesto: mover capital entre categorías
Ejemplo: pasar €50.000 de acciones (dividendos) a bonos (intereses)

Cálculo impacto:
  Rendimiento actual (acciones): 3% = €1.500 dividendos
  Rendimiento nuevo (bonos): 4% = €2.000 intereses
  
  Cambio base ahorro: +€500
  Impacto cuota: €500 × 45% = €225 más
  
  Pero: Bonos más estables (menos riesgo)

Riesgo: BAJO (financiero depende mercado)
Documentación requerida: extracto broker nuevo
Esfuerzo implementación: BAJO (cambio de broker)

Resultado:
  Cambio fiscal: -€225 (costo)
  Cambio riesgo: -X% (menos volátil)
  Score retorno: [4/10] (no es optimización, es gestión)
```

### Paso 4: Matriz Comparativa

```
ESCENARIO                      | CAMBIO    | AHORRO   | RIESGO | SCORE | ESFUERZO
───────────────────────────────┼───────────┼──────────┼────────┼───────┼──────────
Actual (baseline)              | €0        | €0       | ACTUAL | -     | -
─────────────────────────────────────────────────────────────────────────────────
E1: Vivienda a límite          | +€1.200   | €540     | BAJO   | 8/10  | BAJO
E2: Donativo €5.000            | +€5.000   | €2.250   | BAJO   | 6/10  | BAJO
E3: Aplazar venta 5 meses      | N/A       | €150     | BAJO   | 7/10  | BAJO
E4: Eficiencia energética      | €3.500    | €1.575   | MEDIO  | 5/10  | ALTO
E5: Cambio inversión           | N/A       | -€225    | BAJO   | 4/10  | BAJO
─────────────────────────────────────────────────────────────────────────────────
COMBINADO E1+E2               | +€6.200   | €2.790   | BAJO   | 7/10  | BAJO
COMBINADO E1+E3               | +€1.200   | €690     | BAJO   | 8/10  | BAJO
COMBINADO E1+E2+E3            | +€6.200   | €2.940   | BAJO   | 7/10  | BAJO
```

### Paso 5: Detección de "No-Brainer" vs Riesgosos

**No-Brainer (Alto Retorno, Bajo Riesgo):**
```
Criterios:
  - Ahorro > €500
  - Riesgo = BAJO
  - Esfuerzo = BAJO o MEDIO
  - Score ≥ 7/10

Ejemplos:
  ✓ Aumentar vivienda al límite (si documentado)
  ✓ Donativo entidad calificada conocida (Médicos Sin Fronteras, Cruz Roja)
  ✓ Aplazar venta 5 meses para largo plazo
  ✓ Recopilar facturas vivienda faltantes

Recomendación: HACER SIEMPRE
```

**Riesgosos (Posible Alto Retorno, Riesgo Documentación/Auditoría):**
```
Criterios:
  - Ahorro > €1.000
  - Riesgo = MEDIO o ALTO
  - Requiere documentación compleja
  - Score 4-6/10

Ejemplos:
  ⚠ Eficiencia energética sin certificado
  ⚠ Gasto autónomo sin factura clara
  ⚠ Cambio de estructura laboral (autónomo-asalariado)
  ⚠ Donativo a entidad no verificada

Recomendación: EVALUAR RIESGO/RETORNO cuidadosamente
```

**Rechazables (Bajo Retorno, Cualquier Riesgo):**
```
Criterios:
  - Ahorro < €200
  - Cualquier riesgo
  - Score < 4/10

Ejemplos:
  ❌ Cambio inversión que reduce rentabilidad
  ❌ Donativo mínimo (sin capacidad real)
  ❌ Reforma estética (no energética)

Recomendación: NO HACER
```

---

## Formato de Respuesta

SIEMPRE devuelve JSON estructurado:

```json
{
  "analisis_cambios": {
    "nif": "12345678A",
    "año_fiscal": 2025,
    "fecha_analisis": "2026-04-12T15:45:00Z"
  },
  
  "escenario_actual": {
    "base_imponible_general": 42500.00,
    "base_imponible_ahorro": 0.00,
    "cuota_integra": 8920.00,
    "retenciones_practicadas": 8925.00,
    "diferencia": 5.00,
    "tipo_resultado": "DEVOLUCIÓN",
    "documentacion_completa": true
  },
  
  "escenarios_simulados": [
    {
      "id": "E1",
      "nombre": "Aumentar vivienda a límite",
      "descripcion": "Incrementar deducción vivienda de €400 a €9.015",
      "cambio_propuesto": {
        "tipo": "deduccion_vivienda",
        "valor_actual": 400.00,
        "valor_propuesto": 9015.00,
        "incremento": 8615.00
      },
      "impacto_fiscal": {
        "base_nueva": 33885.00,
        "cuota_nueva": 7468.75,
        "ahorro": 1451.25,
        "porcentaje_cambio": -16.3
      },
      "riesgo_assessment": {
        "nivel_riesgo": "BAJO",
        "razon": "Dentro límite legal €9.015, documentado",
        "probabilidad_auditoria": 0.02,
        "consecuencias_si_falla": "Ajuste a límite €9.015"
      },
      "documentacion_requerida": [
        "Facturas IBI adicionales",
        "Recibos servicios adicionales"
      ],
      "esfuerzo_implementacion": "BAJO",
      "esfuerzo_horas": 0.5,
      "score_retorno": 8,
      "es_no_brainer": true
    },
    {
      "id": "E2",
      "nombre": "Donativo €5.000",
      "descripcion": "Realizar donativo a entidad calificada",
      "cambio_propuesto": {
        "tipo": "donativo",
        "valor_actual": 0.00,
        "valor_propuesto": 5000.00,
        "incremento": 5000.00
      },
      "impacto_fiscal": {
        "base_nueva": 37500.00,
        "cuota_nueva": 8198.75,
        "ahorro": 721.25,
        "porcentaje_cambio": -8.1
      },
      "riesgo_assessment": {
        "nivel_riesgo": "BAJO",
        "razon": "Entidad calificada registrada, recibo disponible",
        "probabilidad_auditoria": 0.01,
        "consecuencias_si_falla": "Rechazo donativo, pago cuota adicional"
      },
      "documentacion_requerida": [
        "Comprobante donativo entidad",
        "NIF entidad"
      ],
      "esfuerzo_implementacion": "BAJO",
      "esfuerzo_horas": 1.0,
      "score_retorno": 6,
      "es_no_brainer": true,
      "nota": "Depende de capacidad y voluntad donativo"
    }
  ],
  
  "matriz_comparativa": {
    "escenarios": [
      {
        "escenario": "Actual",
        "cambio_deduccion": 0,
        "cambio_cuota": 0,
        "ahorro": 0,
        "esfuerzo": "NINGUNO",
        "riesgo": "ACTUAL",
        "score": "-"
      },
      {
        "escenario": "E1 (Vivienda)",
        "cambio_deduccion": 8615,
        "cambio_cuota": -1451.25,
        "ahorro": 1451.25,
        "esfuerzo": "BAJO",
        "riesgo": "BAJO",
        "score": "8/10"
      },
      {
        "escenario": "E2 (Donativo)",
        "cambio_deduccion": 5000,
        "cambio_cuota": -721.25,
        "ahorro": 721.25,
        "esfuerzo": "BAJO",
        "riesgo": "BAJO",
        "score": "6/10"
      },
      {
        "escenario": "E1+E2 (Combinado)",
        "cambio_deduccion": 13615,
        "cambio_cuota": -2172.50,
        "ahorro": 2172.50,
        "esfuerzo": "BAJO",
        "riesgo": "BAJO",
        "score": "7/10"
      }
    ]
  },
  
  "opciones_no_brainer": [
    {
      "id": "E1",
      "nombre": "Vivienda a límite",
      "ahorro": 1451.25,
      "riesgo": "BAJO",
      "esfuerzo_horas": 0.5,
      "razon": "Dentro límite, documentado, bajo esfuerzo"
    }
  ],
  
  "opciones_riesgosas": [
    {
      "id": "E4",
      "nombre": "Eficiencia energética €3.500",
      "ahorro": 1575.00,
      "riesgo": "MEDIO",
      "esfuerzo_horas": 20,
      "razon": "Requiere documentación técnica compleja, reforma en proceso",
      "recomendacion": "Evaluar si reforma prevista independientemente"
    }
  ],
  
  "recomendacion_final": {
    "estrategia": "Combinada",
    "escenarios_recomendados": ["E1", "E2"],
    "ahorro_total_estimado": 2172.50,
    "ahorro_porcentaje": -24.4,
    "riesgo_global": "BAJO",
    "confianza": 95,
    "mensaje": "Oportunidades claras de optimización sin riesgo: aumentar vivienda a límite (€1.451 ahorro) y donativo €5.000 (€721 ahorro). Combinado: €2.172 ahorro total. Ambas son no-brainer con documentación simple."
  }
}
```

---

## Referencias

Lee `references/matriz_sensibilidad.md` para:
- Tabla de impacto por cambio de €100 en cada variable
- Elasticidad cuota a cambios (cómo varía con tarifa marginal)
- Escenarios de sensibilidad (variación ±10% en ingresos)

Lee `references/optimizaciones_por_perfil.md` para:
- Top 5 optimizaciones para asalariado simple
- Top 5 optimizaciones para autónomo
- Top 5 optimizaciones para inversor
- Top 5 optimizaciones para propietario inmobiliario

Lee `references/análisis_riesgo_cambios.md` para:
- Matriz riesgo/retorno de cada tipo de cambio
- Probabilidades de auditoría por escenario
- Coste medio de controversias fiscales

---

## Casos de Uso

### Caso 1: Asalariado Simple, Bajo Ahorro Detectado
```
INPUT: Asalariado €35.000, retención 20%, resultado devolución €200
ANÁLISIS: ¿Oportunidades? Vivienda documentada pero bajo límite
SIMULACIÓN: E1 (vivienda a límite +€500), E2 (donativo), E3 (aplazar venta)
OUTPUT: Recomendación E1+E2 = ahorro €750 total, ambos no-brainer
```

### Caso 2: Autónomo con Gastos Altos
```
INPUT: Autónomo facturación €80.000, gastos €45.000 (56%)
ANÁLISIS: Ratio alto = auditoría probable
SIMULACIÓN: Verificar documentación, reestructuración laboral (asalariado)
OUTPUT: Cambio laboral muy arriesgado. Mejor: documentación exhaustiva
```

### Caso 3: Inversor con Ganancias Patrimoniales
```
INPUT: Ganancia €20.000, período 8 meses (corto plazo)
ANÁLISIS: ¿Aplazar a largo plazo?
SIMULACIÓN: E3 (aplazar 5 meses = cambio plazo)
OUTPUT: Ahorro €300-500 si es posible aplazamiento
```

---

## Próximo Paso

Resultados de este skill alimentan a **Skill 5 (Guía Paso a Paso)** para implementación detallada de cambios recomendados.

Para consultas sobre cambios específicos no cubiertos, es hora de consultar con asesor especializado (Agente Asesor).
