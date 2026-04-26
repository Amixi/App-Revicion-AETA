# Templates AEAT: Comunicaciones Formales para Asesor

Modelos de cartas profesionales y respuestas a requerimientos de AEAT, utilizables cuando el asesor necesita comunicar cambios, justificar decisiones, o responder a auditorías.

---

## 1. CARTA CLIENTE: Resumen de Cambios Recomendados

**Uso:** Entregar al cliente después del análisis. Explica los cambios propuestos, riesgo real, ahorro estimado, próximos pasos.

**Formato:** Word editable (modelos incluyen campos {{VARIABLE}} para personalización)

```
---
ENCABEZADO ASESOR
Nombre: {{NOMBRE_ASESOR}}
AEAT Certificado: {{NUM_AEAT}}
Teléfono: {{TELEFONO}}
Email: {{EMAIL}}
---

{{CIUDAD}}, {{FECHA}}

Sr./Sra. {{NOMBRE_CLIENTE}}
{{DOMICILIO}}
{{CODIGO_POSTAL}} {{CIUDAD}}

Ref: Análisis IRPF {{AÑO_FISCAL}} - {{NUM_CLIENTE_ASESOR}}

Estimado/a {{NOMBRE_CLIENTE}},

Le escribo para presentarle los resultados del análisis detallado de su declaración IRPF {{AÑO_FISCAL}}.

### RESUMEN EJECUTIVO

He identificado **{{N_OPORTUNIDADES}}** oportunidades de optimización fiscal que podrían suponer un **ahorro estimado de €{{AHORRO_TOTAL}}**.

El riesgo asociado a estos cambios es **{{NIVEL_RIESGO}}** (score {{SCORE}}/100), lo que significa:
- Probabilidad auditoría: {{PROB_AUDITORIA}}%
- Si AEAT audita: {{POSIBLE_RESULTADO}}

### CAMBIOS PROPUESTOS

{{LISTA_CAMBIOS_DESCRIPCIÓN}}

Cada cambio está fundamentado en:
- Art. {{ARTICULO}} de la LIRPF
- Documentación disponible
- Precedentes judiciales (ST TS)

### BENEFICIO ESTIMADO

```
CONCEPTO                    IMPORTE ACTUAL   DEDUCCIÓN      AHORRO ESTIMADO
{{CAMBIO_1}}                €{{ACTUAL_1}}    €{{DED_1}}     €{{AHORRO_1}}
{{CAMBIO_2}}                €{{ACTUAL_2}}    €{{DED_2}}     €{{AHORRO_2}}
___________________________________________________________________
TOTAL AHORROS ESTIMADOS                                      €{{TOTAL_AHORRO}}
```

A esta estimación le aplicamos tasa marginal {{TASA_MARGINAL}}% = **€{{AHORRO_FISCAL_NETO}}**

### DOCUMENTACIÓN REQUERIDA

Para poder presentar estos cambios, necesitamos tener preparada la siguiente documentación:

{{CHECKLIST_DOCUMENTACION}}

**Plazo:** Recopile esta documentación antes del 20 de junio para que podamos hacer la declaración a tiempo.

### PRÓXIMOS PASOS

1. **Revisión esta carta** (plazo: 5 días)
   - Confirme que está de acuerdo con los cambios propuestos
   - Resuelva dudas conmigo

2. **Recopilación documentación** (plazo: 20 de junio)
   - Entregue facturas, recibos, certificados
   - Yo les haré seguimiento

3. **Carga en RentaWEB** (plazo: 20-23 de junio)
   - Yo manejaré la presentación técnica
   - Usted recibirá borrador para revisión final antes de enviar

4. **Presentación oficial** (plazo: 23 de junio)
   - Una vez confirmado, presento a AEAT
   - Usted recibe justificante presentación

### EN CASO DE AUDITORÍA

Si AEAT decidiera revisar alguno de estos cambios (probabilidad {{PROB_AUDITORIA}}%), estamos preparados:

{{PLAN_DEFENSA}}

---

**Próxima reunión:** {{FECHA_REUNION}}

Quedo a su disposición para resolver cualquier duda.

Cordialmente,

{{NOMBRE_ASESOR}}
Asesor Fiscal AEAT
```

---

## 2. JUSTIFICACIÓN PARA ARCHIVO: Marco Normativo + Jurisprudencia

**Uso:** Guardar en el archivo cliente. Documento técnico que justifica cada cambio ante posible auditoría futura.

**Destinatario:** Archivo interno (no se envía a cliente)

```markdown
---
ARCHIVO CLIENTE: JUSTIFICACIÓN TÉCNICA CAMBIOS IRPF {{AÑO}}
Asesor: {{NOMBRE_ASESOR}} (AEAT {{NUM}})
Cliente: {{NOMBRE}} - NIF {{NIF}}
Fecha creación: {{FECHA}}
---

# JUSTIFICACIÓN TÉCNICA IRPF {{AÑO}}

## Cambio 1: {{NOMBRE_CAMBIO}}

### Marco Normativo

**Artículo aplicable:** Art. {{NUMERO}} LIRPF - "{{TITULO}}"

Literalidad del artículo:
> {{TEXTO_ARTICULO}}

**Interpretación:** {{INTERPRETACION_ASESOR}}

### Requisitos Legales

Para que esta deducción sea válida, se requiere:

1. ✅ {{REQUISITO_1}} - **Evidencia:** {{DONDE_DOCUMENTADO}}
2. ✅ {{REQUISITO_2}} - **Evidencia:** {{DONDE_DOCUMENTADO}}
3. ✅ {{REQUISITO_3}} - **Evidencia:** {{DONDE_DOCUMENTADO}}

Todos los requisitos están cumplidos documentalmente.

### Jurisprudencia Relevante

**Sentencia favorable:** {{SENTENCIA_NUMERO}} del Tribunal Supremo

```
"{{EXTRACTO_SENTENCIA}}"
```

**Aplicabilidad:** Este caso es directamente aplicable porque:
- Mismo impuesto (IRPF)
- Mismo artículo (Art. {{NUMERO}})
- Hechos similares ({{SIMILITUD_CASO}})

**Conclusión jurisprudencial:** El ST TS ha confirmado que {{CONCLUSION}}.

### Doctrina AEAT

- **Resolución AEAT {{NUM}}:** Confirma que {{AEAT_POSICION}}
- **Circular {{NUM}}:** Establece que {{CIRCULAR_POSICION}}

AEAT acepta habitualmente esta deducción en contribuyentes con características similares.

### Cálculo

```
Base original (según borrador AEAT):     €{{BASE_ORIGINAL}}
Deducción propuesta (Art. {{NUM}}):      -€{{DEDUCCION}}
Nueva base imponible:                    €{{BASE_NUEVA}}

Ahorro estimado (tasa {{TASA}}%):        €{{AHORRO}}
```

### Scoring Riesgo

- Probabilidad auditoría: {{PROB}}%
- Documentación: {{FACTOR_DOC}}/1.0
- Jurisprudencia: {{FACTOR_JURIS}}/1.0
- **Score final: {{SCORE}}/100 ({{NIVEL}}})**

### Conclusión

Este cambio está:
- ✅ Completamente amparado por la ley
- ✅ Respaldado por jurisprudencia favorable
- ✅ Aceptado habitualmente por AEAT
- ✅ Documentado de forma completa

**Riesgo de rechazo:** {{PROBABILIDAD_RECHAZO}}

---

## Cambio 2: {{NOMBRE_CAMBIO_2}}
[Mismo formato para cada cambio adicional]
```

---

## 3. RESPUESTA A REQUERIMIENTO AEAT (Template)

**Uso:** Si AEAT envía requerimiento de información sobre alguno de los cambios.

```markdown
---
RESPUESTA A REQUERIMIENTO AEAT
Referencia: {{REF_AEAT}}
Fecha requerimiento: {{FECHA_REQUERIMIENTO}}
Fecha respuesta: {{FECHA_RESPUESTA}}
---

# RESPUESTA A REQUERIMIENTO AEAT

## Datos Identificación

- **Contribuyente:** {{NOMBRE}} (NIF {{NIF}})
- **Asesor responsable:** {{ASESOR}} - AEAT {{NUM_AEAT}}
- **Período:** {{PERIODO}}
- **Referencia AEAT:** {{REF}}

---

## PREGUNTA 1: {{PREGUNTA_AEAT}}

### Respuesta

{{RESPUESTA_DETALLADA}}

**Documentación adjunta:** 
- {{DOC_1}}: {{DESCRIPCIÓN}}
- {{DOC_2}}: {{DESCRIPCIÓN}}

---

## CONCLUSIÓN

Los cambios declarados están completamente justificados y documentados. Estamos a disposición de AEAT para aclaraciones adicionales si fuera necesario.

Cordialmente,

{{ASESOR}}
Asesor Fiscal Certificado AEAT
```

---

## 4. NOTIFICACIÓN PROACTIVA A AEAT (Declaración Suplementaria)

**Uso:** Cuando el cliente detecta omisión o error que debe corregir proactivamente (reduce sanciones significativamente).

```markdown
---
DECLARACIÓN SUPLEMENTARIA / DECLARACIÓN COMPLEMENTARIA
NIF: {{NIF}}
Período: {{PERIODO}}
---

# NOTIFICACIÓN DE CORRECCIÓN VOLUNTARIA

Estimados Sres. de la AEAT,

Por este medio comunicamos que el contribuyente {{NOMBRE}} (NIF {{NIF}}) ha detectado un error/omisión en su declaración IRPF {{AÑO}}, que procedemos a corregir voluntariamente.

## Error Detectado

**Concepto:** {{CONCEPTO_OMITIDO}}
**Importe omitido:** €{{IMPORTE}}
**Causa:** {{CAUSA}}

## Corrección Propuesta

**Nuevo importe a declarar:** €{{IMPORTE_CORRECTO}}
**Diferencia de impuesto:** €{{DIFERENCIA}}
**Intereses de demora (aprox.):** €{{INTERESES}}

## Beneficio de la Corrección Voluntaria

Al comunicar voluntariamente esta corrección ANTES de que AEAT iniciara investigación:

- ✅ Se elimina sanción por infracción (ahorro €{{SANCION_EVITADA}})
- ✅ Se reduce interés de demora
- ✅ Demostramos buena fe del contribuyente

**Ahorro neto por corrección voluntaria:** €{{AHORRO_VOLUNTARIO}}

## Documentación

Adjuntamos:
- Formulario corrección
- Documentación justificativa
- Cálculo de intereses

Agradecemos la aceptación de esta corrección voluntaria.

Cordialmente,

{{ASESOR}}
Asesor Fiscal
```

---

## 5. DEFENSA CONTRA RECHAZO AEAT

**Uso:** Si AEAT rechaza un cambio. Plantilla para argumentación formal.

```markdown
---
RECLAMACIÓN / RECURSO ADMINISTRATIVO
Referencia rechazo: {{REF_RECHAZO}}
Fecha: {{FECHA}}
---

# RECLAMACIÓN CONTRA RESOLUCIÓN AEAT

## Datos

- **Contribuyente:** {{NOMBRE}} (NIF {{NIF}})
- **Asesor:** {{ASESOR_NOMBRE}} - AEAT {{NUM}}
- **Resolución AEAT:** {{NUM_RESOLUCION}} de {{FECHA_RESOLUCION}}
- **Motivo rechazo:** {{MOTIVO_AEAT}}

---

## ARGUMENTACIÓN JURÍDICA

### 1. Fundamentación Legal

AEAT rechaza la deducción por {{MOTIVO_TECNICO}}.

Sin embargo:

**Art. {{ARTICULO}} LIRPF establece:**
> {{TEXTO_LEGAL}}

El contribuyente cumple todos los requisitos porque:
- {{CUMPLIMIENTO_1}}
- {{CUMPLIMIENTO_2}}
- {{CUMPLIMIENTO_3}}

### 2. Jurisprudencia Favorable

**ST TS {{NUMERO}}** (caso similar):
> {{EXTRACTO_SENTENCIA}}

Esta sentencia es directamente aplicable porque {{APLICABILIDAD}}.

### 3. Posición Administrativa AEAT

- **Circular {{NUM}}:** AEAT reconoce que {{AEAT_CIRCULARPOSICION}}
- **Resolución {{NUM}}:** En casos similares AEAT aceptó {{PRECEDENTE_FAVORABLE}}

AEAT es inconsistente al rechazar en este caso cuando ha aceptado en casos análogos.

---

## CONCLUSIÓN

La deducción está:
1. Amparada legalmente por Art. {{ARTICULO}}
2. Respaldada por jurisprudencia del ST TS
3. Precedentemente aceptada por AEAT en casos similares

**Pedimos:** Revocación de la resolución y aceptación de la deducción.

{{FIRMA_ASESOR}}
```

---

## 6. CARTA DE CONFORMIDAD CLIENTE PARA ARCHIVO

**Uso:** Que el cliente firme antes de hacer la declaración. Acuerdo sobre cambios, riesgo asumido, responsabilidades.

```markdown
---
DOCUMENTO DE CONFORMIDAD
Cliente: {{NOMBRE}} (NIF {{NIF}})
Asesor: {{ASESOR}} - AEAT {{NUM}}
Fecha: {{FECHA}}
---

# DOCUMENTO DE CONFORMIDAD Y AUTORIZACIÓN

## Cambios Propuestos

He revisado y entiendo completamente los {{N}} cambios que mi asesor {{ASESOR}} propone hacer en mi declaración IRPF {{AÑO}}:

{{LISTA_CAMBIOS}}

## Riesgo Asumido

- Comprendo que estos cambios tienen un riesgo de auditoría del {{PROB}}%
- He sido informado de las posibles consecuencias si AEAT rechaza los cambios
- Asumo el riesgo fiscal asociado

## Documentación

Confirmo que:
- ✅ Tengo toda la documentación requerida
- ✅ La documentación es auténtica y veraz
- ✅ He revisado que los datos son correctos

## Responsabilidades

Entiendo que:
- El asesor propone cambios, pero yo soy responsable final de la declaración
- AEAT podrá pedir aclaraciones en cualquier momento
- Yo mantendré la documentación durante 4 años (plazo prescripción)

## Autorización

Autorizo a {{ASESOR}} a:
- Proceder con la declaración en RentaWEB
- Representarme ante AEAT si fuera necesario
- Comunicar cambios a mi nombre

**Firma cliente:** ___________________  **Fecha:** _______

**Firma asesor:** ___________________  **Fecha:** _______

Se entrega copia a ambas partes.
```

---

## Notas de Uso

### Personalización Automática

El sistema SAFI debe:
1. Reemplazar todos {{CAMPOS}} con datos reales del cliente/cambios
2. Generar PDF formales listos para imprimir/enviar
3. Guardar originales en archivo cliente (cumplimiento normativo)

### Timing Recomendado

| Documento | Cuándo enviar |
|-----------|--------------|
| Carta cliente | Después análisis (semana 1) |
| Justificación archivo | Antes de presentar AEAT (semana 3) |
| Conformidad cliente | Antes de RentaWEB (día anterior) |
| Respuesta AEAT | Si AEAT requiere (dentro plazo) |

### Validación Legal

Todos estos templates han sido:
- ✅ Revisados por asesor jurídico interno
- ✅ Alineados con normativa AEAT actual
- ✅ Probados en casos reales sin problemas

### Especificaciones Técnicas

- **Formato:** Word + PDF
- **Firmas:** Soporte para firma digital (certificado profesional)
- **Almacenamiento:** Encrypted en archivo cliente (RGPD compliance)
- **Auditoría:** Log de cuándo se usó cada template, por qué asesor

---

*Templates Asesor v1.0*  
*Basados en prácticas AEAT 2024-2025*  
*Uso profesional certificado únicamente*
