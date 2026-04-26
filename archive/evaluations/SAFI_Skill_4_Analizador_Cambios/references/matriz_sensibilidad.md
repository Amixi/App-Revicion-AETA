# MATRIZ DE SENSIBILIDAD FISCAL

## Impacto por Variable (2025)

### Tabla: ¿Cuánto Cambia la Cuota si Cambio €100 en Cada Variable?

```
VARIABLE                        | AUMENTO €100  | DISMINUCIÓN €100
────────────────────────────────┼───────────────┼──────────────────
Rendimiento Trabajo             | +€45 cuota    | -€45 cuota
  (escala 19-45% según base)    | (19%-45%)     | (19%-45%)
                                |               |
Dividendos/Intereses            | +€38 cuota    | -€38 cuota
  (base ahorro, escala 19-21%)  | (19%-21%)     | (19%-21%)
                                |               |
Ganancias Patrimoniales         | +€20 cuota    | -€20 cuota
  (Largo plazo, escala 19%)     | (19%)         | (19%)
                                |               |
Pérdidas Patrimoniales          | -€45 cuota    | +€45 cuota
  (compensación 15% anual)      | (compensa)    | (pierde)
                                |               |
Deducción Vivienda              | -€45 cuota    | +€45 cuota
  (directa, escala marginal)    | (45% máx)     | (45% máx)
                                |               |
Donativo                        | -€45 cuota    | +€45 cuota
  (directo, escala marginal)    | (45% máx)     | (45% máx)
                                |               |
Eficiencia Energética           | -€45 cuota    | +€45 cuota
  (directo, escala marginal)    | (45% máx)     | (45% máx)
```

### Por Tramo de Base Imponible

```
BASE IMPONIBLE   | ESCALA  | EFECTO DE +€100 EN DEDUCCIÓN
─────────────────┼─────────┼──────────────────────────────
€0 - €20.200     | 19%     | -€19 cuota (€100 deducción)
€20.200 - €35.200| 24%     | -€24 cuota
€35.200 - €59.500| 30%     | -€30 cuota
€59.500 - €100.000| 37%    | -€37 cuota
€100.000 - €175.000| 45%   | -€45 cuota
>€175.000        | 47%     | -€47 cuota
```

### Interpretación

```
Ejemplo: Usuario con base €60.000 (escala 37%)

Si AUMENTA deducción en €1.000:
  Ahorro = €1.000 × 37% = €370

Si DISMINUYE deducción en €1.000:
  Costo = €1.000 × 37% = €370

Regla: Ahorro/Costo = Deducción × Escala Marginal
```

---

## Elasticidad: Variaciones de ±10%

### Escenario: Ingresos Caen 10%

```
Situación: Usuario asalariado €50.000 
Evento: Desempleado 1,2 meses (1,25 meses en 12)

Cálculo:
  Ingresos nuevos = €50.000 × (10.75/12) = €44.792
  Base reducida = €44.792
  Cuota reducida = €44.792 × 37% = €16.573 (era €18.500)
  Ahorro por desempleado = €1.927

Interpretación: cada 10% de ingresos = 10% de cuota (proporcional)
```

### Escenario: Inversión Aumenta 10%

```
Situación: Usuario con dividendos €2.000
Evento: Dividend aumenta 10% (mercado sube)

Cálculo:
  Dividendos nuevos = €2.000 × 1.10 = €2.200
  Incremento base ahorro = €200
  Cuota adicional = €200 × 19% = €38
  
Impacto: Pequeño (base ahorro escala menor)
```

### Escenario: Gastos Autónomo Aumentan 10%

```
Situación: Autónomo facturación €60.000, gastos €24.000
Evento: Gastos suben 10% (inflación)

Cálculo:
  Gastos nuevos = €24.000 × 1.10 = €26.400
  Base antigua = €60.000 - €24.000 = €36.000
  Base nueva = €60.000 - €26.400 = €33.600
  Diferencia base = €2.400
  Ahorro cuota = €2.400 × 30% = €720
  
Interpretación: Cada €1 más en gasto = €0.30 menos en cuota
  (en escala 30%)
```

---

## Sensibilidad a Tarifa

```
¿Cómo varía el impacto de un cambio según dónde cae la deducción?

DEDUCCIÓN €5.000 en diferentes bases:

Base €20.000 (escala 19%):
  Ahorro = €5.000 × 19% = €950

Base €50.000 (escala 37%):
  Ahorro = €5.000 × 37% = €1.850

Base €100.000 (escala 45%):
  Ahorro = €5.000 × 45% = €2.250

Conclusión: Misma deducción vale más en bases altas
  (escala marginal mayor)
```

---

## Tabla de Impacto Combinado

```
CAMBIO MÚLTIPLE                 | IMPACTO CUOTA
────────────────────────────────┼──────────────────
Vivienda +€1.000                | -€370 (base €60K, 37%)
+ Donativo +€5.000              | -€1.850 adicionales
= Combinado                     | -€2.220 total

Impacto porcentual:
  Cuota original €22.200
  Cuota nueva €19.980
  Reducción = -10%
```

---

## Detectar "Puntos de Quiebre" Fiscales

```
Algunos cambios tienen efecto "salto" en lugar de lineal:

CAMBIO 1: Pasar de corto a largo plazo en inversión
  Impacto: Cambio completo de escala
  Ejemplo: Ganancia €20.000
    - Corto plazo: €20.000 × 21% = €4.200
    - Largo plazo: €20.000 × 19% = €3.800
    - Ahorro: €400 (solo por cambiar plazo)

CAMBIO 2: Pasar de asalariado a autónomo (o viceversa)
  Impacto: Cambio estructura completa
  Ejemplo: De asalariado (retención 20%) a autónomo (cotización SS 19%)
    - Plus: gastos deducibles
    - Minus: no retenciones, más riesgo auditoría
    - Impacto: +/- €1.000-5.000 depende facturación

CAMBIO 3: Cambio de comunidad autónoma (residencia fiscal)
  Impacto: Escalas diferentes (Madrid vs Andalucía)
  Ejemplo: Misma base, residencia:
    - Madrid: cuota €[X]
    - Andalucía: cuota €[X-Y] (CCAA propias escalas)
    - Ahorro por cambio residencia: €Y
```

---

## Tablas de Referencia Rápida

### Ahorro por €1.000 de Deducción (2025)

```
Base €20K (19%): €190 ahorro
Base €30K (24%): €240 ahorro
Base €40K (30%): €300 ahorro
Base €50K (37%): €370 ahorro
Base €75K (45%): €450 ahorro
Base €100K+ (47%): €470 ahorro
```

### Cuota por Base Imponible (Asalariado)

```
Base €20K → Cuota €3.838 (19%)
Base €30K → Cuota €6.648 (22.2%)
Base €40K → Cuota €9.960 (24.9%)
Base €50K → Cuota €14.050 (28.1%)
Base €75K → Cuota €24.900 (33.2%)
Base €100K → Cuota €38.050 (38%)
```

### Impacto de Cambios Comunes

```
CAMBIO                              | AHORRO TÍPICO
────────────────────────────────────┼────────────────
Vivienda +€2.000                    | €600-900
Donativo +€5.000                    | €950-2.250
Aplazar venta 5 meses (c→l plazo)  | €200-500
Eficiencia €3.500                   | €665-1.575
Mejorar documentación autónomo      | €500-3.000
```

---

*Matriz de sensibilidad vigente para año fiscal 2025, basada en tramos IRPF aprobados BOE.*
