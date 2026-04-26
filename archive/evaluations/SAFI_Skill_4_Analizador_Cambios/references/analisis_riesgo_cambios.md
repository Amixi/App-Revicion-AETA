# ANÁLISIS DE RIESGO: CAMBIOS FISCALES

## Matriz Riesgo/Retorno por Tipo de Cambio

```
TIPO DE CAMBIO                    | RIESGO | AHORRO  | AUDITORÍA | SCORE
──────────────────────────────────┼────────┼─────────┼───────────┼────────
Vivienda dentro límite            | BAJO   | €500-2K | <1%       | 8/10
Donativo entidad calificada       | BAJO   | €300-1K | 1%        | 7/10
Aplazar venta (<6 meses)          | BAJO   | €200-5K | <1%       | 8/10
Recopilar documentación           | BAJO   | €500-3K | 1%        | 9/10
Gastos autónomo documentados      | BAJO   | €500-5K | 2%        | 8/10
──────────────────────────────────┼────────┼─────────┼───────────┼────────
Eficiencia energética             | MEDIO  | €1-2K   | 3%        | 6/10
Cambio de broker/inversión        | MEDIO  | €0-1K   | 2%        | 5/10
Gastos vehículo (% profesional)   | MEDIO  | €500-1K | 5%        | 6/10
Oficina en casa                   | MEDIO  | €500-1K | 8%        | 5/10
──────────────────────────────────┼────────┼─────────┼───────────┼────────
Cambio a autónomo                 | ALTO   | €2-10K  | 15%       | 4/10
Gastos sin documentación          | ALTO   | €1-5K   | 25%       | 2/10
Omisión deliberada ingresos       | CRÍTICO| €0-∞    | 100%      | -10/10
```

---

## Probabilidad de Auditoría por Cambio

### Auditoría Estadística AEAT

```
PERFIL CONTRIBUYENTE          | PROB. AUDITORÍA | AUMENTA SI...
──────────────────────────────┼─────────────────┼──────────────────
Asalariado simple             | 0.5-1%          | Cambios recientes
Asalariado múltiple           | 1-2%            | Períodos solapados
Autónomo bajo riesgo          | 2-5%            | Gasto/Ingreso >50%
Autónomo alto riesgo          | 5-15%           | Gasto/Ingreso >60%
Inversor simple               | 0.5-1%          | Ganancias mayores
Inversor criptos              | 10-20%          | Volatilidad extrema
Propietario inmobiliario      | 1-3%            | Rentas no declaradas
```

### Triggers Que Aumentan Auditoría

**Triggers Automáticos (Probabilidad +5-10%):**
```
□ Gasto/Ingreso >60% (autónomo)
□ Vivienda deducción €9.015 exacto (ajustado a límite)
□ Donativo €[límite] exacto
□ Cambio estructura laboral año
□ Ingresos AEAT vs usuario >10%
□ Omisión de ingreso que AEAT conoce
```

**Triggers Aleatorios (Sorteo Mensual):**
```
- 20% de contribuyentes seleccionados al azar
- Depende de volumen de declaraciones AEAT
- Aumenta en períodos tras reforma normativa
```

**Triggers por Antecedentes:**
```
□ Auditoría previa con hallazgos (próximos 3 años: +50%)
□ Sanciones previas (próximos 5 años: +30%)
□ Denuncias anónimas (+100%)
```

---

## Coste de Controversia Fiscal

### Escenario 1: Error Inadvertido (Auditoría Determina)

```
Ejemplo: Deducción vivienda €12.000 (€2.985 sobre límite)

CUOTA RECTIFICADA:
  - Cuota original (incorrecta): €19.000
  - Cuota correcta: €20.344 (€12.000 ajustada a €9.015)
  - Diferencia: +€1.344

LIQUIDACIÓN ADICIONAL:
  - Cuota adicional: €1.344
  - Intereses demora: €1.344 × 3% × [meses] = €40
  - Multa: €1.344 × 5% = €67 (leve)
  - TOTAL: €1.451

COSTE TOTAL: €1.451 (mejor que asumir ahorro €1.344)
  = Se pierde todo el potencial ahorro + multa
```

### Escenario 2: Omisión Deliberada (Auditoría + Investigación)

```
Ejemplo: No declarar dividendos €5.000 que AEAT conoce

CUOTA RECTIFICADA:
  - Cuota original (fraudulenta): €18.000
  - Cuota correcta (con dividendos): €19.950
  - Diferencia: +€1.950

LIQUIDACIÓN ADICIONAL:
  - Cuota adicional: €1.950
  - Intereses: €1.950 × 3% × [meses] = €60
  - Multa grave: €1.950 × 15% = €292
  - Recargo: €1.950 × 5% = €97
  - Posible procedimiento penal
  - TOTAL: €2.399 + coste asesor defensa

COSTE TOTAL: €3.000-€5.000 (incluyendo defensa legal)
```

### Escenario 3: Cambio Riesgoso (Eficiencia Energética sin Certificado)

```
Ejemplo: Deducción €3.500 sin certificado técnico

AUDITORÍA DETECTA:
  - Gasto documentado: SÍ
  - Certificado de reducción 30% consumo: NO
  - Conclusión: No cumple requisitos

RECTIFICACIÓN:
  - Deducción rechazada: €3.500 × 0
  - Cuota adicional: €3.500 × 30% = €1.050
  - Multa por regularización: €1.050 × 5% = €53
  - Intereses: €1.050 × 3% × [meses] = €30
  - TOTAL: €1.133

COSTE TOTAL: €1.133 (perder ahorro + multa)
  Vs. Ahorro si hubiera sido válido: €1.050
  = Resultado neto CERO (justo break-even)
```

---

## Matriz de Decisión: Hacer vs. No Hacer el Cambio

```
AHORRO ESTIMADO | RIESGO  | AUDITORÍA | RECOMENDACIÓN
────────────────┼─────────┼───────────┼──────────────────────────────────
<€200           | CUALQ   | -         | ❌ NO HACER (poco beneficio)
€200-€500       | BAJO    | <2%       | ✓ HACER (seguro)
€200-€500       | MEDIO   | 5-10%     | ⚠ EVALUAR (margen ajustado)
€200-€500       | ALTO    | >10%      | ❌ NO HACER (riesgo > retorno)
────────────────┼─────────┼───────────┼──────────────────────────────────
€500-€1.000     | BAJO    | <2%       | ✓ HACER (buen margen)
€500-€1.000     | MEDIO   | 5-10%     | ✓ HACER (acceptable)
€500-€1.000     | ALTO    | >10%      | ⚠ EVALUAR (justo break-even)
────────────────┼─────────┼───────────┼──────────────────────────────────
€1.000-€2.000   | BAJO    | <2%       | ✓ HACER (excelente)
€1.000-€2.000   | MEDIO   | 5-10%     | ✓ HACER (bueno)
€1.000-€2.000   | ALTO    | >10%      | ⚠ EVALUAR (caso a caso)
────────────────┼─────────┼───────────┼──────────────────────────────────
>€2.000         | BAJO    | <2%       | ✓ HACER (excelente)
>€2.000         | MEDIO   | 5-10%     | ✓ HACER (bueno)
>€2.000         | ALTO    | >10%      | ⚠ EVALUAR (riesgo requiere análisis)
```

---

## Estrategias de Mitigación de Riesgo

### Nivel 1: Documentación

```
CAMBIO: Deducción vivienda +€2.000
RIESGO: Auditoría cuestione cantidad

MITIGACIÓN:
  □ Facturas/recibos de TODOS los gastos (100%)
  □ Extractos bancarios mostrando pagos
  □ Contratos de servicios (hipoteca, seguros)
  □ Fotos/vídeos de mejoras realizadas
  □ Presupuestos originales vs. facturas finales
  
RESULTADO: Probabilidad auditoría reducida 50%
```

### Nivel 2: Asesoría Profesional

```
CAMBIO: Eficiencia energética €3.500
RIESGO: Certificado técnico incompleto

MITIGACIÓN:
  □ Contratar arquitecto técnico colegiado
  □ Obtener certificado oficial de ahorro
  □ Documentar cumplimiento normativa
  □ Guardar correspondencia asesor
  
RESULTADO: Probabilidad auditoría reducida 75%
           Si auditoría, defensa profesional disponible
```

### Nivel 3: Estructura Legal

```
CAMBIO: Cambio a autónomo (alto riesgo)
RIESGO: AEAT cuestione cambio laboral

MITIGACIÓN:
  □ Documentar razones cambio (negocios, etc.)
  □ Contratos con primeros clientes
  □ Cotización SS desde mes 1
  □ Contabilidad profesional desde inicio
  □ Asesoría fiscal trimestral
  
RESULTADO: Cambio legítimo documentado
           Reduce riesgo 60-70%
```

---

## Ranking de Cambios por Seguridad

```
RANKING   | CAMBIO                         | RIESGO | RETORNO | RECOMMENDATION
──────────┼────────────────────────────────┼────────┼─────────┼─────────────────
1.        | Recopilar documentación        | NULO   | €500-3K | HACER SIEMPRE
2.        | Vivienda dentro límite         | BAJO   | €500-2K | HACER SIEMPRE
3.        | Donativo entidad conocida      | BAJO   | €300-1K | HACER SIEMPRE
4.        | Aplazar venta <6 meses         | BAJO   | €200-5K | HACER
5.        | Gastos documentados (autónomo) | BAJO   | €500-5K | HACER
──────────┼────────────────────────────────┼────────┼─────────┼─────────────────
6.        | Eficiencia con certificado     | MEDIO  | €1-2K   | EVALUAR
7.        | Gastos vehículo (con %)        | MEDIO  | €500-1K | EVALUAR
8.        | Oficina en casa (con %)        | MEDIO  | €500-1K | EVALUAR
9.        | Cambio inversión (plazo)       | BAJO   | €200-1K | EVALUAR
──────────┼────────────────────────────────┼────────┼─────────┼─────────────────
10.       | Cambio a autónomo              | ALTO   | €2-10K  | NO RECOMENDADO
11.       | Gastos sin documentación       | CRÍTICO| €1-5K   | NO HACER
12.       | Omisión deliberada             | CRÍTICO| €0-∞    | PROHIBIDO
```

---

## Red Flags Que Bajan Score

```
ACTIVIDAD                          | IMPACTO | RAZÓN
───────────────────────────────────┼─────────┼─────────────────────
Cambio frecuente de estructura     | -3pts   | Patrón sospechoso
Múltiples cambios en mismo año     | -2pts   | Inestabilidad
Deducción exacta al límite         | -1pt    | Demasiada coincidencia
Inversión en criptos               | -2pts   | Alta volatilidad
Gasto redondo (€5.000 exacto)      | -1pt    | Estimación no real
Donativo a entidad controvertida   | -2pts   | Entidad no clara
Cambio después de auditoría        | -3pts   | Patrón posterior investigación
```

---

*Análisis de riesgo vigente para año fiscal 2025, basado en estadísticas AEAT 2020-2024.*
