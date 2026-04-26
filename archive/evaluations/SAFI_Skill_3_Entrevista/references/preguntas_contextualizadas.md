# PREGUNTAS CONTEXTUALIZADAS POR TIPO CONTRIBUYENTE

## Estructura de Árbol de Decisión

```
ENTRADA: tipo_contribuyente + datos_skill2

├── ASALARIADO SIMPLE
│   ├── Validar empleador único
│   ├── Verificar retenciones
│   ├── Deducción vivienda habitual
│   └── Situación laboral estable
│
├── ASALARIADO MÚLTIPLE
│   ├── Listar todos los empleadores
│   ├── Validar períodos de trabajo
│   ├── Detectar brechas laborales
│   ├── Comparar retenciones vs esperado
│   └── Cambios de categoría
│
├── AUTÓNOMO
│   ├── Código CNAE actividad
│   ├── Facturación total
│   ├── Gastos deducibles documentados
│   ├── Seguridad Social
│   └── Trabajadores empleados
│
├── INVERSOR
│   ├── Tipos de inversión
│   ├── Dividendos y retenciones
│   ├── Ganancias/pérdidas patrimoniales
│   └── Documentación broker
│
└── PROPIETARIO INMOBILIARIO
    ├── Número de inmuebles
    ├── Rentas percibidas
    ├── Gastos deducibles
    └── Incompatibilidades vivienda
```

---

## ASALARIADO SIMPLE (Rendimiento Trabajo Único)

### Bloque 1: Confirmación Empleador

**Pregunta 1.1:**
```
"Veo que según el borrador tuviste un ingreso de €[monto] en 2025.
¿Procede todo de un único empleador, o trabajaste para más de uno?"

Si MÚLTIPLES:
  → Reclasificar a "Asalariado Múltiple"
  → Cambiar a Bloque de Múltiples Empleadores
```

**Pregunta 1.2:**
```
"¿El nombre de la empresa en el borrador es correcto?
[mostrar nombre de borrador]"

Si NO coincide:
  → Pedir nombre correcto
  → Verificar CIF/NIF empleador
```

**Pregunta 1.3:**
```
"¿Trabajaste durante todo el año 2025, 
o hubo período de baja, desempleo, o excedencia?"

Respuestas esperadas:
- Todo el año (81% de casos)
- Parte del año (15% de casos)
- Cambio de empleo (4% de casos)
```

### Bloque 2: Retenciones

**Pregunta 2.1:**
```
"Según el borrador, te retuvieron €[monto].
¿Te parece que es la cantidad correcta?"

Validación:
  SI usuario niega → FLAG: "Usuario discrepa con retenciones"
  SI usuario confirma pero es anómalo (>30%) → FLAG: "Retención alta"
```

**Pregunta 2.2:**
```
"¿Hubo cambios en la retención durante el año?
Por ejemplo: cambio de porcentaje, cambio de categoría profesional"

SI SÍ:
  → Pedir fechas exactas
  → Detectar pro-rata esperado
  → Validar si retenciones reflejan el cambio
```

**Pregunta 2.3:**
```
"¿Recibiste algún complemento especial durante el año?
- Bonus
- Gratificación
- Plus de productividad
- Sexta pagas

¿Hubo retención especial en esos pagos?"

Validación:
  → Suma de componentes debe = ingreso total
  → Retención en complementos generalmente diferente
```

### Bloque 3: Vivienda Habitual

**Pregunta 3.1:**
```
"¿Deseas deducirte gastos de vivienda habitual?
Esto incluye: hipoteca, IBI, servicios, seguros"

SI NO:
  → Pasar al siguiente bloque
  
SI SÍ:
  → Preguntar detalle
```

**Pregunta 3.2:**
```
"¿Qué tipo de gastos incluyes?
Selecciona todos los que aplican:
- Intereses hipoteca
- IBI (impuesto bienes inmuebles)
- Servicios (agua, luz, gas)
- Seguros del hogar
- Comunidad de propietarios
- Reparaciones estructurales

¿Cuánto en total?"

Validación:
  SI total > €9.015 → Advertencia límite
  SI sin hipoteca pero >€3.000 → Pregunta si documentado
```

**Pregunta 3.3:**
```
"¿Tienes los recibos/facturas de todos estos gastos?
Esto es importante para documentación"

SI NO:
  → FLAG: "Deducción sin documentación"
  → Recomendar recopilación

SI SÍ:
  → Validación OK
```

### Bloque 4: Vivienda - Situación Especial

**Pregunta 4.1:**
```
"¿Cambió tu vivienda habitual durante 2025?
- Compra nueva vivienda
- Venta de anterior
- Alquiler a terceros

¿En qué fecha?"

Validación:
  SI período < 2 años → Limitación por antigüedad
  SI venta con ganancia → Ganancias patrimoniales
  SI alquiler posterior → FLAG: Incompatibilidad vivienda+alquiler
```

---

## ASALARIADO MÚLTIPLE (>1 Empleador)

### Bloque 1: Listado Empleadores

**Pregunta 1.1:**
```
"Trabajaste para múltiples empleadores. 
Confírmame para cada uno:

Empleador 1:
  - Nombre/CIF
  - Período (fecha inicio - fecha fin)
  - Ingresos brutos
  - Retenciones

¿Algún empleador falta en el borrador?"

Validación:
  SI falta empleador → FLAG: "Empleador no reportado a AEAT"
  SI período sobrepasa año → Calcular pro-rata
  SI suma ingresos ≠ total → FLAG: "Suma no cuadra"
```

**Pregunta 1.2:**
```
"Observo que trabajaste X meses con empleador 1 
y Y meses con empleador 2.

En total: X+Y meses.

¿Hay períodos de desempleado, baja, o sin trabajo?"

Validación:
  SI días no cuadran → FLAG: "Período incompleto"
  SI desempleado > 30 días → Subsidio potencial
```

### Bloque 2: Transiciones Laborales

**Pregunta 2.1:**
```
"¿Hubo desempleo o período sin ingresos entre empleos?
Cuéntame las fechas exactas"

SI SÍ:
  → Pregunta 2.2
SI NO:
  → Pasar a 2.3
```

**Pregunta 2.2:**
```
"Durante ese período sin trabajo:
- ¿Recibiste subsidio de desempleo?
- ¿Cuánto en total?
- ¿Hubo retenciones en el subsidio?

¿Tienes la documentación?"

Validación:
  → Subsidio debe estar separado de ingresos trabajo
  → Subsidio tiene retención diferente (19-21% generalmente)
  → Impacta sobre base imponible ahorro vs general
```

**Pregunta 2.3:**
```
"¿Tuviste algún cambio de categoría profesional
durante el año? (ej: empleado → supervisor, etc.)"

SI SÍ:
  → Pedir fecha
  → Detectar si retención cambió
  → Impacta sobre rango salarial esperado
```

### Bloque 3: Validación Retenciones

**Pregunta 3.1:**
```
"Para cada empleador, ¿la retención te parece correcta?

Empleador 1: retenido €[X] sobre €[Y ingresos] = [%]
Empleador 2: retenido €[Z] sobre €[W ingresos] = [%]

¿Coincide con lo que esperabas?"

Validación:
  SI % fuera 19-25% → FLAG: "Retención anómala"
  SI diferencia entre empleadores > 5% → Investigar
```

---

## AUTÓNOMO (Actividad Económica)

### Bloque 1: Identificación Actividad

**Pregunta 1.1:**
```
"¿Cuál es tu actividad principal en 2025?
(ej: Consultoría, Electricista, Abogado, Peluquería, etc.)

¿Tienes código CNAE? (625.99, 7411, etc.)"

Validación:
  → Código CNAE determina límites especiales
  → Ciertas actividades tienen normativa específica
```

**Pregunta 1.2:**
```
"¿Tu actividad requiere colegiación profesional?
(ej: Abogado, Arquitecto, Notario)

¿Estás colegiado en 2025?"

SI NO y debería:
  → FLAG: "Actividad colegiada sin colegiación"
  → Impacta sobre validez de gastos
```

**Pregunta 1.3:**
```
"¿Tuviste actividad durante todo el año,
o fue desde [mes] a [mes]?"

Validación:
  SI período < 365 días → Pro-rata límites
  SI cambio de actividad → Separar por período
```

### Bloque 2: Ingresos Brutos

**Pregunta 2.1:**
```
"¿Cuál fue tu facturación total en 2025?
Incluye: todas las facturas emitidas, trabajo en mano, 
operaciones sin factura"

Validación:
  → Debe ser mayor que ingreso neto declarado
  → Comparar contra datos AEAT (si disponibles)
  → Si diferencia > 10% → FLAG
```

**Pregunta 2.2:**
```
"¿Hay ingresos pendientes de cobro a 31/12/2025?
¿Cuánto aproximadamente?"

Validación:
  → Clarificar si usa sistema de tesorería (cash) o 
    devengo (facturas)
  → Importante para ajustes AEAT
```

**Pregunta 2.3:**
```
"¿Tuviste ingresos en especie o trueque?
(ej: cambio de servicios, productos, etc.)

¿A qué valor los estimaste?"

Validación:
  → Ingresos en especie deben valorarse
  → Requieren justificación con tercero
  → Si sin documentación → FLAG
```

### Bloque 3: Gastos Deducibles

**Pregunta 3.1:**
```
"¿Documentaste gastos profesionales en 2025?

Cuéntame el total aproximado de:
- Local/oficina/taller (alquiler, servicios, etc.)
- Suministros y materiales
- Servicios profesionales (asesoría, consultoría)
- Vehículo (% profesional)
- Viajes y desplazamientos
- Personal empleado
- Seguro de responsabilidad
- Formación
- Otras categorías

¿Cuál es el total?"

Validación:
  → Ratio gasto/ingreso esperado: 30-45% en media
  → Si > 60% → FLAG: "Auditoría probable"
  → Si sin documentación → No deducible
```

**Pregunta 3.2:**
```
"¿TIENES FACTURAS Y RECIBOS para cada gasto?
¿Están en tu nombre o en nombre de la empresa?"

SI NO para la mayoría:
  → FLAG: "Gastos sin documentación"
  → No son deducibles
  → Riesgo sanitario

SI SÍ:
  → Validación OK
```

**Pregunta 3.3:**
```
"¿Hay gastos MIXTOS? (personal + profesional)
Ejemplos:
- Vehículo: tú lo usas para ir a casa, 
  pero también para ir con clientes
- Vivienda: tienes habitación oficina
- Teléfono/internet: personal + profesional

¿Qué porcentaje es profesional en cada caso?
¿Tienes documentación de esa proporción?"

Validación:
  → Sin documentación del % → No deducible
  → Si suspicaz (90% profesional en vehículo personal) 
    → FLAG: "Auditoría probable"
```

### Bloque 4: Seguridad Social

**Pregunta 4.1:**
```
"¿Cotizaste a Seguridad Social como autónomo?
¿Base de cotización?
¿Cantidad cotizada en 2025?"

Validación:
  → Cotización aparece como deducción 20%
  → Comparar contra datos SS AEAT
  → Si discrepancia → FLAG
```

---

## INVERSOR (Capital Mobiliario/Patrimonial)

### Bloque 1: Inversiones Actuales

**Pregunta 1.1:**
```
"¿Tienes inversiones en bolsa, fondos, bonos?
Cuéntame:
- Tipo (acciones, ETF, fondos, bonos, criptos)
- Broker/entidad donde estén
- Valor aproximado al final del año

¿Generaron dividendos o intereses?"

Validación:
  → Si no menciona dividendos pero Skill 2 detectó → FLAG
  → Comparar contra datos broker AEAT
```

**Pregunta 1.2:**
```
"¿Recibiste dividendos en 2025?
- Cantidad total
- ¿En cuántos pagos?
- ¿Hubo retención en los dividendos?

¿Tienes los extractos del broker?"

Validación:
  → Retención dividendos debe estar 19-21%
  → Si sin documentación → FLAG
  → Si AEAT la conoce y tú no la declaras → ERROR CRÍTICO
```

**Pregunta 1.3:**
```
"¿Recibiste intereses en 2025?
(de depósitos, bonos, préstamos, cuentas remuneradas)

¿Cantidad y retención?"

Validación:
  → Intereses en bases de ahorro
  → Retención generalmente 19%
```

### Bloque 2: Ganancias y Pérdidas

**Pregunta 2.1:**
```
"¿Vendiste alguna inversión en 2025?
(acciones, fondos, bonos, etc.)

¿Resultó en ganancia o pérdida?
¿Cuánto?
¿Cuánto tiempo tenías la inversión?
(Si > 1 año = largo plazo, < 1 año = corto plazo)"

Validación:
  → Período tenencia determina clasificación
  → Largo vs corto plazo tienen tratamiento diferente
  → Si ganancia > €5.000 → Requiere documentación broker
```

**Pregunta 2.2:**
```
"¿Tienes pérdidas de años anteriores pendientes de compensar?
(de 2023, 2024, etc.)

¿Cuánto pendiente?"

Validación:
  → Pérdidas se pueden arrastrar 15 años
  → Deben compensarse contra ganancias
  → Importante para cálculo correcto base
```

**Pregunta 2.3:**
```
"¿Tienes documentación de estas operaciones?
(extractos broker, confirmaciones de operación, etc.)"

SI NO:
  → FLAG: "Ganancias patrimoniales sin documentación"
  → Riesgo auditoría alto
```

---

## PROPIETARIO INMOBILIARIO

### Bloque 1: Identificación Inmuebles

**Pregunta 1.1:**
```
"¿Eres propietario de inmuebles alquilados?
¿Cuántos inmuebles?"

Para CADA inmueble:
  - Ubicación (municipio, provincia)
  - Tipo (vivienda, local comercial, garaje, etc.)
  - Año de adquisición
  - Valor catastral
  - Renta mensual/anual 2025
  - ¿A quién se alquila? (vivienda personal, negocio)

Validación:
  → Si vivienda habitual + la alquilas → ERROR (incompatibles)
  → Datos catastrales deben coincidir con AEAT
```

### Bloque 2: Rentas Percibidas

**Pregunta 2.1:**
```
"¿Recibiste toda la renta en 2025?
¿Hay rentas impagadas a 31/12/2025?"

Validación:
  → Generalmente se declara por devengo (cuando se debe)
  → No por cobro (cuando se recibe)
  → Si hay impagada > 6 meses → Provisión
```

**Pregunta 2.2:**
```
"¿Hubo cambios en la renta durante el año?
(revisión de precio, cambio de inquilino, etc.)"

SI SÍ:
  → Pedir fechas exactas
  → Calcular pro-rata si aplica
```

### Bloque 3: Gastos Deducibles

**Pregunta 3.1:**
```
"¿Cuáles fueron tus gastos en los inmuebles alquilados?

- IBI (impuesto bienes inmuebles)
- Comunidad de propietarios
- Seguros del inmueble
- Reparaciones/mantenimiento
- Servicios (agua, luz, gas, si pagas)
- Gastos de gestión/administración
- Otros gastos

¿Cuánto en total?
¿Tienes documentación?"

Validación:
  → Base imponible = Renta - Gastos
  → Si gastos > renta → Pérdida (arrastrable 15 años)
  → Si sin documentación → No deducible
```

**Pregunta 3.2:**
```
"¿Incluyes amortización del bien?
(depreciación del inmueble por paso del tiempo)"

SI SÍ:
  → ¿Has calculado correctamente?
  → Generalmente 3% anual
  → Basada en valor adquisición - terreno
```

### Bloque 4: Incompatibilidades

**Pregunta 4.1:**
```
"¿Alguno de estos inmuebles alquilados era antes
tu vivienda habitual?

¿En qué año dejó de serlo?
¿Ya ha pasado el período de 3 años desde que lo alquilaste?"

Validación:
  → Si < 3 años desde que dejó de ser habitual 
    → Limitación en deducción
  → Importante para cálculo de ganancia cuando se venda
```

---

## PREGUNTAS UNIVERSALES (Todos)

### Bloque 1: Donativo

**Pregunta 1.1:**
```
"¿Realizaste donativo a entidad calificada en 2025?
(Organizaciones sin ánimo de lucro, partidos, sindicatos, etc.)

- A qué entidad
- Cuánto
- ¿Tienes el recibo/certificado?"

Validación:
  → Límite: 10% base imponible, máx €150.000
  → Entidad debe estar registrada en AEAT
  → Sin certificado → No deducible
```

### Bloque 2: Eficiencia Energética

**Pregunta 2.1:**
```
"¿Realizaste mejoras en eficiencia energética
en tu vivienda en 2025?

Tipos:
- Renovación ventanas/puertas
- Instalación calefacción/A.C. eficiente
- Aislamiento térmico
- Instalación placas solares
- Bomba de calor
- Sistema ventilación

¿Cuánto gastaste?
¿Tienes proyecto técnico y certificado final?"

Validación:
  → Límite 2025: €4.000
  → Requiere reducción ≥ 30% en consumo
  → Sin certificado → No deducible
  → Proyecto técnico obligatorio
```

### Bloque 3: Artes Escénicas (NEW 2025)

**Pregunta 3.1:**
```
"¿Realizaste aportaciones a entidades de artes escénicas
(teatro, danza, ópera) en 2025?

¿Cantidad?
¿Tienes el recibo?"

Validación:
  → Límite 2025: €1.500
  → Entidad debe estar registrada
  → Sin recibo → No deducible
```

---

## PATRONES DE RESPUESTA SOSPECHOSOS

| Patrón | Detección | Acción |
|--------|-----------|--------|
| Gasto/ingreso >60% | Ratio muy alto | FLAG: "Auditoría probable" |
| Gastos sin documentación | Usuario no tiene facturas | FLAG: "No deducible" |
| Cambios muy frecuentes | Múltiples cambios año | FLAG: "Variabilidad" |
| Dividendos no recordados | AEAT los conoce, usuario no | FLAG: "ERROR CRÍTICO" |
| Gastos redondos | €1.000, €5.000, exactos | FLAG: "Estimación, no real" |
| Múltiples secciones 0 | No hay nada declarado | FLAG: "Declaración vacía" |
| Deducción al límite exacto | €9.015 exacto para vivienda | FLAG: "Ajustado a límite" |

---

*Preguntas contextualizadas vigentes para año fiscal 2025.*
