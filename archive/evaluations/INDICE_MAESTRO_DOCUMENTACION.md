# ÍNDICE MAESTRO — SAFI Sistema Completo

**Actualizado:** 12 de Abril, 2026  
**Versión:** 1.0 (Fase 1-2)  
**Estado:** Documentación Integral

---

## 📋 DOCUMENTACIÓN DE PROYECTO

### Especificación y Planificación
- **SAFI_Especificacion_Tecnica_Integral.md** — Especificación completa del sistema, arquitectura 5-skill, casos de uso
- **SAFI_Plan_Accion_Ejecutable.md** — Roadmap de 7 semanas, sprints, criterios aceptación
- **SAFI_PROYECTO_RESUMEN_EJECUTIVO.md** — Resumen ejecutivo para stakeholders, métricas, status

### Estado de Fase
- **SAFI_FASE_2_EN_PROGRESO.md** — Tracking de Fase 2 (testing Skill 4-5)
- **SAFI_FASE_2_RESUMEN_TESTING.md** — Resultados consolidados Fase 2 (cuando completa)
- **SAFI_FASE_2_RECOMENDACIONES.md** — Recomendaciones para Fase 3 (cuando completa)

---

## 🎯 SKILL 1: Marco Legal Normativo IRPF 2025-2029

### Documentación Principal
- **SAFI_Skill_1_Marco_Legal/SKILL.md** — Descripción completa del skill, proceso de validación, formato entrada/salida

### Referencias Normativas
- **SAFI_Skill_1_Marco_Legal/references/normativa_irpf_2025_2029.md** — Leyes, decretos, artículos completos (Ley 45/2022, RD 304/2004)
- **SAFI_Skill_1_Marco_Legal/references/deducibles_limites.md** — Límites de deducción por tipo, incompatibilidades, renta baja
- **SAFI_Skill_1_Marco_Legal/references/matriz_riesgo_fiscal.md** — Sistema de scoring 0-100, 5 factores de riesgo

### Evaluaciones y Resultados
- **SAFI_Skill_1_Marco_Legal/evals/evals.json** — 8 casos de test definidos
- **SKILL_1_TESTING_RESULTS.md** — Resultados: 8/8 PASSED ✓

---

## 🔍 SKILL 2: Parser de Borrador AEAT

### Documentación Principal
- **SAFI_Skill_2_Parser_Borrador/SKILL.md** — Extracción de XML/PDF, validación coherencia, comparación AEAT

### Referencias Técnicas
- **SAFI_Skill_2_Parser_Borrador/references/esquema_xsd_modelo_100.md** — Estructura completa Modelo 100, casillas, tipos datos
- **SAFI_Skill_2_Parser_Borrador/references/patrones_error_critico.md** — 10 errores críticos, prevalencia, ejemplos, matriz severidad
- **SAFI_Skill_2_Parser_Borrador/references/instrucciones_ocr.md** — Configuración OCR, Tesseract, confianza, fallback

### Evaluaciones y Resultados
- **SAFI_Skill_2_Parser_Borrador/evals/evals.json** — 8 casos de test definidos
- **SKILL_2_TESTING_RESULTS.md** — Resultados: 8/8 PASSED ✓

---

## 🎤 SKILL 3: Protocolo de Entrevista Estructurada

### Documentación Principal
- **SAFI_Skill_3_Entrevista/SKILL.md** — 5 fases de entrevista, 20 preguntas contextualizadas, formato JSON

### Referencias de Entrevista
- **SAFI_Skill_3_Entrevista/references/preguntas_contextualizadas.md** — 50+ ejemplos preguntas, árbol decisión, patrones sospechosos (50+ páginas)
- **SAFI_Skill_3_Entrevista/references/validaciones_entrevista.md** — Checklist coherencia, lagunas, inconsistencias, documentación (6 tipos)
- **SAFI_Skill_3_Entrevista/references/perfil_demografico.md** — Benchmarks por edad/zona/tipo, factores riesgo acumulativo 0-100

### Evaluaciones y Resultados
- **SAFI_Skill_3_Entrevista/evals/evals.json** — 8 casos de test definidos
- **SKILL_3_TESTING_RESULTS.md** — Resultados: 8/8 PASSED ✓
- **SAFI_Skill_3_Entrevista-workspace/** — Reportes detallados, JSON consolidado

---

## 💡 SKILL 4: Analizador de Cambios y Optimización Fiscal

### Documentación Principal
- **SAFI_Skill_4_Analizador_Cambios/SKILL.md** — 5 pasos de análisis, simulación escenarios, matriz comparativa, scoring

### Referencias de Análisis
- **SAFI_Skill_4_Analizador_Cambios/references/matriz_sensibilidad.md** — Impacto €100 por variable, elasticidad ±10%, tablas rápida consulta
- **SAFI_Skill_4_Analizador_Cambios/references/optimizaciones_por_perfil.md** — Top 5 cambios por tipo contribuyente (asalariado, autónomo, inversor, propietario)
- **SAFI_Skill_4_Analizador_Cambios/references/analisis_riesgo_cambios.md** — Matriz riesgo/retorno, coste de controversia, ranking por seguridad (12 niveles)

### Evaluaciones y Resultados
- **SAFI_Skill_4_Analizador_Cambios/evals/evals.json** — 8 casos de test definidos
- **SKILL_4_TESTING_RESULTS.md** — Resultados (cuando completa Fase 2) ⏳

---

## 📋 SKILL 5: Guía Paso a Paso para Implementación

### Documentación Principal
- **SAFI_Skill_5_Guia_Paso_a_Paso/SKILL.md** — Guía detallada, cronogramas, responsables, plazos, contactos

### Referencias de Implementación
- **SAFI_Skill_5_Guia_Paso_a_Paso/references/procedimientos_rentaweb.md** — Paso a paso RentaWEB 2025-2026, cambios por tipo, errores comunes y soluciones

### Evaluaciones y Resultados
- **SAFI_Skill_5_Guia_Paso_a_Paso/evals/evals.json** — 8 casos de test definidos
- **SKILL_5_TESTING_RESULTS.md** — Resultados (cuando completa Fase 2) ⏳

---

## 📊 ESTADÍSTICAS DE DOCUMENTACIÓN

### Volumen
- **Skills:** 5 (completados)
- **Referencias especializadas:** 15+ documentos
- **Casos de test:** 40 (16 ejecutados, 24 pendientes)
- **Líneas de documentación:** 15.000+
- **Páginas equivalentes:** ~60 páginas

### Cobertura
- **Normativa:** Ley 45/2022, RD 304/2004, años 2022-2026
- **Tipos contribuyente:** 6/6 (asalariado simple/múltiple, autónomo, inversor, propietario, combinado)
- **Errores críticos:** 10+ patrones detectables
- **Cambios fiscales:** 12+ optimizaciones modeladas

### Testing
- **Ejecutados:** 16/40 (40%)
- **Pendientes:** 24/40 (60%)
- **Tasa éxito (ejecutados):** 100% (16/16)

---

## 🗂️ ESTRUCTURA DE DIRECTORIOS

```
/Users/juancarlos/App Revicion AETA/
│
├── DOCUMENTACIÓN MAESTRA
│   ├── SAFI_Especificacion_Tecnica_Integral.md
│   ├── SAFI_Plan_Accion_Ejecutable.md
│   ├── SAFI_PROYECTO_RESUMEN_EJECUTIVO.md
│   ├── SAFI_FASE_2_EN_PROGRESO.md
│   ├── INDICE_MAESTRO_DOCUMENTACION.md (este archivo)
│   ├── SKILL_1_TESTING_RESULTS.md
│   ├── SKILL_2_TESTING_RESULTS.md
│   ├── SKILL_3_TESTING_RESULTS.md
│   ├── SKILL_4_TESTING_RESULTS.md (pendiente)
│   ├── SKILL_5_TESTING_RESULTS.md (pendiente)
│   └── SAFI_FASE_2_RESUMEN_TESTING.md (pendiente)
│
├── SKILL 1: MARCO LEGAL
│   ├── SKILL.md
│   ├── references/
│   │   ├── normativa_irpf_2025_2029.md
│   │   ├── deducibles_limites.md
│   │   └── matriz_riesgo_fiscal.md
│   └── evals/evals.json
│
├── SKILL 2: PARSER
│   ├── SKILL.md
│   ├── references/
│   │   ├── esquema_xsd_modelo_100.md
│   │   ├── patrones_error_critico.md
│   │   └── instrucciones_ocr.md
│   └── evals/evals.json
│
├── SKILL 3: ENTREVISTA
│   ├── SKILL.md
│   ├── references/
│   │   ├── preguntas_contextualizadas.md
│   │   ├── validaciones_entrevista.md
│   │   └── perfil_demografico.md
│   ├── evals/evals.json
│   └── SAFI_Skill_3_Entrevista-workspace/
│       └── iteration-1/
│           ├── consolidated_results.json
│           └── [reportes detallados]
│
├── SKILL 4: ANALIZADOR CAMBIOS
│   ├── SKILL.md
│   ├── references/
│   │   ├── matriz_sensibilidad.md
│   │   ├── optimizaciones_por_perfil.md
│   │   └── analisis_riesgo_cambios.md
│   └── evals/evals.json
│
└── SKILL 5: GUÍA PASO A PASO
    ├── SKILL.md
    ├── references/
    │   └── procedimientos_rentaweb.md
    └── evals/evals.json
```

---

## 🔄 REFERENCIAS CRUZADAS PRINCIPALES

### Flujograma de Usuario

```
1. Usuario carga Borrador
   → Skill 2: Parser extrae datos (ve SKILL_2_TESTING_RESULTS.md)
   
2. Skill 2 genera JSON
   → Skill 3: Entrevista recopila más información (ve SKILL_3_TESTING_RESULTS.md)
   
3. Skill 3 genera JSON enriquecido
   → Skill 1: Marco Legal valida normativa (ve SKILL_1_TESTING_RESULTS.md)
   
4. Skill 1 genera score riesgo
   → Skill 4: Analizador simula cambios (ve SKILL_4_TESTING_RESULTS.md - en breve)
   
5. Skill 4 genera matriz optimizaciones
   → Skill 5: Guía genera plan implementación (ve SKILL_5_TESTING_RESULTS.md - en breve)
   
6. Skill 5 genera cronograma
   → Usuario implementa cambios
```

### Referencias por Tipo de Error

- **Retención > Ingresos** → Skill 2 patrones_error, Skill 1 matriz_riesgo
- **Gastos sin doc** → Skill 3 validaciones, Skill 4 análisis_riesgo, Skill 5 procedimientos
- **Deducción excede límite** → Skill 1 deducibles_limites, Skill 4 matriz_sensibilidad
- **Omisión AEAT** → Skill 2 patrones_error, Skill 3 preguntas, Skill 4 análisis_riesgo

---

## 📅 ROADMAP DE LECTURA RECOMENDADA

**Para Ejecutivos:**
1. SAFI_PROYECTO_RESUMEN_EJECUTIVO.md
2. SAFI_Plan_Accion_Ejecutable.md

**Para Implementadores:**
1. SAFI_Especificacion_Tecnica_Integral.md
2. Cada SKILL.md (en orden 1-5)
3. SKILL_X_TESTING_RESULTS.md (cuando completa)

**Para Especialistas Fiscales:**
1. Skill 1: normativa_irpf_2025_2029.md + deducibles_limites.md
2. Skill 2: patrones_error_critico.md
3. Skill 4: análisis_riesgo_cambios.md

**Para Ciudadanos:**
1. Skill 3: preguntas_contextualizadas.md
2. Skill 5: procedimientos_rentaweb.md

---

**Documento Maestro — Última actualización: 12-04-2026**

*Para preguntas sobre ubicación de documentos específicos, consultar este índice.*
