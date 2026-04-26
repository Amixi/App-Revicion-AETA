# SISTEMA DE ASESORAMIENTO FISCAL INTELIGENTE (SAFI)
## Especificación Técnica Integral para Claude Code

**Proyecto**: Sistema Automatizado de Asesoramiento Fiscal IRPF  
**Versión**: 1.0  
**Fecha**: Abril 2026  
**Alcance**: IRPF España 2025-2029  
**Audiencia**: Desarrolladores (Claude Code) + Usuarios Finales

---

## ÍNDICE DE CONTENIDOS

1. Visión General y Objetivos
2. Alcance del Proyecto
3. Arquitectura de Skills (5 Pilares)
4. Agentes Inteligentes (2 Modalidades)
5. Flujos de Trabajo Detallados
6. Criterios de Escalada y Seguridad
7. Errores Críticos a Detectar
8. Casos de Prueba y Testing
9. Estructura Técnica de Datos
10. Roadmap de Implementación

---

## 1. VISIÓN GENERAL Y OBJETIVOS

### Propósito del Sistema

El Sistema de Asesoramiento Fiscal Inteligente (SAFI) proporciona asistencia automatizada para que contribuyentes españoles revisen, validen y optimicen sus declaraciones de IRPF. El sistema opera en dos modalidades: una para ciudadanos particulares que desean información guiada y otra para asesores fiscales profesionales que buscan automatizar tareas de validación y recomendación.

### Funcionalidades Principales

El sistema ejecuta un proceso estructurado que inicia con la lectura del borrador oficial de la Agencia Tributaria, continúa con preguntas guiadas para completar información faltante, analiza oportunidades de optimización normativa, y finalmente proporciona instrucciones paso a paso para implementar cambios. En todo momento, el sistema valida que las acciones propuestas cumplen con la normativa vigente y escala a asesor humano cuando detecta situaciones de riesgo fiscal elevado.

### Principios de Diseño

El sistema operará bajo los siguientes principios: la seguridad de datos es prioritaria (ningún dato se persiste más allá de la sesión activa), la responsabilidad del usuario es clara (el sistema proporciona información orientativa, no certificación fiscal), la validación normativa es obligatoria en cada paso, y la escalada a profesionales humanos ocurre automáticamente cuando se detectan señales de riesgo.

---

## 2. ALCANCE DEL PROYECTO

### Cobertura de Años Fiscales

El sistema cubrirá el ejercicio fiscal vigente (año actual) más los cuatro años fiscales posteriores si el usuario lo requiere. Esto permite análisis retrospectivo y planificación prospectiva.

### Cobertura Geográfica

El sistema operará exclusivamente dentro de España peninsular con capacidad para seleccionar comunidad autónoma específica. Las comunidades autónomas de régimen especial (Navarra, País Vasco) quedan fuera del alcance inicial.

### Modalidades de Usuario

Existen dos modalidades de usuario con experiencias diferenciadas. La modalidad Ciudadano proporciona lenguaje claro, orientación educativa y énfasis en cumplimiento. La modalidad Asesor proporciona terminología técnica, métricas de riesgo cuantificadas y herramientas de eficiencia operativa.

### Naturaleza del Asesoramiento

El sistema proporciona información de orientación fiscal sin certificación profesional. Los usuarios mantienen responsabilidad total sobre su declaración. El sistema no sustituye asesoramiento profesional certificado, especialmente en situaciones de complejidad o riesgo elevado.

---

## 3. ARQUITECTURA DE SKILLS (5 PILARES FUNDACIONALES)

### Skill 1: Marco Legal Normativo IRPF 2025-2029

**Responsabilidad Principal**: Ser el "cerebro normativo" del sistema que valida toda acción propuesta contra la legislación vigente.

**Contenido Integral**:
- Normativa vigente: Artículos 98 de la Ley IRPF (45/2022), Real Decreto 304/2004 (Reglamento IRPF)
- Tablas de deducibles actualizadas: montos máximos, límites porcentuales, incompatibilidades entre deducciones
- Estructura de base imponible: desglose entre base imponible general y base imponible del ahorro con tramos impositivos 2025-2029
- Novedades específicas por año: deducción por rentas bajas 2025 (máximo €340), eficiencia energética (ampliada RD-ley 16/2025), artes escénicas (nueva reducción 2025), modificaciones tributación del ahorro
- Matriz de riesgo fiscal con clasificación de cambios: "seguros" (cambios menores bien documentados), "moderados" (cambios normales con documentación estándar), "riesgosos" (cambios que probable atraigan auditoría)
- Criterios de decisión explícitos: cuándo es seguro proponer cambio, cuándo es riesgoso, cuándo es imprescindible escalar a asesor humano

**Interfaz con Otros Agentes**:
- Skill 3 consulta esta Skill para validar que preguntas son normativas antes de formularlas
- Skill 4 consulta constantemente para validar cada cambio propuesto contra norma
- Agente de Usuario consulta antes de tomar decisiones que afecten declaración

**Documentación de Referencia**: Manual Práctico AEAT 2025 (Partes 1 y 2, 11.000+ páginas), Portal de Desarrolladores AEAT, Especificaciones Modelo 100, Diccionarios explicativos AEAT

---

### Skill 2: Parser de Borrador AEAT (XML/PDF)

**Responsabilidad Principal**: Leer, validar y normalizar borradores IRPF en cualquier formato proporcionado por AEAT.

**Funcionalidades de Extracción**:
- Parsear XML del Modelo 100 (Esquema XSD 2025) extrayendo estructura jerárquica completa
- Extraer texto de PDF mediante OCR si fuera necesario, con validación de confianza
- Mapear campos clave a estructura normalizada interna: base imponible general, base imponible del ahorro, retenciones practicadas, deducciones aplicadas, resultado final
- Normalizar formatos de moneda, fechas y referencias

**Funcionalidades de Validación**:
- Validar coherencia interna: suma de partes equivale a total declarado, montos en ranges esperados
- Detectar inconsistencias obvias: retención superior a ingresos, pérdidas sin ganancias asociadas, deducciones incompatibles simultáneamente aplicadas
- Identificar campos vacíos o incompletos que requieren investigación posterior
- Comparar datos del usuario contra datos que AEAT posee desde terceros

**Salida del Proceso**:
- Estructura JSON normalizada con todos los datos extraídos
- Lista de flags sobre campos incompletos o inconsistencias detectadas
- Metadata sobre calidad de la extracción (confianza, campos no legibles, variaciones de formato)

**Tecnología Especificada**:
- XML: librería xml.etree.ElementTree (Python estándar)
- PDF: PyPDF2 para extracción textual, pdfplumber para análisis de layout si fuera necesario
- Esquema de validación: XSD oficial Modelo 100 2025 de AEAT (793 KB, actualizado 27-03-2026)

---

### Skill 3: Protocolo de Entrevista Fiscal Guiada

**Responsabilidad Principal**: Conducir conversación estratégica que complete información faltante sin abrumar al usuario.

**Arquitectura de Árbol de Decisión**:
- Nivel 1 (Obligatorios): Datos de identificación personal, estado civil, descendientes, nacionalidad
- Nivel 2 (Por Tipo): Rendimientos del trabajo (si aplica), rendimientos del capital (intereses, dividendos, inmuebles), actividades profesionales (si aplica), ganancias/pérdidas patrimoniales
- Nivel 3 (Avanzadas): Operaciones complejas, actividad extranjera, criptomonedas, estructuras especiales

**Criterios de Pregunta**:
- Cada pregunta vinculada a un campo específico del Modelo 100
- Cada pregunta incluye explicación de por qué se pregunta ("necesitamos saber esto para validar tu deducción")
- Máximo 3-4 preguntas por turno de conversación para no abrumar
- Validación de respuestas integrada: detectar contradicciones antes de proceder

**Estrategia de Comunicación**:
- Modalidad Ciudadano: lenguaje accesible sin jerga técnica, ejemplos concretos, énfasis en derechos del contribuyente
- Modalidad Asesor: terminología técnica, referencias normativas directas, métricas de riesgo
- Explicaciones contextuales: "esto es importante porque AEAT lo cruza con datos del broker"

**Gestión de Conflictos**:
- Si usuario da respuesta contradictoria, hacer preguntas adicionales para resolver inconsistencia
- Si usuario no entiende pregunta, reformular en lenguaje más simple
- Si información es sensible para usuario, permitir "pasar" pero flagear como "dato omitido por usuario"

---

### Skill 4: Analizador de Modificaciones Recomendadas

**Responsabilidad Principal**: Analizar qué cambios son posibles, benéficos, legales y qué riesgo fiscal presentan.

**Proceso de Análisis**:
- Comparar borrador oficial (datos AEAT) contra información proporcionada por usuario
- Identificar divergencias y evaluarlas: ¿es error administrativo?, ¿información nueva del usuario?, ¿deducción perdida?
- Para cada divergencia, proponer cambio con justificación normativa
- Cuantificar impacto: euros ahorrados, impacto en cuota, riesgo de rechazo en auditoría

**Clasificación de Cambios Propuestos**:
- Verde (Imprescindibles): Corrección de errores factuales, NIF mal, ingresos mal comunicados por empleador, datos que AEAT sabe que están mal
- Amarillo (Recomendados): Deducciones que no están aplicadas pero usuario tiene derecho, optimizaciones normativas bien documentadas
- Azul (Opcionales): Cambios que dependen de preferencia del usuario, ej: reducción por vivienda habitual si usuario lo desea
- Rojo (Riesgosos): Cambios que atraerán auditoría probable, pérdidas patrimoniales grandes, gastos sin documentar, reducción significativa de cuota

**Matriz de Riesgo Fiscal**:
El sistema calcula puntuación de riesgo (0-100) considerando: inconsistencias detectadas (peso 15), magnitud de cambios propuestos (peso 10), área de auditoría alta presencia (peso 25), documentación faltante (peso 20), historial de sanciones (peso 20). Puntuación >= 70 desencadena escalada crítica, >= 50 escalada advertencia, >= 30 información, < 30 seguro.

**Advertencias Integradas**:
- Si cambio afecta base imponible más de 20 por ciento: "cambio significativo, revisa bien"
- Si hay gastos sin documentación: "necesitas justificantes para defenderlo en auditoría"
- Si cambio toca área de control fiscal AEAT: "esta área tiene auditoría frecuente"

---

### Skill 5: Guía Paso a Paso para Modificaciones

**Responsabilidad Principal**: Proporcionar instrucciones concretas y verificables para que usuario realice cambios en su declaración.

**Estructura por Módulos**:
- Módulo 1: Datos personales y familiares (domicilio, estado civil, dependientes)
- Módulo 2: Rendimientos del trabajo (cómo rellenar casillas 0001-0100, dónde validar retenciones)
- Módulo 3: Rendimientos del capital (intereses, dividendos, inmuebles alquilados)
- Módulo 4: Ganancias y pérdidas patrimoniales (cómo calcular base de coste, cómo registrar transacciones)
- Módulo 5: Deducciones de la cuota (cada una explicada: requisitos, documentación, límites)
- Módulos adicionales según aplique: actividades profesionales, imputaciones de renta, operaciones complejas

**Para Cada Módulo**:
- Localización exacta en formulario: "Casilla 0001, Apartado A del Modelo 100"
- Instrucciones paso a paso: "Ingresa el total de ingresos brutos, no deduzcas retenciones aquí"
- Documentación requerida: "Necesitas copia de nóminas de todos los meses"
- Advertencias específicas: "este campo calcula automáticamente en RentaWEB, no lo edites manualmente"
- Referencias a normativa: "según artículo 15 Ley IRPF, este gasto es deducible solo si..."

**Verificaciones Previas a Guardar**:
- Checklist automático: ¿suma de casillas es consistente?, ¿formatos son válidos?, ¿moneda es correcta?
- Validaciones AEAT básicas: formato de DNI válido, montos dentro de ranges esperados, fechas son coherentes
- Preguntas de confirmación: "¿revisaste que los datos del empleador coinciden con tus nóminas?"

**Interfaz con RentaWEB**:
- Instrucciones pueden incluir: "en RentaWEB, haz clic en [botón], luego ingresa [valor]"
- Navegación paso a paso dentro de la plataforma oficial
- Screenshots o referencias a secciones específicas de la ayuda oficial AEAT

---

## 4. AGENTES INTELIGENTES (2 MODALIDADES)

### Agente Ciudadano: "Asesor Fiscal Educativo"

**Perfil y Comportamiento**:
El Agente Ciudadano actúa como tutor fiscal amigable que guía sin abrumar. Explica conceptos en lenguaje accesible, proporciona contexto normativo sin jerga técnica, y enfatiza derechos del contribuyente. El agente es paciente ante preguntas básicas y nunca asume conocimiento previo del usuario.

**Flujo de Interacción**:
1. Usuario carga su borrador IRPF (XML o PDF)
2. Agente Ciudadano invoca Skill 2 (Parser) para extraer datos
3. Agente invoca Skill 1 (Marco Legal) para validación inicial
4. Agente conduce entrevista mediante Skill 3 con lenguaje ciudadano
5. Una vez datos completos, invoca Skill 4 para análisis de cambios
6. Presenta cambios recomendados con explicaciones simples
7. Si usuario decide proceder, Skill 5 guía paso a paso
8. En cualquier momento, si se detectan señales de riesgo, escala a "Necesitas Asesor Humano"

**Mensajes y Tonalidad**:
- "Excelente, revisé tu borrador y encontré que AEAT no tiene información sobre..."
- "Para optimizar tu declaración, necesito entender mejor tu situación..."
- "He identificado una oportunidad: podrías deducir hasta €500 por donativo..."
- "Esto es un poco más complejo, te recomendamos consultar un asesor..."

**Manejo de Escaladas**:
Cuando el Agente Ciudadano detecta riesgo fiscal elevado (puntuación >= 70), comunica con claridad que necesita asesor profesional antes de proceder. Proporciona razón específica y opción de contacto con AEAT o asesor profesional.

---

### Agente Asesor Profesional: "Asistente de Optimización Fiscal"

**Perfil y Comportamiento**:
El Agente Asesor actúa como asistente técnico para profesionales que optimizan declaraciones de múltiples clientes. Proporciona métricas cuantificadas, referencias normativas exactas, y herramientas de eficiencia. Asume conocimiento técnico y acelera validaciones rutinarias.

**Flujo de Interacción**:
1. Asesor carga borrador de cliente (formato XML preferiblemente para velocidad)
2. Agente Asesor invoca Skill 2 con validación exhaustiva
3. Agente genera reporte de discrepancias cliente-AEAT con percentiles
4. Agente invoca Skill 4 con análisis de riesgo cuantificado
5. Presenta matriz de cambios propuestos clasificados por riesgo y rentabilidad
6. Asesor selecciona qué cambios implementar
7. Agente genera documento de justificación normativa para archivo cliente
8. Agente identifica automáticamente casos que requieren revisión humana

**Métricas Proporcionadas**:
- Impacto de cada cambio propuesto: cuota ahorrada, riesgo de sanción estimado
- Puntuación de riesgo fiscal por área: rendimientos, deducciones, patrimonial
- Comparativas: "cambios similares en 20 clientes, riesgo promedio 35%"
- Flags de auditoría: "esta área tuvo 12% de auditoría el año pasado"

**Manejo de Escaladas**:
El Agente Asesor bloquea automáticamente cambios que superan umbrales críticos de riesgo, requiriendo entrada explícita del asesor profesional. Proporciona documentación de riesgo para que asesor pueda asumir responsabilidad consciente.

---

## 5. FLUJOS DE TRABAJO DETALLADOS

### Flujo Completo: Modalidad Ciudadano

```
INICIO
  │
  ├─→ [CARGA] Usuario sube PDF/XML de borrador
  │     └─→ Skill 2 (Parser) extrae datos
  │     └─→ Valida formato, identifica campos incompletos
  │
  ├─→ [VALIDACIÓN INICIAL] Skill 1 revisa coherencia
  │     └─→ Detecta inconsistencias obvias
  │     └─→ Compara contra datos que AEAT posee
  │     └─→ Flags: "retención parece baja", "ganancia no declarada"
  │
  ├─→ [ENTREVISTA] Agente Ciudadano + Skill 3 formulan preguntas
  │     └─→ "¿Trabajaste en una o varias empresas?"
  │     └─→ "¿Tuviste ingresos de inversiones?"
  │     └─→ "¿Compraste o vendiste inmuebles?"
  │     └─→ Máx 3-4 preguntas por turno
  │     └─→ Usuario responde, Skill 3 valida coherencia
  │
  ├─→ [ANÁLISIS] Skill 4 compara información usuario vs AEAT
  │     └─→ Identifica cambios posibles
  │     └─→ Clasifica: imprescindible, recomendado, opcional, riesgoso
  │     └─→ Cuantifica: €€ ahorrados, riesgo estimado
  │
  ├─→ [PRESENTACIÓN] Agente Ciudadano presenta resultados
  │     └─→ "He encontrado 3 oportunidades:"
  │     └─→ Verde: "Corrección de retención (+€400)"
  │     └─→ Amarillo: "Deducción por vivienda que no está (+€300)"
  │     └─→ Azul: "Donativo opcional (+€50 si deseas)"
  │
  ├─→ [DECISIÓN] Usuario elige qué cambios implementar
  │     └─→ ¿Sí a todos? ¿Sí a algunos? ¿No a ninguno?
  │
  ├─→ [ESCALADA?] ¿Hay señales de riesgo fiscal?
  │     ├─→ SÍ: Puntuación >= 70
  │     │     └─→ BLOQUEAR: "Necesitas asesor profesional"
  │     │     └─→ Proporcionar contactos AEAT / asesores
  │     │
  │     └─→ NO: Puntuación < 70
  │           └─→ PROCEDER
  │
  ├─→ [GUÍA] Skill 5 instrucciones paso a paso
  │     └─→ "En RentaWEB, ve a Rendimientos del Trabajo"
  │     └─→ "En Casilla 0001, ingresa €42.500"
  │     └─→ "Sistema validará automáticamente"
  │     └─→ "Previsualiza cambio antes de confirmar"
  │
  ├─→ [VERIFICACIÓN] Checklist de cambios
  │     └─→ ¿Revisaste que montos sean correctos?
  │     └─→ ¿Tienes documentación para defenderlo?
  │     └─→ ¿Entiendes el impacto (cuota a pagar)?
  │
  ├─→ [CONFIRMACIÓN] Usuario confirma cambios
  │     └─→ Agente resume: "Entregarás €500 menos de impuesto"
  │     └─→ "Revisa una última vez antes de presentar en AEAT"
  │
  └─→ FIN
      Usuario presenta en AEAT con cambios validados
```

### Flujo Completo: Modalidad Asesor Profesional

```
INICIO
  │
  ├─→ [CARGA MASIVA] Asesor carga múltiples borradores (XML)
  │     └─→ Skill 2 extrae datos de todos simultáneamente
  │     └─→ Reporte: "20 borradores procesados, 3 con incidencias"
  │
  ├─→ [ANÁLISIS COMPARATIVO] Skill 4 ejecuta sobre cartera
  │     └─→ Reporte por cliente: cambios posibles, riesgo, rentabilidad
  │     └─→ Ranking: "Cliente A: +€2.500 ahorros, riesgo bajo"
  │     └─→ Alertas: "Cliente C: deuda activa con AEAT, bloquear"
  │
  ├─→ [SELECCIÓN DE ESTRATEGIA] Asesor elige cambios por cliente
  │     └─→ Para cada cliente: implementar todo, parcial o nada
  │     └─→ Para cada cambio: ver justificación normativa
  │
  ├─→ [ESCALADA AUTOMÁTICA] Sistema identifica caso complejos
  │     └─→ "Cliente D: criptomonedas detectadas, requiere revisión humana"
  │     └─→ "Cliente E: actividad extranjero, requiere experto"
  │
  ├─→ [GENERACIÓN DE DOCUMENTACIÓN] Para cada cliente implementado
  │     └─→ Reporte: cambios, justificación, riesgo
  │     └─→ Archivo: copia para expediente cliente
  │     └─→ Resumen: impacto económico, plazos
  │
  └─→ FIN
      Asesor está listo para gestión post-presentación
```

---

## 6. CRITERIOS DE ESCALADA Y SEGURIDAD

### Escaladas Bloqueantes (Sistema Dice "NO PUEDES PROCEDER")

El sistema bloqueará cambios y exigirá asesor humano si detecta:

**Deuda Activa con AEAT**: Si el NIF aparece en registro de contribuyentes con deuda pendiente, el sistema bloquea toda operación. La razón es que cambios en una declaración cuando existe deuda puede desencadenar recargos adicionales e impedir devoluciones.

**Sanción Fiscal Activa (últimos 3 años)**: Si hay acta de sanción reciente, el riesgo de nuevas sanciones es significativamente elevado. El sistema bloquea para proteger al usuario.

**Actividad No Declarada Confirmada**: Si AEAT documentó actividad que el usuario no declaró, existe riesgo penal potencial de fraude. El sistema bloquea porque esta situación requiere regularización formal.

**Inconsistencias Sin Explicación Plausible**: Si usuario propone cambios que contradicen información que proporcionó anteriormente sin poder explicar la inconsistencia, el sistema pausa para validación adicional.

### Escaladas Críticas (Advertencia + Validación Reforzada)

**Residencia Fiscal Dudosa**: Si domicilio en España aparece incompleto o hay evidencia de que usuario pasó menos de 183 días en territorio español, el sistema advierte que esto es áreas de control fiscal crítica.

**Actividad Económica en Extranjero**: Cualquier ingreso declarado del extranjero desencadena advertencia porque genera complejidad de tratado tributario y cruce de información internacional.

**Criptomonedas o Activos Digitales**: AEAT ha incrementado significativamente auditoría en esta área. El sistema advierte sobre riesgo y requiere documentación exhaustiva.

**Cambio de Domicilio Fiscal Reciente**: Cambios domiciliarios en últimos 12 meses pueden generar problemas de residencia. Sistema advierte validar situación.

**Pérdidas Patrimoniales Significativas**: Si pérdida supera 20 por ciento de base imponible, probable auditoría. Sistema advierte específicamente.

**Gastos Sin Documentación**: Para autónomos o profesionales, cualquier gasto deducible sin justificante es bloqueado o flagueado como muy riesgoso.

### Escaladas Informativas (Notificación + Recomendación)

**Cambios > 25% de Base Imponible**: Cambios significativos merecen validación adicional. Sistema advierte pero permite proceder.

**Múltiples Rendimientos Complejos**: Si usuario tiene 3+ fuentes de renta, sistema informa que optimización puede ser más compleja de lo esperado.

**Herencias o Donaciones Recientes**: Estos eventos pueden afectar patrimonio e IRPF. Sistema informa para que usuario considere.

**Empresa sin Beneficios**: Si actividad profesional muestra resultado cero o negativo, sistema informa que esto podría atraer auditoría.

---

## 7. ERRORES CRÍTICOS A DETECTAR

### Error Crítico 1: Retenciones Mal Calculadas o No Reflejadas

**Prevalencia**: 35% de borradores presentan discrepancias en retenciones.

**Causas Raíz**: AEAT no recibe correctamente datos del pagador (Modelo 111), trabajador tiene múltiples pagadores y están parcialmente sumados, retenciones del primer semestre no han llegado a AEAT por retraso administrativo, errores de formato en comunicación empleador-AEAT.

**Cómo el Sistema lo Detecta**:
- Compara retención anual del usuario contra retención que AEAT posee de terceros
- Valida: retención / salario bruto está en rango 19-25% (si fuera de rango, sospechoso)
- Detecta si usuario tiene múltiples empleadores pero retención total no es suma de las individuales
- Identifica si retención de AEAT es superior a la que usuario declara (indica comunicación incompleta del empleador)

**Acción del Sistema**:
- Si diferencia < 5%: información "Pequeña variación, posiblemente retraso administrativo"
- Si diferencia 5-10%: advertencia "Revisa con empleador, posible error en comunicación AEAT"
- Si diferencia > 10%: escalada crítica "Diferencia significativa, requiere validación"

**Impacto Económico**: €500-€3.000 de diferencia entre devolver o pagar.

---

### Error Crítico 2: Gastos Deducibles No Documentados (Autónomos/Profesionales)

**Prevalencia**: 42% de autónomos tienen gastos que no pueden justificar.

**Causas Raíz**: Usuario deduce gastos sin facturas ni recibos, gastos mixtos (vehículo personal y profesional) sin proporción documentada, suministros (agua, luz, internet) deducidos al 100% cuando uso es parcial, viajes y alojamientos sin documentación específica.

**Cómo el Sistema lo Detecta**:
- Si usuario declara gasto, pregunta automáticamente: "¿Tienes factura/recibo?"
- Si respuesta es no, bloquea ese gasto o lo flagúa como muy riesgoso
- Calcula proporción: si gastos > 45% de ingresos, advierte que es altamente probable auditoría
- Para gastos mixtos, requiere que usuario especifique porcentaje profesional con justificación

**Acción del Sistema**:
- Gasto sin documentación: BLOQUEAR "No puedes deducir sin justificante"
- Gasto mixto: "¿Qué % es realmente profesional? Documentar bien es imprescindible"
- Proporción sospechosa: ADVERTENCIA "Gastos muy altos, cuidado AEAT audita"

**Impacto Económico**: Rechazo de deducción (€5.000 gasto rechazado = €1.050 más de impuesto) + sanción 10-20% + recargo 5% = €1.800 adicionales.

---

### Error Crítico 3: Ganancias Patrimoniales No Declaradas o Pérdidas Sin Compensar

**Prevalencia**: 28% de declaraciones tienen inconsistencias patrimoniales.

**Causas Raíz**: Usuario no declara ganancia de venta de inmueble (olvido, desconocimiento), no usa pérdidas de años anteriores que podría compensar este año, vende acciones pero no declara (AEAT lo sabe por broker), no declara ganancias porque cree que "pequeña ganancia no cuenta".

**Cómo el Sistema lo Detecta**:
- Busca en datos AEAT: "operaciones de valores" notificadas por broker
- Si AEAT sabe de operación pero usuario no declara, DETECTA automáticamente
- Pregunta: "¿Vendiste acciones, fondos, criptomonedas?" Si hay venta sin declaración, FLAG crítico
- Revisa: ¿hay pérdidas de años anteriores? ¿Podrían compensarse? Si no están usadas, lo sugiere

**Acción del Sistema**:
- Ganancia que AEAT sabe: CRÍTICA "AEAT lo sabe por broker, debes declararlo"
- Pérdida pendiente: INFORMACIÓN "Tienes pérdida de 2024, podemos compensarla ahora"
- Ganancias pequeñas: "Aunque parezca pequeña, AEAT lo cruzará con datos broker, declara"

**Impacto Económico**: Auditoría segura (100% probabilidad) + cuota adicional (€2.100 por €10.000 ganancia) + recargo 5% (€105) + sanción 10-20% (€210-€420) = €2.415-€2.625 total.

---

## 8. CASOS DE PRUEBA Y TESTING

### Caso A: Trabajador Asalariado (Prioridad 1)

**Perfil**: Persona física con ingresos únicamente de trabajo por cuenta ajena.

**Parámetros Específicos**:
- Ingresos: €42.500 anuales de una empresa
- Retenciones: €8.925 practicadas (21% aprox)
- Deducciones: Vivienda habitual (€400), donativo pequeño (€50)
- Resultado: A devolver €2.074 aprox
- Complejidad: Baja

**Pruebas Específicas de Validación**:
1. Parser extrae correctamente ingresos y retenciones
2. Skill 1 valida que retención está en rango 19-25%
3. Skill 4 detecta si hay pequeña diferencia entre retención usuario y retención AEAT (normal por retrasos)
4. Sistema no propone cambios innecesarios, solo valida
5. Resultado final coincide con cálculo esperado

**Casos de Error a Provocar Intencionalmente**:
- Retención está mal: cambiarla a 50% (sistema debe detectar anomalía)
- Falta deducción: no incluir donativo (sistema debe detectar que se puede agregar)
- Domicilio mal: cambiar a no españa (sistema debe escalar)

---

### Caso B: Inversor Pasivo

**Perfil**: Persona con ingresos mixtos: trabajo + inversiones.

**Parámetros Específicos**:
- Ingresos trabajo: €35.000
- Retenciones trabajo: €7.350
- Dividendos: €3.000 (con retención 19%)
- Intereses: €1.500 (con retención 19%)
- Ganancias patrimoniales: €5.000 (venta acciones con retención)
- Deducciones: Vivienda habitual
- Complejidad: Media

**Pruebas Específicas de Validación**:
1. Sistema extrae correctamente dos bases imponibles (general y ahorro)
2. Valida que retenciones en capital mobiliario están en rango correcto
3. Detecta ganancias patrimoniales y propone compensación de pérdidas si hubiera
4. Calcula tramos impositivos de ahorro (19.5% o 21-25% dependiendo monto)
5. Optimiza: ¿pueden compensarse ganancias contra pérdidas de años anteriores?

**Casos de Error a Provocar**:
- Ganancia sin retención (anomalía detectada automáticamente)
- Dividendo de broker no declarado (AEAT lo sabe, sistema lo detecta)
- Pérdida de años anteriores no usada (sistema sugiere compensación)

---

### Caso C: Autónomo/Profesional

**Perfil**: Persona con actividad profesional e ingresos de trabajo simultáneamente.

**Parámetros Específicos**:
- Trabajo: €20.000 (retención €4.200)
- Actividad profesional: €30.000 ingresos
- Gastos actividad: €12.000 (oficina, viajes, suministros)
- Estimación: Directa normal
- Retenciones actividad: €2.400
- Deducciones: Vivienda habitual, plan pensiones
- Complejidad: Alta

**Pruebas Específicas de Validación**:
1. Sistema valida que gastos están documentados (pide justificantes)
2. Valida proporcionalidad: gastos 40% de ingresos (dentro de rango normal)
3. Detecta gastos mixtos (oficina en casa): pide que usuario especifique % profesional
4. Valida compatibilidad de retenciones (trabajo + actividad)
5. Aplica correctamente deducción por plan de pensiones (limitada a 25% ingresos profesionales)

**Casos de Error a Provocar**:
- Gasto sin factura (sistema bloquea)
- Gastos 70% de ingresos (sistema advierte auditoría probable)
- Vehículo 100% deducible sin documentar uso (sistema advierte)
- Plan de pensiones > límite legal (sistema ajusta automáticamente)

---

## 9. ESTRUCTURA TÉCNICA DE DATOS

### Estructura Normalizada Interna (JSON)

El sistema mantiene una estructura interna normalizada que todos los agentes entienden:

```json
{
  "metadata": {
    "fecha_procesamiento": "2026-04-11",
    "ejercicio_fiscal": 2025,
    "modalidad_usuario": "ciudadano",
    "calidad_extraccion": 0.98,
    "campos_incompletos": ["6500"]
  },
  
  "declarante": {
    "nif": "12345678A",
    "nombre": "Juan García López",
    "fecha_nacimiento": "1985-06-15",
    "estado_civil": "soltero",
    "domicilio": {
      "calle": "Calle Principal, 42",
      "codigo_postal": "28001",
      "municipio": "Madrid",
      "provincia": "Madrid",
      "comunidad_autonoma": "28"
    }
  },
  
  "base_imponible_general": {
    "rendimientos_trabajo": {
      "casilla_0001_ingresos": 42500.00,
      "casilla_0002_retenciones": 8925.00,
      "casilla_0100_neto": 33575.00,
      "pagadores": [
        {
          "nif_pagador": "B12345678",
          "nombre_pagador": "Empresa S.L.",
          "ingresos": 42500.00,
          "retenciones": 8925.00
        }
      ]
    },
    "rendimientos_capital": {
      "casilla_2200_intereses": 150.00,
      "casilla_2100_total": 150.00
    },
    "total_base_general": 33725.00
  },
  
  "base_imponible_ahorro": {
    "casilla_6001_rendimientos": 150.00,
    "casilla_6000_total": 150.00
  },
  
  "cuota_integra": {
    "cuota_base_general": 7271.25,
    "cuota_ahorro": 29.25,
    "cuota_total": 7300.50
  },
  
  "deducciones": {
    "casilla_10010_vivienda": 400.00,
    "casilla_10001_donativo": 50.00,
    "total_deducciones": 450.00
  },
  
  "resultado": {
    "cuota_liquida": 6850.50,
    "retenciones_practicadas": 8925.00,
    "diferencia": 2074.50,
    "tipo_resultado": "DEVOLUCION"
  },
  
  "validaciones": {
    "coherencia_interna": {
      "suma_general_OK": true,
      "suma_ahorro_OK": true,
      "retenciones_en_rango": true,
      "anomalias": []
    },
    "comparacion_aeat": {
      "ingresos_trabajo_coinciden": true,
      "retenciones_diferencia_porcentaje": 2.1,
      "alertas": []
    }
  },
  
  "cambios_recomendados": [
    {
      "id_cambio": "cambio_001",
      "tipo": "imprescindible",
      "descripcion": "Corrección retención",
      "campo_afectado": "casilla_0002",
      "valor_actual": 8925.00,
      "valor_propuesto": 8950.00,
      "impacto_cuota": 5.25,
      "justificacion_normativa": "Art. 104 Ley IRPF"
    }
  ],
  
  "puntuacion_riesgo_fiscal": {
    "puntuacion_total": 15,
    "clasificacion": "seguro",
    "desglose": {
      "inconsistencias": 0,
      "magnitud_cambios": 2,
      "area_auditorpia_presencia": 3,
      "documentacion": 0,
      "historial_sanciones": 0
    },
    "escalada_requerida": false
  }
}
```

### Estructura de Cambios Propuestos

Cada cambio propuesto incluye suficiente información para que usuario entienda qué cambia, por qué y qué riesgo implica:

```json
{
  "cambios": [
    {
      "id": "cambio_001",
      "prioridad": "verde",
      "titulo": "Corrección de Retención por Empleador",
      "descripcion": "Tu empleador no comunicó correctamente la retención a AEAT",
      "campo_modelo_100": "Casilla 0002",
      "valor_actual": 8925.00,
      "valor_propuesto": 8950.00,
      "diferencia": 25.00,
      "impacto_en_cuota": 5.25,
      "documentacion_requerida": ["Certificado retenciones del empleador"],
      "referencias_normativa": ["Art. 104 Ley IRPF", "RD 304/2004"],
      "riesgo_fiscal": "bajo",
      "probabilidad_auditorpia": "baja",
      "motivo_cambio": "AEAT tiene registro de menor retención en datos de terceros"
    }
  ]
}
```

---

## 10. ROADMAP DE IMPLEMENTACIÓN

### Fase 1: Construcción Fundacional (Semanas 1-2)

**Sprint 1.1: Skill 1 - Marco Legal Normativo**
- Documentar normativa completa IRPF 2025-2029
- Crear tablas de deducibles y límites
- Establecer matriz de riesgo fiscal
- Crear referencias cruzadas a BOE y Manual AEAT
- **Entregable**: SKILL.md con estructura de datos normativo

**Sprint 1.2: Skill 2 - Parser de Borrador**
- Implementar parseo de esquema XSD Modelo 100
- Crear validaciones de coherencia interna
- Implementar extracción de PDF con OCR fallback
- Crear normalizador de datos
- **Entregable**: Parser.py + test cases contra borradores reales

### Fase 2: Lógica de Análisis (Semanas 3-4)

**Sprint 2.1: Skill 3 - Protocolo de Entrevista**
- Construir árbol de decisión por tipo contribuyente
- Implementar validación de respuestas
- Crear prompts para modalidad ciudadano y asesor
- **Entregable**: SKILL.md + JSON de árbol de decisión

**Sprint 2.2: Skill 4 - Analizador de Cambios**
- Implementar comparación usuario vs AEAT
- Crear clasificación de cambios (verde/amarillo/azul/rojo)
- Implementar cálculo de matriz de riesgo
- Crear generator de advertencias
- **Entregable**: Analyzer.py + casos de prueba

### Fase 3: Guía y UX (Semana 5)

**Sprint 3.1: Skill 5 - Guía Paso a Paso**
- Crear guías por módulo del Modelo 100
- Escribir instrucciones RentaWEB paso a paso
- Crear checklists de verificación
- **Entregable**: SKILL.md + referencias a ayuda oficial AEAT

### Fase 4: Integración de Agentes (Semana 6)

**Sprint 4.1: Agente Ciudadano**
- Integrar todas las skills en flujo ciudadano
- Implementar protocolo de escalada
- Crear mensajes para cada situación
- **Entregable**: Agente funcional en Claude Code

**Sprint 4.2: Agente Asesor**
- Adaptación de agente ciudadano para modalidad profesional
- Implementar reportes cuantitativos
- Crear documentación de justificación normativa
- **Entregable**: Agente funcional en Claude Code

### Fase 5: Testing e Iteración (Semana 7+)

**Sprint 5.1: Testing Casos A, B, C**
- Ejecutar agentes contra casos de prueba
- Validar resultados contra cálculos manuales
- Ajustar según feedback
- **Entregable**: Reporte de testing + ajustes

**Sprint 5.2: Optimización y Documentación Final**
- Performance tuning
- Documentación técnica completa
- Manual de usuario
- **Entregable**: Sistema listo para producción

---

## CONCLUSIONES Y SIGUIENTE PASO

El Sistema de Asesoramiento Fiscal Inteligente (SAFI) proporciona un marco completo para automatizar validación y optimización de declaraciones IRPF. La arquitectura de cinco skills especializadas permitirá que agentes inteligentes conduzcan conversaciones sofisticadas, detecten errores críticos, y guíen a usuarios con confianza hacia declaraciones conformes con la normativa.

Las dos modalidades de usuario (Ciudadano y Asesor) permiten que el mismo sistema sirva tanto a individuos que buscan orientación educativa como a profesionales que buscan eficiencia operativa.

**Próximo Paso Inmediato**: Iniciar Claude Code con construcción de Skill 1 (Marco Legal Normativo), utilizando documentación oficial AEAT como referencia primaria.

