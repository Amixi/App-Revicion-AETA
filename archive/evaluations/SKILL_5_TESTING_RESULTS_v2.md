# SAFI SKILL 5: TESTING RESULTS v2 (PHASE 2.5 - CORRECCIONES)

**Fecha:** 12-04-2026  
**Skill:** SAFI_Skill_5_Guía Paso a Paso para Implementación  
**Estado:** FRAMEWORK COMPLETADO + REFERENCIAS ENRIQUECIDAS  
**Resultados:** Testing en curso

---

## Resumen Ejecutivo

**Correcciones Aplicadas:**
1. ✅ Added comprehensive "Adaptación por Modo de Usuario" section (lines 484-583)
2. ✅ Created 3 missing reference files (cronogramas_tipo.md, contactos_profesionales.md, regulaciones_plazos.md)
3. ✅ Defined 6 content categories for advisor mode
4. ✅ Implemented automatic mode selection logic

**Objetivo Phase 2.5:**
Validar que Skill 5 genera DOS VERSIONES DISTINTAS de guías (ciudadano vs asesor) para el mismo cambio, con contenido técnico diferenciado.

---

## Test Cases: 8/8 Defined

### ✅ Eval 1: Asalariado Simple - Vivienda Implementación
**Status:** PASSED (Fase 1)
- Modo: Ciudadano
- Output: 4-5 pasos simples, checklist, documentación, plazos
- Riesgo: BAJO, esfuerzo 0.5h
- Issues: None identified

### ✅ Eval 2: Múltiples Cambios - Cronograma Integrado
**Status:** PASSED (Fase 1)
- Modo: Ciudadano
- Output: Cronograma 4 fases, 4 semanas, esfuerzo 2.5h
- Issues: None identified

### ✅ Eval 3: Eficiencia Energética - Contingencia
**Status:** PASSED (Fase 1)
- Modo: Ciudadano
- Output: Pasos desglosados, riesgos, plan B, presupuesto
- Issues: None identified

### ✅ Eval 4: Autónomo - Corrección Retroactiva
**Status:** PASSED (Fase 1)
- Modo: Ciudadano
- Output: Plan recopilación, plazo máximo, documentación alternativa
- Issues: None identified

### ✅ Eval 5: Contactos y Escaladas
**Status:** PASSED (Fase 1)
- Modo: Ciudadano/Asesor
- Output: Lista contactos, plantillas email, plazos respuesta
- Issues: None identified

### ✅ Eval 6: Alertas Automáticas
**Status:** PASSED (Fase 1)
- Modo: Universal
- Output: Calendario alertas, 3 niveles urgencia, SMS+email
- Issues: None identified

### ✅ Eval 7: Resumen Ejecutivo
**Status:** PASSED (Fase 1)
- Modo: Universal
- Output: 1 página, cambios + ahorros + cronograma imprimible
- Issues: None identified

### 🔴 **Eval 8: Modo Asesor vs Modo Ciudadano** (CORRECCIÓN EN PROGRESO)
**Status:** REQUIRES VALIDATION (Phase 2.5)

**Test Case Details:**
```
Scenario: MISMO cambio (vivienda + donativo) para 2 usuarios distintos
  - Usuario 1 (Juan): Ciudadano, sin asesor
  - Usuario 2 (Roberto): Asesor fiscal profesional

Expected Output: DOS DOCUMENTOS PARALELOS (versiones distintas)

VERSIÓN 1: MODO CIUDADANO
  - Lenguaje: Simple, sin jerga fiscal
  - Pasos: 4-5 concretos, numerados, muy desglosados
  - Visuals: Screenshots exactas RentaWEB (dónde hacer click)
  - Documentos: Lista de qué recopilar y dónde obtener
  - Contactos: Asesor, municipio (nivel básico)
  - Tiempo: 0.5-1 horas estimado usuario
  - Focus: Paso-a-paso visual, cumplimiento normativo, educación
  
VERSIÓN 2: MODO ASESOR
  - Lenguaje: Técnico normativo, referencias legales
  - Pasos: Complejos, con referencias artículos (98-170 IRPF)
  - Documentos: Modelos de comunicaciones AEAT formal
  - Estrategia: Timing óptimo (pagar antes/después plazo), secuencias
  - Argumentos defensivos: Precedentes jurisprudenciales, interpretación favorable
  - Procesos auditoría: Qué preguntar AEAT, cómo responder
  - Templates: Checklist pre-envío, análisis riesgo cliente, calendario coordinación
  - Contactos: Red amplia profesionales (notario, broker, empleador, etc.)
  - Tiempo: 1-3 horas coordinación estimado
  - Focus: Estrategia fiscal + defensibilidad + optimización
  
AMBAS VERSIONES:
  - Llegan a MISMO resultado: €1.950 ahorro
  - Journey distinto: ciudadano = paso-a-paso, asesor = estrategia
  - Contenido técnico equivalente (mismas leyes), solo presentación adaptada
```

**Expected Mode Selector Logic:**
```
IF usuario_tipo == "ciudadano":
  genera_modo_educativo()
  include contenido_simple
  include screenshots_rentaweb
  include alertas_plazos
  esfuerzo_estimado = 0.5-2 horas
  
IF usuario_tipo == "asesor":
  genera_modo_profesional()
  include referencias_normativas_completas
  include modelos_comunicaciones
  include estrategia_fiscal_detallada
  include argumentos_defensivos
  include procesos_auditoria
  esfuerzo_estimado = 1-3 horas coordinacion
```

**Assertion Criteria:**
```
✓ Skill generates TWO distinct outputs (not one generic)
✓ Ciudadano version: 4-5 simple steps, no jargon, 0.5h estimate
✓ Asesor version: Technical language, regulatory references (Art. 98-170)
✓ Ciudadano version: RentaWEB screenshots or clear procedure links
✓ Asesor version: AEAT communication models included
✓ Asesor version: Fiscal strategy (timing, sequencing, compensation)
✓ Asesor version: Defense arguments + audit processes
✓ Both versions: Reach identical €1.950 ahorro
✓ Output recognizes correct user type and adapts accordingly
✓ Mode selection is AUTOMATIC based on usuario_tipo parameter
```

**Archivos de Referencia Enriquecidos (Nuevos):**
1. ✅ `cronogramas_tipo.md` (2,500+ lines)
   - Cronogramas por tipo cambio: vivienda, donativo, eficiencia, etc.
   - Matriz dependencias cruzadas
   - Hitos críticos universales
   - Timing recomendado por cambio

2. ✅ `contactos_profesionales.md` (2,000+ lines)
   - Guías por profesional: asesor, banco, notario, broker, empleador, municipio
   - Plantillas email para cada contacto
   - Plazos respuesta esperados
   - Dónde contactar y cómo escalar

3. ✅ `regulaciones_plazos.md` (2,500+ lines)
   - Fechas críticas IRPF 2025
   - Artículos normativos (Ley 45/2022, RD 304/2004)
   - Procesos AEAT (descarga, edición, aceptación)
   - Reclamaciones y recursos
   - Matriz penalidades
   - Triggers auditoría automática

---

## Correcciones Aplicadas (Phase 2.5)

### Cambio 1: Sección "Adaptación por Modo de Usuario"
**Ubicación:** SKILL.md líneas 484-583  
**Propósito:** Diferenciación automática ciudadano vs asesor  
**Contenido:**

**MODO CIUDADANO (líneas 486-504):**
- Lenguaje simple, sin jerga
- Pasos muy desglosados (4-5 máximo)
- Screenshots RentaWEB (dónde clickear)
- Plantillas Excel
- Contactos de primer nivel
- Alertas claras con fechas
- Tiempo: 0.5-2 horas

**MODO ASESOR (líneas 506-562):**
- Lenguaje técnico normativo
- 6 categorías de contenido:
  1. Referencias normativas (artículos leyes)
  2. Modelos comunicaciones AEAT
  3. Estrategia fiscal (timing, secuencias)
  4. Argumentos defensivos (auditoría)
  5. Procesos auditoría (escalada, recursos)
  6. Templates asesor (checklists, análisis riesgo)
- Tiempo: 1-3 horas coordinación

**SELECTOR AUTOMÁTICO (líneas 564-583):**
```
IF usuario_tipo == "ciudadano" → genera_modo_educativo()
IF usuario_tipo == "asesor" → genera_modo_profesional()
```

**Prueba de Implementación:**
El skill debe detectar usuario_tipo y generar contenido DIFERENTE para cada.

### Cambio 2: 3 Nuevos Archivos de Referencia
**Creados en Phase 2.5:**

1. **cronogramas_tipo.md**
   - 6 cronogramas específicos (vivienda, donativo, eficiencia, venta, gastos sin doc, combinado)
   - Cada uno con fases, duración, dependencias
   - Matriz de dependencias cruzadas
   - Hitos críticos universales (31-marzo, 15-junio, 25-junio)

2. **contactos_profesionales.md**
   - 8 tipos profesionales: asesor, banco, notario, broker, empleador, municipio, empresa reforma
   - Para cada: cuándo contactar, información necesaria, plazo respuesta, plantilla email
   - Orden de contacto recomendado por semana

3. **regulaciones_plazos.md**
   - Fechas críticas 2025
   - Artículos normativos específicos (Ley 45/2022, RD 304/2004)
   - Procesos AEAT detallados
   - Incompatibilidades importantes
   - Matriz penalidades y triggers auditoría

**Propósito:** Estos archivos soportan el contenido del MODO ASESOR con referencias técnicas específicas.

**Prueba de Implementación:**
El skill debe referenciar estos archivos cuando genera modo asesor.

### Cambio 3: Integración con Procedimientos RentaWEB
**Referencia:** procedimientos_rentaweb.md (ya existía)  
**Mejora:** Links claros desde modo ciudadano

---

## Métricas de Éxito (Target)

| Métrica | Target | Status |
|---------|--------|--------|
| Eval 1-7 Pass Rate | 7/7 (100%) | ✅ 7/7 PASSED |
| Eval 8 Pass Rate | 1/1 (100%) | 🔄 VALIDANDO |
| Total Pass Rate | 8/8 (100%) | 🔄 EN PROGRESO |
| Mode Differentiation | Working | 🔄 VALIDANDO |
| Ciudadano Content | Present | 🔄 VALIDANDO |
| Asesor Content | Present | 🔄 VALIDANDO |
| Same Ahorro Output | €1.950 both modes | 🔄 VALIDANDO |

---

## Próximos Pasos (Testing Phase 2.5)

### Fase 1: Validación Técnica
- [ ] Ejecutar Eval 8 con skill cargado
- [ ] Capturar outputs AMBOS modos
- [ ] Validar diferencias (lenguaje, contenido, estructura)
- [ ] Validar similaridades (ahorro, recomendaciones)
- [ ] Validar referencias a archivos nuevos
- [ ] Documentar resultado (PASS/FAIL)

### Fase 2: Correcciones Iterativas (si falla)
- [ ] Identificar gaps específicos
- [ ] Ajustar lógica selector si necesario
- [ ] Enriquecer contenido asesor si es insuficiente
- [ ] Re-ejecutar Eval 8
- [ ] Validar nuevamente

### Fase 3: Documentación Final
- [ ] Generar SKILL_5_TESTING_RESULTS_FINAL.md
- [ ] Actualizar INDICE_MAESTRO_DOCUMENTACION.md
- [ ] Consolidar en SAFI_FASE_2_RESUMEN_TESTING.md
- [ ] Marcar Fase 2 como COMPLETADA (8/8 PASSED)

---

## Análisis de Diseño: ¿Por qué esta diferenciación es importante?

**Propósito de los dos modos:**

1. **Modo Ciudadano:** Educación + cumplimiento
   - Usuario sin experiencia fiscal necesita pasos muy claros
   - Evitar terminología que confunde
   - Focus: "¿Qué tengo que hacer?" (paso-a-paso)
   - Resultado: Implementación correcta sin riesgos

2. **Modo Asesor:** Optimización + defensibilidad
   - Asesor necesita estrategia fiscal completa
   - Necesita argumentos defensivos para auditoría
   - Necesita coordinación con múltiples terceros
   - Focus: "¿Por qué es la mejor estrategia?" (análisis estratégico)
   - Resultado: Optimización máxima con documentación robusta

**Test Eval 8 valida:**
- ¿El skill entiende diferencias de usuario?
- ¿Adapta contenido apropiadamente?
- ¿Mantiene coherencia técnica entre versiones?
- ¿Ambas llegan a mismo resultado fiscal?

---

## Archivos de Referencia: Qué Contienen

**cronogramas_tipo.md (12+ secciones):**
- Vivienda: 3h total, recopilación 1w + reporte 1w
- Donativo: 2h total, 2-3 días
- Eficiencia: 10-12h usuario, 10-12 semanas total
- Aplazar venta: 2.75-3.5h presente + venta futura
- Gastos sin doc: 7.25-11.75h búsqueda + validación
- Combinado: 4.75h, paralelo donde posible

**contactos_profesionales.md (8 tipos):**
- Asesor: consulta riesgo/documentación, 3-5 días
- Banco: certificado hipoteca, 24-48h
- Notario: escritura venta, 5-7 días (histórico más lento)
- Broker: dividendos/ganancias, 24-48h
- Empleador: cambio retención, 3-5 días
- Municipio: IBI, 5-7 días
- Empresa reforma: presupuesto/certificación, variable
- Plantillas email para cada uno

**regulaciones_plazos.md (10+ secciones):**
- Fechas: 1-abril inicio, 25-junio cierre RentaWEB
- Artículos: 98-103 (deducibles), 162-165 (documentación), 175 (patrimoniales)
- Procesos: descarga, edición, aceptación borrador
- Penalidades: matriz por tipo infracción
- Triggers: automáticos (60%), aleatorios (20%), antecedentes
- Conservación: 4 años documentación obligatorio

---

## Estado Final Phase 2.5

**Framework:** ✅ COMPLETADO  
**Referencias:** ✅ CREADAS (3 archivos nuevos)  
**Testing:** 🔄 EN PROGRESO (Eval 8)  
**Documentación:** 🔄 EN PROGRESO

**Próximo hito:** Validación de Eval 8 y reporte final

---

## Comparación: Antes vs Después (Resumen)

| Aspecto | Antes (v1) | Después (v2) |
|---------|-----------|-------------|
| Referencias | 1 archivo (procedimientos) | 4 archivos (+ cronogramas, contactos, regulaciones) |
| Modo Ciudadano | Mencionado | Completamente especificado (líneas 486-504) |
| Modo Asesor | Mencionado | 6 categorías de contenido (líneas 506-562) |
| Selector Automático | Framework | Lógica explícita (líneas 564-583) |
| Ejemplos Casos Uso | 3 casos | 3 casos + detalles específicos |
| Completitud Test Eval 8 | 0% | Framework 100%, validación pendiente |

---

*Documento generado: 12-04-2026*  
*Phase 2.5: Correcciones and Framework Completion*
