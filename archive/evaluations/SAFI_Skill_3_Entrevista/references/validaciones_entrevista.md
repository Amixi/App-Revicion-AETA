# VALIDACIONES DE ENTREVISTA

## Validación 1: Coherencia de Respuestas

### Checklist Asalariado Simple

```
□ Empleador único confirmado
□ Período trabajo = 365 días (o completo si inicio/fin año)
□ Ingresos confirmados con talón de paga
□ Retenciones en rango 19-25%
□ Si múltiples pagos en año: suma = total confirmado
□ Cambios de retención documentados (si aplicables)
□ Vivienda habitual: tipo de gastos y cantidad coherentes
□ Gastos vivienda documentados con recibos
□ Sin inversiones adicionales mencionadas

PUNTUACIÓN:
- 9/9 confirmados → Coherencia ALTA (0 flags)
- 7-8/9 confirmados → Coherencia MEDIA (1-2 flags)
- <7/9 confirmados → Coherencia BAJA (>2 flags)
```

### Checklist Asalariado Múltiple

```
□ Todos los empleadores listados
□ Períodos sin solapamiento
□ Suma ingresos = total año
□ Suma retenciones = total año (±5%)
□ Brechas laborales explicadas (desempleo, baja, etc.)
□ Cambios de categoría documentados
□ Retenciones reflejan cambios (si aplican)
□ Sin duplicaciones de ingresos
□ Vivienda habitual documentada (si aplica)

PUNTUACIÓN:
- 9/9 confirmados → Coherencia ALTA
- 7-8/9 confirmados → Coherencia MEDIA
- <7/9 confirmados → Coherencia BAJA
```

### Checklist Autónomo

```
□ Actividad principal clara (código CNAE)
□ Colegiación documentada (si requiere)
□ Período actividad especificado
□ Facturación total confirmada
□ Gastos documentados para >80% de gastos
□ Ratio gasto/ingreso en rango esperado (30-45%)
□ Cotización SS documentada y coherente
□ Ingresos en especie documentados (si aplican)
□ Cambios de actividad explicados (si aplican)

PUNTUACIÓN:
- 9/9 confirmados → Coherencia ALTA
- 7-8/9 confirmados → Coherencia MEDIA
- <7/9 confirmados → Coherencia BAJA
```

### Checklist Inversor

```
□ Tipos de inversión claros
□ Broker/entidades identificadas
□ Dividendos e intereses reconciliados
□ Retenciones en rango esperado (19-21%)
□ Documentación broker disponible
□ Operaciones de venta documentadas
□ Período tenencia especificado (largo vs corto plazo)
□ Pérdidas de años anteriores identificadas (si aplican)

PUNTUACIÓN:
- 8/8 confirmados → Coherencia ALTA
- 6-7/8 confirmados → Coherencia MEDIA
- <6/8 confirmados → Coherencia BAJA
```

### Checklist Propietario Inmobiliario

```
□ Inmuebles identificados con ubicación/catastro
□ Rentas percibidas confirmadas para cada inmueble
□ Gastos deducibles documentados
□ Base imponible = Renta - Gastos (coherente)
□ Amortización calculada correctamente (si aplica)
□ Sin incompatibilidad vivienda habitual + alquiler
□ Período 3 años validado (si aplica)
□ Rentas impagadas aclaradas

PUNTUACIÓN:
- 8/8 confirmados → Coherencia ALTA
- 6-7/8 confirmados → Coherencia MEDIA
- <6/8 confirmados → Coherencia BAJA
```

---

## Validación 2: Lagunas de Información

### Lagunas Críticas (Impiden Análisis)

| Laguna | Impacto | Acción |
|--------|---------|--------|
| NIF no confirmado | Identidad dudosa | PARAR entrevista, solicitar |
| Año fiscal ambiguo | Cálculo imposible | PARAR entrevista, aclarar |
| Tipo contribuyente no claro | Árbol decisión falla | Hacer preguntas de perfil |
| Ingresos sin documentación | Base imponible = 0 | Solicitar documentación |
| Sin retenciones de empleador | Cálculo fallido | Verificar con talón de paga |

**Acción**: No continuar a Skill 1 hasta resolver.

### Lagunas Importantes (Generan Flags)

| Laguna | Frecuencia | Acción |
|--------|-----------|--------|
| Vivienda sin documentación | 35% de usuarios | FLAG + solicitar |
| Gastos autónomo sin facturas | 42% de autónomos | FLAG + restricción deducción |
| Gasto mixto sin proporción | 28% con gastos mixtos | FLAG + auditoría probable |
| Inversiones sin documentación | 22% de inversores | FLAG + restringido |
| Período impago inmueble | 15% propietarios | FLAG + revisión |

**Acción**: Marcar en JSON, continuar a Skill 1 con advertencia.

### Lagunas Menores (Informativos)

| Laguna | Tipo | Acción |
|--------|------|--------|
| Cambios no especificados | Asalariado | Preguntar con contexto |
| Moneda alternativa | Inversor | Normalizar a EUR |
| Fechas aproximadas | Cualquier | Especificar a mes |

**Acción**: Solicitar aclaración pero permitir aproximación.

---

## Validación 3: Inconsistencias

### Tipo A: Usuario vs Skill 2 (Borrador AEAT)

```
INCONSISTENCIA:
Usuario: "No tengo inversiones"
Skill 2: Detecta Casilla0020 (Dividendos): €2.000

VALIDACIÓN:
1. ¿El usuario olvidó? → Preguntar suavemente
2. ¿Error OCR en PDF? → Comparar contra XML original
3. ¿Intencional? → FLAG: "Usuario omite ingresos AEAT conoce"

ACCIÓN:
- Si olvido → Actualizar JSON con dato
- Si error OCR → Usar dato usuario como corrección
- Si intencional → ERROR CRÍTICO, escalada obligatoria
```

### Tipo B: Componentes vs Total

```
INCONSISTENCIA:
Usuario: "Vivienda habitual €12.000"
Documento: Máximo legal = €9.015

VALIDACIÓN:
1. Preguntar si el usuario incluyó gastos que NO son vivienda
2. Revisar si suma de gastos reales > €12.000
3. ¿Es el usuario consciente del límite?

ACCIÓN:
- Informar del límite
- Sugerir revisión de gastos incluidos
- Skill 1 lo ajustará al límite
- FLAG: "Deducción al límite" si quedó en €9.015
```

### Tipo C: Período Temporal

```
INCONSISTENCIA:
Usuario: "Trabajé 8 meses en empresa A, 4 meses en empresa B"
Total: 12 meses ✓ (coherente)

Usuario: "Trabajé 10 meses en empresa A, 6 meses en empresa B"
Total: 16 meses ✗ (incoherente, año tiene 12)

VALIDACIÓN:
1. Detectar solapamiento de períodos
2. Preguntar fechas exactas
3. Validar pro-rata si hay solapamiento

ACCIÓN:
- Si solapamiento: solicitar aclaración
- Si meses = 12: OK
- Si meses > 12: FLAG "Período incompleto"
- Si meses < 12: Validar brechas
```

### Tipo D: Documentación vs Cantidad

```
INCONSISTENCIA:
Usuario: "Vivienda €1.500"
Documentación: Recibos de €1.200

VALIDACIÓN:
1. ¿Falta documentación?
2. ¿Usuario redondeó?
3. ¿Incluyó gasto que no documentó?

ACCIÓN:
- Solicitar reconciliación
- Usar cantidad documentada si discrepancia >10%
- Si sin documentación de diferencia: no deducible
```

### Tipo E: Respuesta vs Contexto

```
INCONSISTENCIA:
Usuario: "Sin inversiones"
También dice: "Recibí €2.000 en dividendos"

VALIDACIÓN:
1. Usuario no entiende que dividendos = inversión
2. O contradice intencional

ACCIÓN:
- Educación: "Los dividendos provienen de acciones/fondos"
- Preguntar: "¿Tienes acciones o fondos en algún broker?"
- Completar módulo inversión con datos
```

---

## Validación 4: Rango Esperado

### Ratios por Tipo Contribuyente

**Asalariado Simple/Múltiple:**
- Retención esperada: 19-25% de ingresos
- Rango salario: €15.000 - €100.000 anual
- Deducción vivienda esperada: €200 - €9.015
- RED FLAG: Retención > 30% o < 15%

**Autónomo:**
- Gasto/Ingreso ratio esperado: 30-45%
- RED FLAG: Ratio > 60% (auditoría probable)
- RED FLAG: Ratio < 20% (suspicazmente bajo)
- Cotización SS esperada: €3.400 - €6.500
- RED FLAG: Cotización < €2.000 (baja actividad)

**Inversor:**
- Rentabilidad típica: 3-8% anual
- Dividendos: 1-4% del capital invertido
- RED FLAG: Dividendos > 5% (inversión muy arriesgada)
- RED FLAG: Ganancias > 50% del capital (especulación)

**Propietario Inmobiliario:**
- Rentabilidad inmueble: 3-5% anual (renta/precio)
- Gasto/Renta ratio: 15-30% (mantenimiento)
- RED FLAG: Gasto > renta (pérdida consistente)
- RED FLAG: Gasto < 5% (mantenimiento insuficiente)

### Escalas por Edad/Ubicación

**Por Edad:**
- <25 años: Generalmente asalariado, sin vivienda
- 25-40 años: Transición a vivienda, inversiones iniciales
- 40-65 años: Pico de ingresos, inversiones consolidadas
- >65 años: Pensión, rentas, activos consolidados

**Por Ubicación:**
- Madrid/Barcelona: Salarios 15-20% más altos que media
- Zonas rurales: Salarios 10-15% más bajos
- Capitales de provincia: Salarios próximos a media

**RED FLAG:**
- Salario muy bajo para edad/ubicación
- Demasiadas inversiones para edad
- Gastos desproporcionados a ingresos

---

## Validación 5: Documentación

### Escala de Documentación (0-4 puntos)

**Punto 1: Identidad y Residencia**
```
✓ NIF confirmado
✓ Año fiscal claro
✓ Residencia especificada
```

**Punto 2: Ingresos**
```
✓ Talón de paga/certificado empleador
✓ Facturas cliente (autónomo)
✓ Extracto broker (inversor)
✓ Recibos arrendador (propietario)
```

**Punto 3: Retenciones**
```
✓ Modelo 111 empleador
✓ Certificado banco (intereses)
✓ Extracto broker (dividendos)
```

**Punto 4: Deducciones**
```
✓ Recibos/facturas vivienda
✓ Facturas gastos autónomo
✓ Certificados donativo
✓ Proyecto + certificado eficiencia
```

**SCORING:**
- 4/4 → Documentación COMPLETA
- 3/4 → Documentación BUENA
- 2/4 → Documentación PARCIAL (FLAGS)
- 1/4 → Documentación MÍNIMA (RIESGO)
- 0/4 → Sin documentación (NO DEDUCIBLE)

---

## Validación 6: Coherencia Versus AEAT

### Comparación AEAT Detectada por Skill 2

**Caso 1: Coincidencia Total (100%)**
```
Usuario declara: €42.500
AEAT tiene: €42.500 (del empleador)

ACCIÓN: Verde, OK
```

**Caso 2: Pequeña Diferencia (<5%)**
```
Usuario declara: €42.500
AEAT tiene: €42.100 (€400 diferencia = 0.9%)

ACCIÓN: Verde, nota "retraso administrativo probable"
```

**Caso 3: Diferencia Media (5-10%)**
```
Usuario declara: €42.500
AEAT tiene: €39.000 (€3.500 diferencia = 8.3%)

ACCIÓN: AMARILLO, FLAG: "Revisar con empleador"
        "¿Cambios o revisión de salario?"
```

**Caso 4: Diferencia Alta (>10%)**
```
Usuario declara: €42.500
AEAT tiene: €37.000 (€5.500 diferencia = 12.9%)

ACCIÓN: ROJO, FLAG: "Diferencia significativa"
        "¿Cambio de salario o estructura?"
        "¿Error del empleador en comunicación?"
```

**Caso 5: Usuario No Declara, AEAT Conoce**
```
Usuario: No menciona inversiones
Skill 2: Detecta €2.000 dividendos en AEAT

ACCIÓN: CRÍTICO, "Usuario omite ingreso AEAT conoce"
        Escalada obligatoria
```

---

## Matriz de Validación Final

```
COHERENCIA INTERNA   | DOCUMENTACIÓN | AEAT MATCH | ACCIÓN
─────────────────────┼───────────────┼───────────┼──────────────────
ALTA (9/9)           | COMPLETA      | 100%      | ✓ LISTO SKILL 1
ALTA (9/9)           | COMPLETA      | 95-100%   | ✓ LISTO SKILL 1
ALTA (9/9)           | BUENA         | 90-100%   | ⚠ 1-2 FLAGS
MEDIA (7-8/9)        | BUENA         | 90-100%   | ⚠ 2-3 FLAGS
MEDIA (7-8/9)        | PARCIAL       | 85-95%    | ⚠ 3-4 FLAGS
MEDIA (7-8/9)        | MÍNIMA        | <85%      | ❌ RIESGO ALTO
BAJA (<7/9)          | PARCIAL       | <85%      | ❌ RIESGO CRÍTICO
BAJA (<7/9)          | MÍNIMA        | <85%      | ❌ ERROR CRÍTICO
─────────────────────┴───────────────┴───────────┴──────────────────

Leyenda:
✓ = Apto para Skill 1 sin restricciones
⚠ = Apto pero con advertencias documentadas
❌ = NO APTO, requiere más información
```

---

## Tratamiento de Falsedades Detectadas

### Escala de Severidad

**Nivel 1: Olvido/Confusión**
```
Usuario omite información por olvido

Ejemplo: "No tengo inversiones" 
         pero AEAT detectó €2.000 dividendos

Acción:
1. Preguntar suavemente
2. Clarificar si lo olvidó
3. Si es verdad olvido: actualizar dato
4. Sin penalización, educativo
```

**Nivel 2: Error Honesto**
```
Usuario proporciona dato incorrecto de buena fe

Ejemplo: "Vivienda €12.000" 
         pero recibos solo sumaban €10.000

Acción:
1. Mostrar discrepancia con cálculos
2. Solicitar revisión juntos
3. Usar cantidad documentada como correcta
4. FLAG: "Dato inicialmente sobrestimado"
```

**Nivel 3: Omisión Intencional**
```
Usuario omite deliberadamente ingreso que AEAT conoce

Ejemplo: Dividendos €5.000
         Usuario dice "nada de inversiones"
         AEAT tiene clara comunicación del broker

Acción:
1. Preguntar directamente pero sin confrontación
2. "¿Hay algo sobre inversiones que no comentaste?"
3. Si persiste: FLAG: "Omisión intencional"
4. ESCALADA: Esto es ERROR CRÍTICO para Skill 1
5. Riesgo de sanción 10-20% + recargo 5%
```

---

*Validaciones de entrevista vigentes para año fiscal 2025.*
