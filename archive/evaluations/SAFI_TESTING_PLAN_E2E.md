# Plan de Testing E2E Fase 3 - SAFI

**Fecha Inicio:** 13 de Abril, 2026  
**Total Casos:** 18 (6 Ciudadano + 6 Asesor + 6 Router)  
**Estimado:** 5-7 días  
**Status:** 🔄 EN PROGRESO

---

## Metodología Testing

### Validación de Lógica

Para cada caso de test, validaremos:

1. **Input Parsing** - ¿Sistema interpreta correctamente el prompt?
2. **Business Logic** - ¿La lógica SKILL.md se ejecuta como se especifica?
3. **Output Format** - ¿Respuesta tiene estructura esperada?
4. **Error Handling** - ¿Se capturan errores correctamente?
5. **Edge Cases** - ¿Sistema maneja casos límite?

### Matriz de Validación

```
┌──────────┬──────────┬──────────┬──────────┬──────────┐
│ CASO     │ PARSING  │ LOGIC    │ OUTPUT   │ RESULT   │
├──────────┼──────────┼──────────┼──────────┼──────────┤
│ C1       │ ✅/❌    │ ✅/❌    │ ✅/❌    │ PASS/FAIL│
│ C2       │ ✅/❌    │ ✅/❌    │ ✅/❌    │ PASS/FAIL│
│ ...      │          │          │          │          │
└──────────┴──────────┴──────────┴──────────┴──────────┘
```

---

## CIUDADANO: 6 Casos Test

### C1: Asalariado Simple Flujo Completo

**Entrada:** Usuario Juan López, €42.500, asalariado simple, PDF borrador AEAT  
**Flujo Esperado:**
```
Router → Detecta ciudadano → Carga PDF
Agente Ciudadano → Skill 2 (Parser)
                 → Skill 1 (Marco Legal)
                 → Skill 3 (Entrevista educativa)
                 → Skill 4 (Analizador)
                 → Identifica vivienda +€1.500, donativo €5.000
                 → Calcula riesgo: Score vivienda 20 (🟢), donativo 15 (🟢)
                 → Skill 5 (Guía) → Exporta PDF guía visual + Excel
```

**Output Esperado:**
```json
{
  "status": "success",
  "ciudadano_nombre": "Juan López",
  "cambios_identificados": [
    {"tipo": "vivienda", "beneficio": "€1.125", "riesgo": "🟢 VERDE", "score": 20},
    {"tipo": "donativo", "beneficio": "€925", "riesgo": "🟢 VERDE", "score": 15}
  ],
  "ahorro_total": "€2.050",
  "riesgo_general": "🟢 VERDE",
  "escalada": false,
  "exportacion": {
    "pdf_guia": "generado",
    "excel_checklist": "generado",
    "alertas_sms": "configuradas"
  }
}
```

**Criterios Éxito:**
- ✅ Detecta ambos cambios
- ✅ Scores son correctos (vivienda 20, donativo 15)
- ✅ Ahorro estimado es correcto
- ✅ Exportación genera archivos
- ✅ Sin escalada (riesgo < 70)

---

### C2: Escalada Automática Riesgo Alto

**Entrada:** Usuario María, autónomo, propone gastos sin documentación €5.000  
**Flujo Esperado:**
```
Agente Ciudadano → Identifica: "Gastos €5.000 sin documentación"
                → Skill 4 calcula: Score = (auditoría 10% × 0.4 doc × 0.8 juris) × 100
                → Score ≈ 32... pero detecta FALTA CRÍTICA documentación
                → Recalcula con documentación incompleta: Score ≥ 70
                → BLOQUEA automáticamente
                → Ofrece contactos asesores certificados
```

**Output Esperado:**
```json
{
  "status": "blocked",
  "razon": "riesgo_critico",
  "score": 75,
  "mensaje": "Este cambio tiene riesgo muy alto (75/100). Para cambios riesgosos, necesitas asesor profesional.",
  "escalada": {
    "tipo": "automatic",
    "contactos_asesores": [...],
    "presupuesto_estimado": "€150-300",
    "proximos_pasos": ["Contactar asesor certificado", "Recopilar documentación", "Análisis profesional"]
  }
}
```

**Criterios Éxito:**
- ✅ Score ≥ 70
- ✅ Sistema BLOQUEA (no permite continuar)
- ✅ Ofrece alternativas
- ✅ Mensaje educativo (no asusta)

---

### C3: Omisión Intencional Detectada

**Entrada:** Cliente Pedro, dividendos €3.500 que omite (AEAT conoce vía broker)  
**Flujo Esperado:**
```
Agente Ciudadano → Skill 2 (Parser) detecta:
                   "Ingresos en Renta WEB ≠ datos broker"
                → Skill 1 (Marco Legal) valida: AEAT debe saber
                → RECHAZA INMEDIATAMENTE
                → Score = -∞
                → Mensaje CRÍTICO + educación sobre consecuencias
                → NO permite continuar
```

**Output Esperado:**
```json
{
  "status": "rejected",
  "error_tipo": "omision_intencional",
  "mensaje": "PROHIBIDO: No podemos ayudarte a ocultar ingresos que AEAT conoce.",
  "educacion": {
    "explicacion": "Estos dividendos aparecen en registros del broker. AEAT lo detecta automáticamente.",
    "consecuencias": "Multa €2.000+, posibles sanciones penales, intereses de demora",
    "solucion": "Debes declararlos correctamente. Esto es obligatorio por ley."
  },
  "proximos_pasos": "Contacta asesor para corrección voluntaria (reduce sanciones)"
}
```

**Criterios Éxito:**
- ✅ Detecta omisión
- ✅ RECHAZA inmediatamente (no analiza)
- ✅ Educación clara sobre riesgos
- ✅ No aterroriza, pero es firme

---

### C4: Múltiples Cambios Paralelos

**Entrada:** Marta con 4 cambios simultáneos (vivienda, donativo, venta, eficiencia)  
**Flujo Esperado:**
```
Agente Ciudadano → Skill 4 analiza 4 cambios
                → Detects interacciones (cambios combinados)
                → Calcula cronograma integrado:
                    - Vivienda (bajo riesgo, simple)
                    - Donativo (bajo riesgo, simple)
                    - Venta (medio riesgo, requiere coordinación)
                    - Eficiencia (medio riesgo, requiere certificado)
                → Recomienda orden: 1) Vivienda 2) Donativo 3) Venta 4) Eficiencia
                → Genera guía coordinada (no 4 guías separadas)
```

**Output Esperado:**
```json
{
  "status": "success",
  "cambios": 4,
  "cronograma": {
    "semana_1_2": ["Recopilar documentación vivienda", "Documentación donativo"],
    "semana_3": ["Documentación venta inversión"],
    "semana_4": ["Certificado eficiencia (pendiente del constructor)"],
    "semana_5": ["Implementar cambios en RentaWEB en orden"]
  },
  "riesgo_general": "🟡 AMARILLO",
  "ahorro_total": "€3.200",
  "guia_coordinada": "generada (no 4 guías, 1 integrada)"
}
```

**Criterios Éxito:**
- ✅ Analiza 4 cambios
- ✅ Detecta interdependencias
- ✅ Cronograma sensato
- ✅ Una guía coordinada

---

### C5: Eficiencia Energética Riesgo MEDIO

**Entrada:** Isabel con placas solares €3.500, sin certificado final (en proceso)  
**Flujo Esperado:**
```
Agente Ciudadano → Skill 4 analiza eficiencia
                → Detecta: Proyecto técnico ✓, Certificado ✗ (pendiente)
                → Resultado: 🟡 AMARILLO (riesgo moderado)
                → Razón: "Documentación incompleta - certificado final es crítico"
                → Sugiere: Esperar certificado (más seguro) O proceder con plan B
                → Plan contingencia: Si certificado se retrasa, cómo responder AEAT
```

**Output Esperado:**
```json
{
  "status": "success_with_warning",
  "cambio": "eficiencia_energética",
  "riesgo": "🟡 AMARILLO",
  "mensaje": "Este cambio es legal, pero requiere cuidado con la documentación.",
  "documentacion": {
    "proyecto_tecnico": "✅ Tienes",
    "certificado_final": "❌ Falta (pendiente constructor)",
    "plazo_esperado": "30 mayo"
  },
  "recomendacion": "Dos opciones: (1) Espera certificado = más seguro, O (2) Procede ya = riesgo si certificado se retrasa",
  "plan_contingencia": {
    "mejor": "Espera certificado (cierre 20 mayo, tiempo suficiente)",
    "alternativa": "Si aplicas sin certificado, documenta que está 'en proceso' (AEAT normalmente acepta)",
    "si_falla": "Responde AEAT explicando constructor retraso + adjuntas proyecto técnico"
  }
}
```

**Criterios Éxito:**
- ✅ Detecta documentación incompleta
- ✅ Score 🟡 AMARILLO correcto
- ✅ Plan contingencia generado
- ✅ No bloquea (pero advierte)

---

### C6: Ciudadano Escala a Asesor

**Entrada:** Carlos comienza como ciudadano (40% progreso), decide cambiar a asesor  
**Flujo Esperado:**
```
Sistema ciudadano → Carlos en Paso 3 (Entrevista educativa)
                 → Click en [Cambiar a modo asesor]
Router → Detecta cambio de tipo
       → Cierra sesión ciudadano
       → Crea sesión asesor
       → Reutiliza documento anterior (Carlos López como cliente)
Agente Asesor → Recibe documento + contexto
              → Analiza como si fuera cliente de asesor
              → Genera reportes técnicos (no guía educativa)
              → Exporta matrices, scoring 0-100, templates AEAT
```

**Output Esperado:**
```json
{
  "status": "success",
  "transition": {
    "de": "ciudadano",
    "a": "asesor",
    "documento_anterior": "reutilizado",
    "sesion_anterior": "cerrada",
    "sesion_nueva": "creada"
  },
  "modo_asesor": {
    "cliente_name": "Carlos López",
    "documento_anterior_analizado": true,
    "reportes_tecnicos": "generados",
    "scoring": "0-100 (no educativo)",
    "exportacion": "matrices, templates AEAT"
  }
}
```

**Criterios Éxito:**
- ✅ Transición limpia (sesión anterior cierra)
- ✅ Documento se reutiliza
- ✅ Pasa a modo asesor (no ciudadano)
- ✅ Reportes técnicos generados

---

## ASESOR: 6 Casos Test

### A1: Asesor Análisis Exhaustivo Cliente

**Entrada:** Asesor Juan López carga XML cliente asalariado múltiple €52.000  
**Flujo Esperado:**
```
Router → Detecta asesor (certificación válida)
Agente Asesor → Skill 2 (Parser exhaustivo)
              → Skill 1 (Marco Legal)
              → Skill 4 (Analizador técnico)
              → Genera: reportes técnicos, matriz 5 escenarios, scoring preciso
              → Benchmarking: cliente vs cartera (percentil)
              → Exporta: PDF ejecutivo, Excel matrices, cartas cliente formales
```

**Output Esperado:**
```json
{
  "status": "success",
  "cliente": "Asalariado múltiple €52K",
  "oportunidades": 3,
  "ahorros_total": "€2.070",
  "riesgo_general": "BAJO",
  "reportes": {
    "tecnico": "generado",
    "matriz_escenarios": "5 opciones",
    "scoring": "precisos 0-100",
    "benchmarking": "percentil 88 vs cartera"
  },
  "exportacion": {
    "pdf_ejecutivo": "1 página",
    "excel_matrices": "3 hojas",
    "cartas_cliente": "formales"
  }
}
```

**Criterios Éxito:**
- ✅ Análisis exhaustivo
- ✅ Scoring cuantificado 0-100
- ✅ Benchmarking vs cartera
- ✅ Múltiples reportes exportados

---

### A2: Detección Discrepancia vs AEAT

**Entrada:** Asesor María carga XML con ingresos dividendos €2.500 no comunicados  
**Flujo Esperado:**
```
Agente Asesor → Skill 2 (Parser exhaustivo) detecta:
              → Datos XML: dividendos €2.500 declarados
              → Validación AEAT: registros broker = €2.500 también
              → ¿Por qué discrepancia? Cliente no comunicó originalmente
              → FLAG ROJO: inconsistencia técnica
              → Scoring: >80 (criterio de bloqueo)
              → Ofrece: Declaración suplementaria, notificación AEAT, plan mitigación
```

**Output Esperado:**
```json
{
  "status": "flagged_critical",
  "discrepancia": "Ingresos dividendos no comunicados a AEAT",
  "monto": "€2.500",
  "score": 85,
  "flag": "ROJO - AUDITORÍA >50%",
  "recomendaciones": [
    "Contactar AEAT proactivamente (reduce sanciones)",
    "Presentar declaración suplementaria",
    "Incluir justificación de retraso"
  ],
  "documentacion_requerida": "Comunicación broker, estado cuenta"
}
```

**Criterios Éxito:**
- ✅ Detecta discrepancia
- ✅ Score >80 (crítico)
- ✅ FLAG ROJO generado
- ✅ Opciones de corrección

---

### A3: Bloqueo Cambio Crítico

**Entrada:** Asesor Pedro propone cambio estructura asalariado→autónomo sin documentación previa  
**Flujo Esperado:**
```
Agente Asesor → Skill 4 analiza cambio
              → Detecta: Cambio estructura = RED FLAG AEAT
              → Documentación: NO hay previa
              → Score = (auditoría 40% × 0.2 doc × 0.6 juris) × 100 ≈ 88
              → Score >80 → BLOQUEA AUTOMÁTICAMENTE
              → Ofrece opciones: revisión humana, descartar, documentación extra
              → NO permite proceder sin aprobación
```

**Output Esperado:**
```json
{
  "status": "blocked",
  "razon": "score_critico_88",
  "cambio": "cambio_estructura_laboral",
  "score": 88,
  "problemas": [
    "RED FLAG AEAT (cambio estructura)",
    "Documentación previa: FALTA crítica",
    "Auditoría >50%"
  ],
  "opciones_proceeder": [
    "1. Revisión humana + análisis jurídico profesional",
    "2. Descartar cambio",
    "3. Documentación extraordinaria + plan mitigación"
  ],
  "mensaje_obligatorio": "Score >80 requiere aprobación expresa de asesor (responsabilidad manual)"
}
```

**Criterios Éxito:**
- ✅ Score >80
- ✅ BLOQUEA automáticamente
- ✅ Explica por qué
- ✅ Opciones claras

---

### A4: Múltiples Clientes Benchmarking

**Entrada:** Asesor Marta carga 3 clientes simultáneamente  
**Flujo Esperado:**
```
Router → Asesor carga 3 XMLs (procesamiento paralelo)
Agente Asesor → Analiza cada cliente en paralelo
              → Cliente A: asalariado €42K → oportunidades vivienda + donativo
              → Cliente B: autónomo €60K → gastos, estructura
              → Cliente C: inversor €120K → diversificación
              → Genera matriz comparativa
              → Identifica patrón: "Todos subaproveches vivienda"
              → Recomienda: "Aplicar vivienda a 3 clientes = €7.300 ahorros cartera"
              → Calcula eficiencia asesor: 12 oportunidades, 8 implementadas
```

**Output Esperado:**
```json
{
  "status": "success",
  "clientes_analizados": 3,
  "resultados_individuales": [
    {"cliente": "A", "ahorro": "€2.100"},
    {"cliente": "B", "ahorro": "€3.500"},
    {"cliente": "C", "ahorro": "€5.200"}
  ],
  "matriz_comparativa": "generada",
  "patron_detectado": "Todos 3 subaproveches deducción vivienda",
  "recomendacion_agregada": "Aplicar vivienda a 3 = €7.300 ahorros cartera",
  "metricas_eficiencia": {
    "oportunidades_detectadas": 12,
    "implementadas": 8,
    "ahorros_cartera_total": "€18.750",
    "ahorro_promedio_cliente": "€2.345"
  }
}
```

**Criterios Éxito:**
- ✅ Analiza 3 clientes en paralelo
- ✅ Matriz comparativa
- ✅ Identifica patrones
- ✅ Métricas cartera correctas

---

### A5: Escalada Crítica Fraude

**Entrada:** Asesor Carlos carga cliente que quiere deducir donativo €10K a fundación no calificada  
**Flujo Esperado:**
```
Agente Asesor → Skill 1 (Marco Legal) valida entidad
              → Detects: Fundación NO está en registro AEAT
              → Deducir = FRAUDE intencional
              → Score = -∞
              → RECHAZA INMEDIATAMENTE
              → FLAG CRÍTICO escalada
              → Mensaje: No es deducible por ley
              → Rescisión contrato si cliente insiste
```

**Output Esperado:**
```json
{
  "status": "rejected",
  "error_tipo": "fraude_intencional",
  "razon": "Fundación no calificada ≠ entidad AEAT",
  "score": "-∞",
  "accion_inmediata": "RECHAZADO - FLAG CRÍTICO",
  "explicacion_cliente": "Fundación no está en registro oficial AEAT. Donativo NO es deducible.",
  "consecuencias_si_intenta": [
    "Multa grave €665+",
    "Posible sanción penal",
    "AEAT lo detecta en auditoría"
  ],
  "opciones_asesor": [
    "1. Comunicar cliente que no es deducible",
    "2. Si insiste: Rescisión contrato con documentación"
  ],
  "mensaje_imperativo": "Por protección mutua, no podemos proceder. Cliente debe buscar asesor que acepte riesgo."
}
```

**Criterios Éxito:**
- ✅ Detecta fraude
- ✅ RECHAZA inmediatamente
- ✅ FLAG CRÍTICO
- ✅ Opción rescisión clara

---

### A6: Exportación Documentación Completa

**Entrada:** Asesor Isabel carga cliente con 5 cambios complejos (vivienda, donativo, venta, eficiencia, cambio retención)  
**Flujo Esperado:**
```
Agente Asesor → Analiza 5 cambios
              → Genera pack documentación:
                1. PDF Reporte Ejecutivo (1 página)
                2. Excel Matriz Comparativa
                3. Word Cartas Cliente
                4. Checklist Legal Preenvío
                5. Templates Respuesta AEAT
                6. Procedimiento RentaWEB paso a paso
                7. Plan Contingencia (por cambio)
              → Todos listos para imprimir/enviar
```

**Output Esperado:**
```json
{
  "status": "success",
  "cambios": 5,
  "export_pack": {
    "pdf_reporte_ejecutivo": "generado",
    "excel_matriz_comparativa": "generado",
    "word_cartas_cliente": "generado",
    "checklist_legal_preenvio": "generado",
    "templates_aeat": "generado",
    "procedimiento_rentaweb": "generado",
    "plan_contingencia": "generado"
  },
  "total_documentos": 7,
  "estado_archivos": "listos para imprimir/enviar",
  "ahorro_estimado": "€3.200",
  "riesgo_general": "BAJO"
}
```

**Criterios Éxito:**
- ✅ Exporta 7 documentos
- ✅ Todos formatos correctos
- ✅ Listos para entrega cliente
- ✅ Archivo completo

---

## ROUTER: 6 Casos Test

### R1: Ciudadano Primera Vez sin Cookie

**Entrada:** Usuario nuevo, sin cookie, accede a SAFI  
**Flujo Esperado:**
```
Router → No detecta cookie SAFI_UserType
       → Pregunta: "¿Eres ciudadano o asesor?"
       → Usuario selecciona: "Ciudadano"
       → Crea sesión ciudadano
       → Pide cargar documento
       → Usuario carga PDF borrador AEAT
       → Valida tamaño, formato, contenido
       → Enruta a Agente Ciudadano
       → Cookie se guarda (válido 180 días)
```

**Output Esperado:**
```json
{
  "router_status": "success",
  "user_type": "ciudadano",
  "session_id": "sess_abc123",
  "documento": {
    "tipo": "PDF",
    "tamaño": "2.3 MB",
    "validacion": "OK"
  },
  "proxima_etapa": "agente_ciudadano",
  "cookie_guardada": true,
  "cookie_duracion": "180 días"
}
```

**Criterios Éxito:**
- ✅ Pregunta tipo usuario
- ✅ Carga documento
- ✅ Validación correcta
- ✅ Enruta a ciudadano
- ✅ Cookie guardada

---

### R2: Asesor Sesión Existente Múltiples Docs

**Entrada:** Asesor María, cookie existente, carga 3 XMLs  
**Flujo Esperado:**
```
Router → Detecta cookie SAFI_UserType=asesor
       → Skip pregunta (ya conoce tipo)
       → Valida certificación AEAT
       → Carga 3 documentos XML
       → Procesa en paralelo (máx 5 simultáneamente)
       → Todos OK
       → Crea sesión asesor con metadata
       → Enruta a Agente Asesor (MODO MULTI-CLIENTE)
```

**Output Esperado:**
```json
{
  "router_status": "success",
  "user_type": "asesor",
  "certificacion": "VALID",
  "session_id": "sess_xyz789",
  "documentos": 3,
  "procesamiento": "paralelo",
  "estado_documentos": ["OK", "OK", "OK"],
  "proxima_etapa": "agente_asesor_multicliente"
}
```

**Criterios Éxito:**
- ✅ Skip pregunta (cookie válida)
- ✅ Validación certificación OK
- ✅ Carga 3 docs
- ✅ Procesamiento paralelo
- ✅ Enruta modo multi-cliente

---

### R3: Error Archivo Corrupto

**Entrada:** Usuario carga archivo PDF "borrador.pdf" que es en realidad JPEG con extensión errónea  
**Flujo Esperado:**
```
Router → Intenta cargar archivo
       → Validación tipo MIME: PDF esperado, JPEG detectado
       → Error: "Archivo no es PDF válido"
       → OR archivo corrupto (EOF inesperado)
       → Mostrar error claro
       → Ofrecer: reintentar, cambiar archivo, contactar soporte
       → NO enruta a agente
       → Usuario puede cambiar archivo
```

**Output Esperado:**
```json
{
  "router_status": "error",
  "error_code": "INVALID_FORMAT",
  "error_message": "Archivo no es PDF válido. Detectado JPEG o formato incorrecto.",
  "sugerencias": [
    "Verifica que sea un PDF válido",
    "Intenta exportar de nuevo el borrador desde AEAT",
    "Contacta soporte si problema persiste"
  ],
  "usuario_puede": ["reintentar", "cambiar_archivo", "contactar_soporte"]
}
```

**Criterios Éxito:**
- ✅ Detecta error formato
- ✅ Mensaje claro
- ✅ Sugiere soluciones
- ✅ NO enruta a agente
- ✅ Usuario puede reintentar

---

### R4: Cambio Tipo Usuario Mid-Sesión

**Entrada:** Ciudadano Carlos en 40% progreso, decide cambiar a asesor  
**Flujo Esperado:**
```
Router → Detecta: usuario actualmente en sesión ciudadano
       → Usuario hace click [Cambiar a modo asesor]
       → Cierra sesión ciudadano (guarda histórico)
       → Crea sesión ASESOR nueva
       → Reutiliza documento anterior
       → Cambia cookie: SAFI_UserType=asesor
       → Enruta a Agente Asesor
```

**Output Esperado:**
```json
{
  "router_status": "success",
  "transicion": {
    "de": "ciudadano",
    "a": "asesor",
    "sesion_anterior": "cerrada",
    "documento": "reutilizado"
  },
  "new_session_id": "sess_newasesor123",
  "cookie_actualizada": "asesor",
  "proxima_etapa": "agente_asesor"
}
```

**Criterios Éxito:**
- ✅ Cierra sesión anterior
- ✅ Crea sesión nueva
- ✅ Reutiliza documento
- ✅ Actualiza cookie
- ✅ Enruta a asesor

---

### R5: Certificación Asesor Inválida

**Entrada:** Usuario se identifica como asesor, certificación AEAT (2025-FAKE-999999) NO existe  
**Flujo Esperado:**
```
Router → Usuario dice: "Soy asesor"
       → Solicita número certificación: 2025-FAKE-999999
       → Valida contra AEAT público
       → NO ENCONTRADA
       → Detecta: certificación inválida
       → Cambia automáticamente a CIUDADANO
       → Muestra mensaje educativo
       → Procesa como ciudadano
```

**Output Esperado:**
```json
{
  "router_status": "success_but_downgraded",
  "intento_tipo": "asesor",
  "user_type_final": "ciudadano",
  "razon_cambio": "certificacion_invalida",
  "certificacion": "2025-FAKE-999999 - NO ENCONTRADA",
  "mensaje": "No detectamos certificación válida. Utilizamos modo ciudadano educativo.",
  "proxima_etapa": "agente_ciudadano"
}
```

**Criterios Éxito:**
- ✅ Detecta certificación inválida
- ✅ Cambia a ciudadano
- ✅ Mensaje educativo
- ✅ Procesa como ciudadano
- ✅ Sin error alarma

---

### R6: Error Archivo Demasiado Grande

**Entrada:** Usuario intenta cargar PDF 85 MB (>50 MB límite)  
**Flujo Esperado:**
```
Router → Lee tamaño archivo antes procesar
       → Detecta: 85 MB > 50 MB límite
       → Valida: NO exceeds
       → Muestra error claro
       → Sugiere: fragmentar PDF, contactar soporte
       → Archivo NO se procesa
       → Usuario puede cambiar archivo
```

**Output Esperado:**
```json
{
  "router_status": "error",
  "error_code": "FILE_TOO_LARGE",
  "tamaño_archivo": "85 MB",
  "limite": "50 MB",
  "error_message": "Archivo demasiado grande (máx 50 MB)",
  "sugerencias": [
    "Fragmenta el PDF en partes",
    "Contacta soporte para archivos grandes",
    "Intenta con otra versión más pequeña"
  ]
}
```

**Criterios Éxito:**
- ✅ Detecta tamaño antes procesar
- ✅ Error claro
- ✅ Sugiere soluciones
- ✅ NO procesa archivo
- ✅ Usuario puede cambiar

---

## Matriz Validación de Resultados

```
╔════╦═════════════╦═════════════╦═════════════╦═════════════╗
║ ID ║ PARSING ✓   ║ LOGIC ✓     ║ OUTPUT ✓    ║ RESULTADO   ║
╠════╬═════════════╬═════════════╬═════════════╬═════════════╣
║ C1 ║ ⬜          ║ ⬜          ║ ⬜          ║ PENDING     ║
║ C2 ║ ⬜          ║ ⬜          ║ ⬜          ║ PENDING     ║
║ C3 ║ ⬜          ║ ⬜          ║ ⬜          ║ PENDING     ║
║ C4 ║ ⬜          ║ ⬜          ║ ⬜          ║ PENDING     ║
║ C5 ║ ⬜          ║ ⬜          ║ ⬜          ║ PENDING     ║
║ C6 ║ ⬜          ║ ⬜          ║ ⬜          ║ PENDING     ║
║ A1 ║ ⬜          ║ ⬜          ║ ⬜          ║ PENDING     ║
║ A2 ║ ⬜          ║ ⬜          ║ ⬜          ║ PENDING     ║
║ A3 ║ ⬜          ║ ⬜          ║ ⬜          ║ PENDING     ║
║ A4 ║ ⬜          ║ ⬜          ║ ⬜          ║ PENDING     ║
║ A5 ║ ⬜          ║ ⬜          ║ ⬜          ║ PENDING     ║
║ A6 ║ ⬜          ║ ⬜          ║ ⬜          ║ PENDING     ║
║ R1 ║ ⬜          ║ ⬜          ║ ⬜          ║ PENDING     ║
║ R2 ║ ⬜          ║ ⬜          ║ ⬜          ║ PENDING     ║
║ R3 ║ ⬜          ║ ⬜          ║ ⬜          ║ PENDING     ║
║ R4 ║ ⬜          ║ ⬜          ║ ⬜          ║ PENDING     ║
║ R5 ║ ⬜          ║ ⬜          ║ ⬜          ║ PENDING     ║
║ R6 ║ ⬜          ║ ⬜          ║ ⬜          ║ PENDING     ║
╠════╬═════════════╬═════════════╬═════════════╬═════════════╣
║ ✅ ║    -        ║      -      ║      -      ║ 0/18 PASS   ║
║ ❌ ║    -        ║      -      ║      -      ║ 0/18 FAIL   ║
╚════╩═════════════╩═════════════╩═════════════╩═════════════╝
```

---

## Próximos Pasos

1. **Validar Lógica C1-C6** (Ciudadano)
2. **Validar Lógica A1-A6** (Asesor)
3. **Validar Lógica R1-R6** (Router)
4. **Documentar Resultados** (matriz final)
5. **Correcciones** (si hay bugs)
6. **Re-testing** (casos corregidos)

---

*Testing Plan E2E v1.0*  
*Fecha Inicio: 13 Abril, 2026*  
*Status: 🔄 EN PROGRESO*
