# PLAN DE ACCIÓN EJECUTABLE - SAFI
## Sistema de Asesoramiento Fiscal Inteligente

**Fecha de Inicio**: 12 de Abril, 2026  
**Objetivo**: Construir y desplegar SAFI en 7 semanas  
**Audiencia Operativa**: Equipo de desarrollo (Claude Code) + Stakeholders

---

## 📋 RESUMEN EJECUTIVO

SAFI es un sistema inteligente que ayuda a contribuyentes españoles a revisar, validar y optimizar sus declaraciones de IRPF bajo la legislación 2025-2029. El sistema opera en dos modalidades:

- **Modalidad Ciudadano**: Asesoramiento guiado para particulares
- **Modalidad Asesor**: Herramienta profesional para asesores fiscales

El plan está estructurado en **5 Fases** distribuidas en **7 semanas**, con entregables claros al final de cada fase.

---

## 🎯 OBJETIVOS PRINCIPALES

1. ✅ **Construcción fundacional** de skills normativas y técnicas (Semanas 1-2)
2. ✅ **Lógica de análisis** completa y matriz de riesgo (Semanas 3-4)
3. ✅ **Interfaz de usuario** intuitiva y guías paso a paso (Semana 5)
4. ✅ **Integración de agentes** en Claude Code (Semana 6)
5. ✅ **Testing exhaustivo** e iteración (Semana 7+)

---

## 📅 FASES DETALLADAS

### FASE 1: CONSTRUCCIÓN FUNDACIONAL (Semanas 1-2)

**Objetivo**: Establecer la base técnica y normativa del sistema.

#### Sprint 1.1: Skill 1 - Marco Legal Normativo IRPF 2025-2029

**Descripción**: Crear el "cerebro normativo" que valida toda acción propuesta contra legislación vigente.

**Tareas**:
1. [ ] Documentar artículos clave de la Ley IRPF (Ley 45/2022)
   - Art. 98: Estructura de rentas
   - Art. 104-107: Retenciones y rendimientos
   - Art. 162-165: Deducciones

2. [ ] Crear tablas de deducibles actualizados para 2025-2029
   - Montos máximos por cada deducción
   - Límites porcentuales (% de base imponible)
   - Incompatibilidades entre deducciones

3. [ ] Establecer matriz de riesgo fiscal
   - Clasificación de cambios: "Seguros", "Moderados", "Riesgosos"
   - Criterios de escalada a asesor humano
   - Indicadores de probable auditoría

4. [ ] Recopilar referencias cruzadas a:
   - Real Decreto 304/2004 (Reglamento IRPF)
   - Manual Práctico AEAT 2025
   - Portal de Desarrolladores AEAT
   - Especificaciones Modelo 100 XSD 2025

5. [ ] Crear estructura JSON normalizada
   - Base imponible general
   - Base imponible del ahorro
   - Tramos impositivos 2025-2029

**Criterios de Aceptación**:
- [ ] Skill 1 valida correctamente 100% de cambios contra norma
- [ ] Matriz de riesgo generada con puntuación 0-100
- [ ] Referencias a BOE y AEAT documentadas
- [ ] Novedades 2025 (deducción rentas bajas €340, eficiencia energética, artes escénicas) incluidas

**Entregable**: `SKILL_1_Marco_Legal.md` + `normativa.json`

---

#### Sprint 1.2: Skill 2 - Parser de Borrador AEAT

**Descripción**: Implementar extracción y validación de borradores en formato XML y PDF.

**Tareas**:
1. [ ] Implementar parser de esquema XSD Modelo 100
   - Lectura de estructura jerárquica XML
   - Mapeo de campos a estructura normalizada interna
   - Manejo de encoding y caracteres especiales

2. [ ] Crear validaciones de coherencia interna
   - Verificar que suma de partes = total
   - Validar montos en rangos esperados
   - Detectar inconsistencias obvias (retención > ingresos)
   - Identificar campos vacíos/incompletos

3. [ ] Implementar extracción de PDF
   - OCR como fallback si PDF no es searchable
   - Validación de confianza del OCR
   - Normalización de formatos

4. [ ] Crear normalizador de datos
   - Estandarizar moneda (€ a números)
   - Normalizar fechas (DD/MM/AAAA)
   - Mapear referencias internas

5. [ ] Comparar datos usuario vs datos AEAT
   - Identificar diferencias en ingresos
   - Detectar retenciones no comunicadas
   - Marcar inconsistencias

**Criterios de Aceptación**:
- [ ] Parser extrae correctamente 95%+ de borradores de prueba
- [ ] Validaciones detectan 100% de inconsistencias criticas (retención > ingresos)
- [ ] OCR funciona con confianza >= 98%
- [ ] Comparación usuario vs AEAT operativa

**Entregable**: `parser_borrador.py` + test cases contra 5 borradores reales

---

### FASE 2: LÓGICA DE ANÁLISIS (Semanas 3-4)

**Objetivo**: Implementar la inteligencia de análisis y detección de oportunidades.

#### Sprint 2.1: Skill 3 - Protocolo de Entrevista

**Descripción**: Crear árbol de decisión para extraer información contextual del usuario.

**Tareas**:
1. [ ] Construir árbol de decisión por tipo contribuyente
   - Asalariado simple
   - Inversor pasivo
   - Autónomo/Profesional
   - Rentas mixtas (trabajo + inversiones)
   - Actividad extranjero
   - Herencias/donaciones recientes

2. [ ] Implementar validación de respuestas
   - Preguntas encadenadas según rama
   - Detección de contradicciones
   - Solicitud de documentación si es necesario

3. [ ] Crear prompts para modalidad Ciudadano
   - Lenguaje claro, sin jerga técnica
   - Énfasis en cumplimiento normativo
   - Orientación educativa

4. [ ] Crear prompts para modalidad Asesor
   - Terminología técnica
   - Métricas de riesgo cuantificadas
   - Herramientas de eficiencia operativa

5. [ ] Implementar validaciones normativas
   - Consultar Skill 1 antes de hacer preguntas
   - Solo preguntar sobre áreas relevantes para año fiscal

**Criterios de Aceptación**:
- [ ] Árbol de decisión cubre 95% de casos de uso
- [ ] Validaciones detectan contradicciones usuario
- [ ] Modalidades de lenguaje diferenciadas y apropiadas
- [ ] Todas las preguntas validadas contra norma

**Entregable**: `SKILL_3_Protocolo_Entrevista.md` + `decision_tree.json`

---

#### Sprint 2.2: Skill 4 - Analizador de Cambios

**Descripción**: Implementar la lógica de comparación, clasificación y cálculo de riesgo.

**Tareas**:
1. [ ] Implementar comparación usuario vs AEAT
   - Identificar discrepancias en retenciones
   - Detectar ingresos no comunicados
   - Marcar ganancias patrimoniales

2. [ ] Crear clasificación de cambios
   - 🟢 Verde: Cambios seguros, bien documentados, bajo riesgo
   - 🟡 Amarillo: Cambios normales con documentación estándar
   - 🔵 Azul: Cambios opcionales (ej. donativos)
   - 🔴 Rojo: Bloqueado, requiere asesor humano

3. [ ] Implementar matriz de riesgo fiscal
   - Puntuación 0-100
   - Desglose: inconsistencias, magnitud cambios, área auditoría, documentación, sanciones
   - Lógica de escalada automática (>=70 = escalar)

4. [ ] Crear generator de advertencias
   - Advertencias contextuales por tipo de cambio
   - Información sobre documentación requerida
   - Impacto económico estimado

5. [ ] Calcular impacto en cuota
   - Diferencia en €
   - Impacto en cuota final
   - Devolver vs Pagar

**Criterios de Aceptación**:
- [ ] Clasificación de cambios coincide con experto fiscal en 98% de casos
- [ ] Matriz de riesgo valida correctamente cambios riesgosos
- [ ] Advertencias pertinentes y útiles
- [ ] Impacto económico calculado con exactitud

**Entregable**: `analyzer_cambios.py` + matriz de riesgo definida

---

### FASE 3: GUÍA Y UX (Semana 5)

**Objetivo**: Crear interfaz clara y guías paso a paso para el usuario.

#### Sprint 3.1: Skill 5 - Guía Paso a Paso

**Descripción**: Proporcionar instrucciones detalladas para implementar cambios en RentaWEB.

**Tareas**:
1. [ ] Crear guías por módulo del Modelo 100
   - Módulo Rendimientos del Trabajo
   - Módulo Capital Inmobiliario
   - Módulo Capital Mobiliario
   - Módulo Ganancias/Pérdidas Patrimoniales
   - Módulo Deducciones

2. [ ] Escribir instrucciones RentaWEB paso a paso
   - Navegar a casilla específica
   - Ingresar valor
   - Validar cambio
   - Previsualizar antes de confirmar

3. [ ] Crear checklists de verificación
   - ¿Montos son correctos?
   - ¿Tienes documentación?
   - ¿Entiendes el impacto?
   - ¿Listo para presentar?

4. [ ] Incluir referencias a ayuda oficial AEAT
   - Enlaces a documentos AEAT
   - FAQ por situación fiscal
   - Contactos de asesoramiento

5. [ ] Crear resumen final ejecutable
   - Resumen de cambios
   - Impacto total en cuota
   - Próximos pasos

**Criterios de Aceptación**:
- [ ] Guías son claras para usuario sin conocimiento fiscal
- [ ] Instrucciones RentaWEB paso a paso verificadas
- [ ] Checklists previenen errores comunes
- [ ] Referencias AEAT actualizadas y correctas

**Entregable**: `SKILL_5_Guia_Paso_Paso.md` + checklists

---

### FASE 4: INTEGRACIÓN DE AGENTES (Semana 6)

**Objetivo**: Integrar todas las skills en agentes de Claude Code.

#### Sprint 4.1: Agente Ciudadano

**Descripción**: Agente interactivo para particulares que buscan asesoramiento guiado.

**Tareas**:
1. [ ] Integrar Skill 1 (Marco Legal)
   - Validación normativa en cada paso

2. [ ] Integrar Skill 2 (Parser)
   - Lectura de borrador del usuario
   - Validación e identificación de inconsistencias

3. [ ] Integrar Skill 3 (Entrevista)
   - Árbol de decisión por tipo contribuyente
   - Preguntas guiadas

4. [ ] Integrar Skill 4 (Análisis)
   - Comparación datos usuario vs AEAT
   - Clasificación de cambios
   - Cálculo de riesgo

5. [ ] Integrar Skill 5 (Guía)
   - Instrucciones paso a paso para cambios
   - Checklists finales

6. [ ] Implementar protocolo de escalada
   - Detectar situaciones bloqueantes
   - Contactar asesor humano cuando sea necesario
   - Proporcionar referencias de asesores

7. [ ] Crear flujo de conversación natural
   - Lenguaje claro y educativo
   - Progresión lógica de pasos
   - Confirmaciones antes de cambios

**Criterios de Aceptación**:
- [ ] Agente funciona end-to-end con caso de prueba A (Asalariado)
- [ ] Detecta correctamente cambios y riesgos
- [ ] Escalada funciona automáticamente
- [ ] Experiencia de usuario clara e intuitiva

**Entregable**: Agente Ciudadano funcional en Claude Code

---

#### Sprint 4.2: Agente Asesor

**Descripción**: Adaptación profesional para asesores que buscan eficiencia operativa.

**Tareas**:
1. [ ] Adaptar flujo de ciudadano a modalidad profesional
   - Opciones de carga masiva (múltiples borradores)
   - Reportes cuantitativos por cliente

2. [ ] Implementar reportes profesionales
   - Cambios posibles por cliente
   - Análisis de riesgo cuantificado
   - Ranking de oportunidades de ahorro

3. [ ] Crear documentación de justificación normativa
   - Justificación legal de cada cambio
   - Referencias a artículos específicos
   - Matriz de riesgo para archivo cliente

4. [ ] Implementar funcionalidad comparativa
   - Análisis entre clientes
   - Identificación de patrones de riesgo
   - Alertas por tipo de situación fiscal

5. [ ] Crear exportación de documentación
   - Reporte por cliente
   - Archivo para expediente
   - Resumen ejecutivo

**Criterios de Aceptación**:
- [ ] Agente procesa múltiples borradores correctamente
- [ ] Reportes incluyen toda información necesaria para toma de decisión
- [ ] Documentación legaliza cambios apropiadamente
- [ ] Exportación funciona correctamente

**Entregable**: Agente Asesor funcional en Claude Code

---

### FASE 5: TESTING E ITERACIÓN (Semana 7+)

**Objetivo**: Validar sistema contra casos reales y refinar comportamiento.

#### Sprint 5.1: Testing Casos de Prueba

**Descripción**: Ejecutar agentes contra casos de prueba definidos.

**Casos de Prueba**:

##### Caso A: Trabajador Asalariado (Prioridad 1 - Complejidad Baja)
- **Perfil**: Ingresos únicamente de trabajo por cuenta ajena
- **Parámetros**:
  - Ingresos: €42.500 anuales
  - Retenciones: €8.925 (21%)
  - Deducciones: Vivienda €400, Donativo €50
  - Resultado esperado: Devolución €2.074

**Pruebas Específicas**:
- [ ] Parser extrae correctamente ingresos y retenciones
- [ ] Skill 1 valida retención en rango 19-25%
- [ ] Skill 4 detecta pequeña diferencia con AEAT (normal por retrasos)
- [ ] Sistema no propone cambios innecesarios
- [ ] Resultado final coincide con cálculo esperado

---

##### Caso B: Inversor Pasivo (Prioridad 2 - Complejidad Media)
- **Perfil**: Ingresos mixtos de trabajo + inversiones
- **Parámetros**:
  - Ingresos trabajo: €35.000
  - Retenciones trabajo: €7.350
  - Dividendos: €3.000 (retención 19%)
  - Intereses: €1.500 (retención 19%)
  - Ganancias patrimoniales: €5.000
  - Deducciones: Vivienda habitual

**Pruebas Específicas**:
- [ ] Extrae correctamente dos bases imponibles (general y ahorro)
- [ ] Valida retenciones en capital mobiliario
- [ ] Detecta ganancias patrimoniales
- [ ] Propone compensación de pérdidas si hubiera
- [ ] Calcula tramos impositivos correctamente

---

##### Caso C: Autónomo (Prioridad 3 - Complejidad Alta)
- **Perfil**: Profesional con ingresos de actividad económica
- **Parámetros**:
  - Ingresos actividad: €55.000
  - Gastos documentados: €22.000
  - Base reducida: si aplica
  - Estimación vs real
  - Cuotas pagadas

**Pruebas Específicas**:
- [ ] Valida documentación de gastos
- [ ] Detecta gastos sin justificante (bloqueados)
- [ ] Calcula proporción de gastos vs ingresos
- [ ] Advierte si gastos > 45% de ingresos
- [ ] Sugiere deducción por rentas bajas si aplica

---

**Tareas de Testing**:
1. [ ] Preparar borradores de prueba para cada caso
2. [ ] Ejecutar agente Ciudadano con cada caso
3. [ ] Validar resultados contra cálculos manuales
4. [ ] Registrar discrepancias
5. [ ] Ejecutar agente Asesor con casos múltiples
6. [ ] Validar reportes y documentación

**Criterios de Aceptación**:
- [ ] Caso A: 100% de precisión
- [ ] Caso B: 98% de precisión (márgenes por redondeo)
- [ ] Caso C: 95% de precisión (complejidad mayor)
- [ ] Todas las escaladas funcionan correctamente
- [ ] No hay crashes ni comportamientos inesperados

**Entregable**: Reporte de testing + Log de cambios realizados

---

#### Sprint 5.2: Optimización y Documentación Final

**Descripción**: Perfeccionar sistema y preparar para producción.

**Tareas**:
1. [ ] Performance tuning
   - Optimizar parsing de borradores
   - Mejorar velocidad de análisis
   - Reducir latencia de respuestas

2. [ ] Documentación técnica completa
   - Arquitectura de sistema
   - API de cada skill
   - Flujos de datos
   - Manejo de errores

3. [ ] Manual de usuario
   - Guía rápida para modalidad Ciudadano
   - Guía profesional para modalidad Asesor
   - FAQ y troubleshooting
   - Contactos de soporte

4. [ ] Preparación para producción
   - Validaciones de seguridad
   - Manejo de datos sensibles
   - Logs y auditoría
   - Plan de disaster recovery

5. [ ] Capacitación de usuarios
   - Webinar para modalidad Ciudadano
   - Capacitación profesional para Asesores
   - Material de referencia

**Criterios de Aceptación**:
- [ ] Documentación completa y clara
- [ ] Sistema pasa validaciones de seguridad
- [ ] Manual de usuario cubre 95%+ de preguntas
- [ ] Listo para despliegue a producción

**Entregable**: Sistema completo listo para producción

---

## 🚀 PRÓXIMOS PASOS INMEDIATOS

### Semana 1 (del 12-18 de Abril, 2026)

**Semana 1 - Día 1-3: Skill 1 (Marco Legal)**
1. Crear archivo `SKILL_1_Marco_Legal.md`
2. Documentar artículos principales de Ley IRPF 45/2022
3. Crear tablas de deducibles 2025-2029
4. Establecer matriz de riesgo fiscal
5. Recopilar referencias BOE y AEAT

**Semana 1 - Día 4-5: Skill 2 (Parser)**
1. Crear `parser_borrador.py`
2. Implementar parseo de esquema XSD
3. Crear validaciones de coherencia
4. Implementar comparador usuario vs AEAT

**Semana 1 - Resultado**: Dos archivos core + test cases

---

## 📊 MATRIZ DE RIESGOS DEL PROYECTO

| Riesgo | Probabilidad | Impacto | Mitigación |
|--------|-------------|--------|-----------|
| Cambios normativa AEAT mid-project | Baja | Alto | Mantener actualización semanal de normativa |
| Complejidad de casos no anticipados | Media | Medio | Escalada a asesor humano |
| Performance en análisis masivo | Media | Medio | Optimización iterativa |
| Falta de borradores reales para testing | Baja | Alto | Crear casos de prueba sintéticos |

---

## ✅ CRITERIOS DE ÉXITO

Al final de cada fase:

**Fase 1**: ✅ Skills 1 y 2 funcionales + documentación normativa completa

**Fase 2**: ✅ Skills 3 y 4 funcionales + lógica de análisis validada

**Fase 3**: ✅ Skill 5 funcional + guías claras para usuario

**Fase 4**: ✅ Agentes Ciudadano y Asesor operacionales en Claude Code

**Fase 5**: ✅ Sistema testing completo + documentación lista + listo para producción

---

## 📞 CONTACTOS Y ESCALADAS

- **Preguntas normativa**: AEAT Portal de Desarrolladores, Manual Práctico AEAT
- **Casos complejos**: Asesor fiscal profesional externo
- **Cambios urgentes**: Revisar AEAT cada semana (BOE)

---

## 📝 NOTAS FINALES

Este plan es flexible y puede ajustarse según:
- Cambios en normativa
- Feedback de usuarios piloto
- Cambios en prioridades de negocio
- Nuevos requisitos identificados durante desarrollo

**Próxima revisión del plan**: Al final de cada semana

**Documento vigente desde**: 12 de Abril, 2026
