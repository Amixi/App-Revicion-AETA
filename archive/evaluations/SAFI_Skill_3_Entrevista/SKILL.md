---
name: SAFI_Skill_3_Entrevista_Protocolo
description: Protocolo de entrevista estructurada para completar información del declarante. Usa este skill cuando tengas un borrador parseado (JSON de Skill 2) e información del NIF/año fiscal del declarante. El skill formula preguntas contextualizadas según tipo de contribuyente (asalariado, autónomo, inversor), recopila datos sobre cambios de vida, ingresos no declarados, gastos deducibles documentados, y deducciones pendientes. Mantiene conversación guiada pero natural, valida coherencia de respuestas, y genera estructura JSON de "información adicional" que completa lagunas detectadas por Skill 2. Proporciona al final resumen de datos recopilados listo para análisis normativo en Skill 1.
compatibility: Requiere acceso a Skill 2 JSON normalizado, referencias sobre perfil demográfico y preguntas contextualizadas
---

# Skill 3: Protocolo de Entrevista Estructurada

## Propósito

Este skill actúa como el **asistente de entrevista** del sistema SAFI. Su responsabilidad es:

1. **Identificar** lagunas de información en el borrador parseado
2. **Formular** preguntas contextualizadas según perfil del declarante
3. **Recopilar** información adicional sobre cambios vitales y oportunidades
4. **Validar** coherencia interna de respuestas
5. **Estructurar** datos en JSON normalizado para Skill 1

## Flujo de Entrevista

### Fase 1: Identificación de Perfil (Paso 1-3)

**Entrada**: JSON normalizado de Skill 2 + NIF + año fiscal

```json
{
  "entrada_skill2": {
    "nif": "12345678A",
    "año_fiscal": 2025,
    "tipo_declarante_detectado": "asalariado_simple"
  }
}
```

**Paso 1: Validar Identidad y Contexto**
```
1. Confirmar NIF y año fiscal con declarante
2. Detectar cambios de residencia (dentro/fuera España)
3. Identificar si es primera declaración del año
4. Detectar cambios maritales o de estructura familiar
```

**Paso 2: Clasificar Tipo de Contribuyente**

Basándose en Skill 2, clasificar como:
- **Asalariado Simple**: Solo rendimientos trabajo, ≤1 empleador
- **Asalariado Múltiple**: Rendimientos trabajo, >1 empleador
- **Autónomo**: Rendimientos actividad económica
- **Profesional Independiente**: Actividad profesional regulada
- **Inversor**: Capital mobiliario, ganancias patrimoniales
- **Propietario Inmobiliario**: Rentas de capital inmobiliario
- **Combinado**: 2+ categorías simultáneas

**Paso 3: Detectar Lagunas Críticas**

```
Para cada módulo de Skill 2:
  SI módulo.datos_completos = false ENTONCES
    Marcar como laguna crítica
    Añadir a lista de preguntas prioritarias
```

---

### Fase 2: Preguntas Contextualizadas (Paso 4-15)

Formular preguntas en orden de prioridad según tipo de contribuyente. **Nunca** hacer todas simultáneamente — una por una, esperando respuesta clara.

#### 2A: Preguntas para Asalariado Simple

**Pregunta 4: Empleadores**
```
"¿Tuviste un solo empleador en 2025, o más de uno?
Si más de uno, ¿cuántos y en qué periodos?"

Validación:
- Si responde >1 empleador → reclasificar a "Asalariado Múltiple"
- Comparar contra Skill 2: ¿coincide con datos AEAT?
```

**Pregunta 5: Cambios de Situación**
```
"¿Experimentaste cambios significativos durante 2025?
- Cambio de empleo
- Período de desempleo
- Incapacidad laboral
- Excedencia
- Otros"

Validación:
- Si desempleo → verificar si hay subsidio
- Si incapacidad → verificar si hay pensión
- Impacta sobre retenciones esperadas
```

**Pregunta 6: Retenciones**
```
"¿Recibiste toda la información de retenciones de tu empleador?
¿Te parece correcta la cantidad retenida (€[monto])?
¿Hubo cambios a mitad de año en el porcentaje retenido?"

Validación:
- Comparar respuesta contra cálculo esperado (19-25%)
- Si diferencia >10% → FLAG para revisión con empleador
- Detectar cambios en categoría profesional
```

**Pregunta 7: Vivienda Habitual**
```
"¿Declararás deducción por vivienda habitual?
¿Tiene hipoteca, o solo gastos de servicios?
¿Cuánto gastaste en 2025 (intereses, IBI, servicios)?"

Validación:
- Si >€9.015 → advertencia límite
- Si no hay documentación → flag
- Si vivienda cambió de año → validar período
```

---

#### 2B: Preguntas para Asalariado Múltiple

**Pregunta 8: Empleadores Adicionales**
```
"Detectamos múltiples empleadores. Para cada uno:
- Nombre/CIF empresa
- Período de trabajo (fechas inicio/fin)
- Ingresos aproximados
- Retenciones practicadas

¿Hay datos que AEAT no haya comunicado?"

Validación:
- Suma de ingresos debe coincidir con total Skill 2
- Suma de retenciones debe estar en rango esperado
- Detectar ausencia de comunicación de algún empleador
```

**Pregunta 9: Transiciones Laborales**
```
"¿Hubo desempleo, preaviso, o período sin ingreso entre empleos?
¿Recibiste subsidio de desempleo?
¿Cuántos días trabajaste en cada empleo?"

Validación:
- Calcular pro-rata esperado
- Validar si retenciones se ajustan al período
```

---

#### 2C: Preguntas para Autónomo

**Pregunta 10: Actividad Económica**
```
"¿Cuál es tu actividad principal (código CNAE)?
¿Requiere colegiación profesional?
¿Tuviste actividad durante todo el año o solo parte?"

Validación:
- Verificar si actividad tiene límites especiales
- Detectar si requiere validación por colegio profesional
```

**Pregunta 11: Ingresos Netos**
```
"¿Cuál fue tu facturación total en 2025?
¿Recibiste todos los ingresos o hay pendientes cobro?
¿Hay ingresos en especie o trueque?"

Validación:
- Comparar contra datos AEAT (impagos terceros)
- Detectar operaciones sin documentación
```

**Pregunta 12: Gastos Deducibles**
```
"¿Documentaste gastos profesionales?
Categorías principales:
- Local/oficina/taller
- Suministros y materiales
- Servicios profesionales
- Vehículo (% profesional vs personal)
- Viajes y desplazamientos
- Otros

¿Tienes facturas/recibos para todos?"

Validación:
- Si gasto/ingreso >45% → FLAG auditoría
- Si sin documentación → no deducible
- Detectar gastos mixtos sin proporción clara
```

**Pregunta 13: Trabajadores y Seguridad Social**
```
"¿Empleaste trabajadores durante 2025?
¿Cotizaste a Seguridad Social?
¿Cantidad de cotización?"

Validación:
- Comparar contra datos SS AEAT
- Impacta sobre deducción actividad económica
```

---

#### 2D: Preguntas para Inversor

**Pregunta 14: Capital Mobiliario**
```
"¿Tuviste inversiones en 2025?
- Acciones / ETFs
- Fondos de inversión
- Bonos / Renta fija
- Criptomonedas
- Derivados

¿Percibiste dividendos o intereses?
¿Tienes documentación de broker/banco?"

Validación:
- Comparar contra datos AEAT de broker
- Si hay dividendos no declarados → ERROR CRÍTICO
- Verificar retenciones practicadas (19-21%)
```

**Pregunta 15: Ganancias/Pérdidas Patrimoniales**
```
"¿Vendiste inversiones en 2025?
- Acciones
- Inmuebles
- Otros activos

¿Resultó en ganancia o pérdida?
¿Cuánto tiempo tenías el activo (>1 año)?"

Validación:
- Si ganancia → documentar con extracto broker/notario
- Si pérdida → verificar años anteriores con pérdidas sin compensar
- Clasificar como largo vs corto plazo
- Detectar ganancias que AEAT conoce no declaradas
```

---

#### 2E: Preguntas para Propietario Inmobiliario

**Pregunta 16: Inmuebles Alquilados**
```
"¿Eres propietario de inmuebles alquilados?
Para cada uno:
- Ubicación
- Precio de compra / valor catastral
- Año de adquisición
- Renta anual recibida
- ¿Es renta a vivienda o negocio?"

Validación:
- Si renta vivienda + deducción vivienda propia → ERROR (incompatibles)
- Comparar contra datos AEAT de terceros
```

**Pregunta 17: Gastos de Inmueble**
```
"¿Cuáles fueron tus gastos en el inmueble alquilado?
- IBI
- Comunidad de propietarios
- Seguros
- Reparaciones/mantenimiento
- Gastos administración

¿Tienes documentación?"

Validación:
- Base imponible = Renta - Gastos
- Si gastos >renta → pérdida (arrastrable)
```

---

### Fase 3: Preguntas Universales (Paso 18-20)

Aplicables a **todos** los declarantes:

**Pregunta 18: Deducciones Adicionales**
```
"¿Realizaste algún donativo a entidad calificada en 2025?
¿Cantidad?
¿Tienes el recibo/certificado?"

Validación:
- Límite: 10% base imponible, máx €150.000
- Requiere entidad registrada AEAT
```

**Pregunta 19: Eficiencia Energética**
```
"¿Realizaste mejoras en eficiencia energética en tu vivienda?
- Renovación ventanas
- Instalación calefacción/refrigeración
- Aislamiento térmico
- Instalación energías renovables

¿Documentaste con proyecto técnico y certificado final?"

Validación:
- Límite 2025: €4.000
- Requiere reducción ≥30% consumo
- Requiere documentación completa
```

**Pregunta 20: Validación Final**
```
"Antes de proceder al análisis normativo, ¿hay algo 
que hayas omitido o que quieras aclarar?
¿Hay cambios significativos en tu situación que 
no te preguntamos?"

Abierta para capturar excepciones.
```

---

## Formato de Respuesta

SIEMPRE devuelve JSON estructurado normalizado:

```json
{
  "sesion_entrevista": {
    "nif": "12345678A",
    "año_fiscal": 2025,
    "tipo_contribuyente_clasificado": "asalariado_simple",
    "fecha_entrevista": "2026-04-12T15:30:00Z",
    "preguntas_formuladas": 7
  },
  
  "datos_recopilados": {
    "identidad": {
      "residencia": "España",
      "primera_declaracion_anio": false,
      "cambios_maritales": false,
      "cambios_residencia": false
    },
    
    "rendimientos_trabajo": {
      "cantidad_empleadores": 1,
      "empleadores": [
        {
          "nombre": "Empresa XYZ SL",
          "cif": "B12345678",
          "periodo": "01/01/2025 - 31/12/2025",
          "ingresos": 42500.00,
          "retenciones": 8925.00,
          "categoria_profesional": "empleado_general",
          "cambios_midyear": false
        }
      ],
      "desempleado_periodos": [],
      "subsidio_desempleo": false,
      "incapacidad_periodos": [],
      "vivienda_habitual": {
        "deduccion_solicitada": true,
        "tipo_gastos": ["intereses_hipoteca", "ib", "servicios"],
        "cantidad_total": 400.00,
        "documentacion_completa": true,
        "excede_limite": false
      }
    },
    
    "capital_mobiliario": {
      "tiene_inversiones": false,
      "dividendos": 0.00,
      "intereses": 0.00,
      "retenciones_capital": 0.00
    },
    
    "ganancias_patrimoniales": {
      "ganancias_largo_plazo": 0.00,
      "ganancias_corto_plazo": 0.00,
      "perdidas_largo_plazo": 0.00,
      "perdidas_corto_plazo": 0.00,
      "documentacion_broker": false
    },
    
    "deducciones": {
      "donativo": {
        "cantidad": 0.00,
        "entidad_calificada": null,
        "documentacion": false
      },
      "eficiencia_energetica": {
        "cantidad": 0.00,
        "tipo_mejora": null,
        "certificado_final": false
      },
      "otras": {
        "descripcion": null,
        "cantidad": 0.00
      }
    },
    
    "cambios_significativos": {
      "cambio_empleo": false,
      "cambio_residencia": false,
      "cambio_marital": false,
      "nuevas_inversiones": false,
      "nuevos_inmuebles": false
    }
  },
  
  "validaciones_entrevista": {
    "coherencia_respuestas": true,
    "lagunas_detectadas": [],
    "inconsistencias": [],
    "flags_para_skill1": []
  },
  
  "resumen_entrevista": "Asalariado simple con situación estable. Un empleador durante todo el año. Deducción vivienda habitual documentada y dentro límite. Sin inversiones ni rentas adicionales. Datos coherentes con borrador AEAT. Listo para análisis normativo.",
  
  "proximo_paso": "Pasar a Skill 1 (Marco Legal Normativo) para validación contra normativa IRPF 2025 y cálculo de riesgo fiscal"
}
```

---

## Estrategias de Conversación

### Mantener Naturales las Preguntas

❌ No hagas: "Pregunta 4, sección A, subtema 1..."
✅ Sí haz: "Cuéntame, ¿trabajaste con un solo empleador durante todo el año?"

### Contextualizar Según Respuestas

Si responde "Sí, dos empleadores", adapta:
- Salta preguntas genéricas asalariado simple
- Añade preguntas específicas para múltiples empleadores
- Reajusta árbol de decisión

### Validar Sobre la Marcha

```
Usuario responde: "Gané €15.000 en gastos"
Tu: "Veo. ¿Tienes facturas para documentar esos €15.000?"
[validar]
Tu: "Perfecto, eso es importante para la deducción"
```

### Detectar Mentiras/Inconsistencias

```
Usuario dice: "Sin inversiones"
Pero Skill 2 detectó: "Casilla0020 (Dividendos): €2.000"

Pregunta de seguimiento suave:
"En el borrador detectamos €2.000 en dividendos.
¿Es posible que hayas recibido dividendos y no los hayas considerado
como inversión, o fue un error en el borrador?"

NO confrontación, sino aclaración amable.
```

---

## Tratamiento de Casos Especiales

### Caso 1: Declarante No Responde Pregunta

```
"¿Tuviste múltiples empleadores?"
Respuesta: "No sé"

Acción:
1. "Sin problema. ¿Puedes revisar tu último talón de paga?"
2. "En el borrador detectamos datos de 1 empleador, ¿te parece correcto?"
3. Si aún duda: "Lo dejaremos como 'información incompleta' 
   y Skill 1 lo marcará para revisión con el empleador"
```

### Caso 2: Datos Contradictorios

```
Usuario: "Pagué €12.000 en vivienda"
Skill 2: "Detecta límite €9.015"

Acción:
1. "Perfecto, €12.000 en gastos de vivienda"
2. "Nota importante: el límite fiscal es €9.015 en 2025"
3. "Skill 1 lo ajustará al límite. ¿Queremos revisar los gastos
   para asegurarnos de que la cantidad es correcta?"
```

### Caso 3: Declarante Miente Deliberadamente

```
Usuario omite rentas que AEAT conoce
(Skill 2 ya detectó comparación AEAT)

Acción:
1. NO confrontar durante entrevista
2. Documentar en JSON: "usuario no declaró, AEAT la conoce"
3. Skill 1 lo marcará como ERROR CRÍTICO
4. Recomendación para asesor: escalada obligatoria
```

---

## Referencias Contexto

Lee `references/preguntas_contextualizadas.md` para:
- 50+ ejemplos de preguntas por tipo contribuyente
- Árboles de decisión completos
- Variaciones según edad, estado civil, ubicación
- Patrones de respuesta sospechosos

Lee `references/validaciones_entrevista.md` para:
- Checklist de coherencia por cada módulo
- Casos de inconsistencia conocida
- Cómo validar documentación declarada

Lee `references/perfil_demografico.md` para:
- Benchmark de respuestas típicas
- Detectar respuestas fuera de rango esperado
- Factores de riesgo por perfil

---

## Casos de Uso

### Caso 1: Usuario Ciudadano Sube Borrador XML
```
INPUT: Borrador AEAT XML (Skill 2 ya parseado)
PROCESO: 
1. Identificar que es asalariado simple
2. Formular 7 preguntas prioritarias
3. Recopilar información adicional
OUTPUT: JSON estructura, listo para Skill 1
```

### Caso 2: Asesor Revisa Cliente Complejo
```
INPUT: JSON Skill 2 con múltiples módulos
PROCESO:
1. Clasificar como "Combinado" (trabajo + inversión + inmueble)
2. Formular 20 preguntas contextualizadas
3. Validar documentación
OUTPUT: JSON detallado, información completa para análisis
```

### Caso 3: Detecta Inconsistencia AEAT
```
INPUT: Skill 2 detectó "Usuario no declara, AEAT la conoce"
PROCESO:
1. Pregunta suave: "¿Hay algo que no incluyas en declaración?"
2. Si omite intencionalmente → documentar
3. Si olvido → sugerir inclusión
OUTPUT: JSON con flag crítico para Skill 1
```

---

## Próximo Paso

Las respuestas de este skill alimentan directamente a **Skill 1 (Marco Legal)** con información completa para análisis normativo y cálculo de riesgo fiscal definitivo.

Para optimizaciones de cambios, consulta **Skill 4 (Analizador de Cambios)**.
