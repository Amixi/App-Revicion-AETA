---
name: SAFI_Skill_5_Guia_Paso_a_Paso_Implementación
description: Guía detallada paso a paso para implementar cambios fiscales recomendados. Usa este skill al final (después de Skill 4) para generar instrucciones específicas de cómo hacer cada cambio recomendado. El skill toma la matriz de Skill 4 (escenarios simulados con scores) y genera para cada recomendación aceptada: 1) Pasos concretos (checklist), 2) Documentación requerida, 3) Plazo límite (para cumplimiento normativo), 4) Contactos necesarios (asesor, notario, broker, etc.), 5) Presupuesto estimado (si requiere inversión), 6) Riesgo residual. Genera al final plan temporal integrado: cuándo hacer qué cambio, en qué orden, cuáles dependen de otros.
compatibility: Requiere acceso a Skill 4 JSON (escenarios y recomendaciones), referencias sobre procedimientos, regulaciones, contactos profesionales, calendario fiscal
---

# Skill 5: Guía Paso a Paso para Implementación de Cambios

## Propósito

Este skill actúa como el **manual de implementación** del sistema SAFI. Su responsabilidad es:

1. **Desglosar** cada recomendación en pasos concretos
2. **Generar** checklists de implementación
3. **Identificar** documentación y plazos críticos
4. **Asignar** responsables (usuario, asesor, terceros)
5. **Crear** cronograma integrado de cambios

## Entrada

JSON completo de Skill 4:

```json
{
  "analisis_cambios": {...},
  "escenario_actual": {...},
  "escenarios_simulados": [
    {
      "id": "E1",
      "nombre": "Aumentar vivienda a límite",
      "score_retorno": 8,
      "es_no_brainer": true,
      "riesgo_assessment": {"nivel_riesgo": "BAJO"}
    }
  ],
  "opciones_no_brainer": [...],
  "opciones_riesgosas": [...],
  "recomendacion_final": {...}
}
```

---

## Proceso de Generación de Guías

### Paso 1: Seleccionar Recomendaciones Aceptadas

```
ENTRADA: Recomendación de Skill 4
Ejemplo: "E1: Aumentar vivienda a límite, ahorro €1.451"

VALIDAR:
  ¿Usuario aceptó esta recomendación?
  ¿Es "no-brainer" (score ≥7)?
  ¿Hay documentación disponible?

FILTRAR:
  - Incluir: todas las "no-brainer" aceptadas
  - Incluir: riesgosas aceptadas (si usuario confirmó)
  - Excluir: rechazadas o no confirmadas
```

### Paso 2: Para Cada Recomendación, Generar Guía Detallada

**Estructura de Guía:**

#### A. Resumen Ejecutivo

```json
{
  "recomendacion_id": "E1",
  "nombre": "Aumentar deducción vivienda a límite legal",
  "ahorro_estimado": 1451.25,
  "riesgo": "BAJO",
  "esfuerzo_horas": 0.5,
  "costo_implementacion": 0,
  "plazo_limite": "2026-06-30",
  "responsable_principal": "usuario",
  "dependencias": [],
  "prerequisitos": [
    "Tener recibos/facturas de gastos vivienda",
    "Acceso a RentaWEB o gestoría"
  ]
}
```

#### B. Pasos Concretos (Checklist)

```json
{
  "pasos": [
    {
      "numero": 1,
      "accion": "Recopilar documentación de gastos vivienda 2025",
      "descripcion": "Reunir todos los recibos/facturas de: hipoteca, IBI, servicios, seguros",
      "quien": "usuario",
      "tiempo": "0.5 horas",
      "verificacion": "¿Tengo carpeta con todos los documentos?",
      "resultado": "Carpeta 'Vivienda_2025' con archivos"
    },
    {
      "numero": 2,
      "accion": "Calcular suma total de gastos",
      "descripcion": "Sumar importes de todos los recibos. Plantilla Excel proporcionada",
      "quien": "usuario o asesor",
      "tiempo": "0.2 horas",
      "verificacion": "¿Suma ≤ €9.015?",
      "resultado": "Total documentado (ej: €7.500)"
    },
    {
      "numero": 3,
      "accion": "Reportar en RentaWEB o comunicar a gestoría",
      "descripcion": "Si renta tú: accede RentaWEB, módulo deducciones. Si gestoría: envía carpeta",
      "quien": "usuario o gestoría",
      "tiempo": "0.3 horas",
      "verificacion": "¿RentaWEB actualizado o gestoría confirmó recibida?",
      "resultado": "Cambio registrado en borrador"
    },
    {
      "numero": 4,
      "accion": "Guardar comprobante de cambio",
      "descripcion": "Screenshot RentaWEB o email gestoría como comprobante",
      "quien": "usuario",
      "tiempo": "0.1 horas",
      "verificacion": "¿Tengo captura con fecha?",
      "resultado": "Comprobante guardado"
    }
  ]
}
```

#### C. Documentación Requerida

```json
{
  "documentos_requeridos": [
    {
      "tipo": "Facturas/Recibos IBI",
      "cantidad": 1,
      "formato": "PDF o papel",
      "requiere_original": false,
      "plazo_recopilacion": "inmediato",
      "donde_conseguir": "Ayuntamiento o online portal municipal",
      "importancia": "CRÍTICA",
      "contingencia": "Sin IBI: no deducible"
    },
    {
      "tipo": "Recibos servicios (luz, agua, gas, basura)",
      "cantidad": "varios mensuales",
      "formato": "PDF o papel",
      "requiere_original": false,
      "plazo_recopilacion": "inmediato (retroactivo)",
      "donde_conseguir": "Proveedores (web personal o email facturación)",
      "importancia": "CRÍTICA",
      "contingencia": "Sin recibos: no deducible"
    },
    {
      "tipo": "Extracto hipoteca o comunicación banco",
      "cantidad": 1,
      "formato": "PDF",
      "requiere_original": false,
      "plazo_recopilacion": "inmediato",
      "donde_conseguir": "Banco online o llamada servicio cliente",
      "importancia": "CRÍTICA",
      "contingencia": "Sin documentación: no deducible"
    },
    {
      "tipo": "Seguro hogar (póliza)",
      "cantidad": 1,
      "formato": "PDF",
      "requiere_original": false,
      "plazo_recopilacion": "inmediato",
      "donde_conseguir": "Aseguradora o carpeta de contratos",
      "importancia": "MENOR",
      "contingencia": "Sin seguro: gasto no deducible"
    }
  ],
  "plantillas_auxiliares": [
    {
      "tipo": "Hoja de cálculo",
      "nombre": "PLANTILLA_Gastos_Vivienda.xlsx",
      "uso": "Sumar importes mensualmente",
      "ubicacion": "adjunto en email"
    }
  ]
}
```

#### D. Plazo y Calendario

```json
{
  "plazos": {
    "recopilacion_documentos": {
      "inicio": "inmediato",
      "plazo_maximo": "2026-03-31",
      "razon": "RentaWEB cierra para envío el 25 de junio"
    },
    "calculo_suma": {
      "inicio": "después recopilación",
      "plazo_maximo": "2026-04-15",
      "razon": "Buffer antes de reporte"
    },
    "reporte_rentaweb": {
      "inicio": "después calculo",
      "plazo_limite": "2026-06-25",
      "razon": "Última fecha aceptación cambios RentaWEB"
    },
    "revision_final": {
      "inicio": "después reporte",
      "plazo": "antes 30-jun",
      "razon": "Validación antes envío"
    }
  },
  "hitos_criticos": [
    {
      "fecha": "2026-03-31",
      "evento": "Límite recopilación documentos",
      "impacto": "Si no: no hay tiempo",
      "accion": "Alertar usuario en marzo"
    },
    {
      "fecha": "2026-06-25",
      "evento": "Cierre RentaWEB cambios",
      "impacto": "Última oportunidad aceptación",
      "accion": "Recordar con 1 semana anticipación"
    }
  ]
}
```

#### E. Responsables y Contactos

```json
{
  "responsables": [
    {
      "rol": "Usuario/Declarante",
      "responsabilidades": [
        "Recopilar documentación",
        "Verificar suma total",
        "Confirmar en RentaWEB"
      ],
      "disponibilidad": "usuario mismo"
    },
    {
      "rol": "Asesor Fiscal (si aplica)",
      "responsabilidades": [
        "Revisar documentación",
        "Validar cálculos",
        "Enviar a RentaWEB si gestoría"
      ],
      "contacto": "email o teléfono asesor",
      "plazo_respuesta": "48 horas"
    },
    {
      "rol": "Municipio (IBI)",
      "responsabilidades": [
        "Proporcionar certificado IBI 2025"
      ],
      "contacto": "Portal municipal online",
      "plazo": "inmediato (descarga web)"
    }
  ],
  "plantilla_email_asesor": "email_solicitud_revision_vivienda.txt"
}
```

#### F. Presupuesto y Costos

```json
{
  "costos": {
    "documentos": {
      "cantidad": 0,
      "razon": "Descarga gratuita o recibos existentes"
    },
    "gestoría": {
      "cantidad": "variable",
      "rango": "€0-€50",
      "razon": "Si gestoría revisa (muchos hacen gratis)"
    },
    "total": {
      "cantidad": "€0-€50",
      "impacto": "Mínimo vs ahorro €1.451"
    }
  },
  "roi": {
    "ahorro_fiscal": 1451.25,
    "costo_implementacion": 25,
    "neto": 1426.25,
    "roi_porcentaje": 5705
  }
}
```

#### G. Riesgo Residual

```json
{
  "riesgos_residuales": [
    {
      "riesgo": "Documento original rechazado por AEAT",
      "probabilidad": 0.02,
      "impacto": "Auditoría pide original",
      "mitigacion": "Guardar copias escaneadas + originales",
      "plan_contingencia": "Contactar asesor para respuesta AEAT"
    },
    {
      "riesgo": "RentaWEB rechaza formato entrada",
      "probabilidad": 0.05,
      "impacto": "Cambio no aceptado",
      "mitigacion": "Validar formato antes envío",
      "plan_contingencia": "Usar gestoría para envío oficial"
    }
  ]
}
```

---

### Paso 3: Generar Cronograma Integrado

Si usuario aceptó MÚLTIPLES recomendaciones (E1, E2, E3), crear cronograma:

```json
{
  "cronograma_integrado": {
    "titulo": "Plan de Implementación Fiscal 2025 - Marta Fernández",
    "duracion_total": "4 semanas",
    "esfuerzo_total_horas": 2.5,
    "fases": [
      {
        "fase": 1,
        "nombre": "Recopilación Documental",
        "semana": "Semana 1",
        "tareas": [
          "E1: Recopilar facturas vivienda",
          "E3: Descargar extracto broker",
          "E2: Confirmar entidad donativo"
        ],
        "duracion": 1.5,
        "responsables": ["usuario"],
        "documentos_generados": ["Carpeta_Vivienda", "Extracto_Broker", "Comprobante_Donativo"]
      },
      {
        "fase": 2,
        "nombre": "Validación y Cálculos",
        "semana": "Semana 2",
        "tareas": [
          "E1: Sumar gastos vivienda",
          "E2: Calcular límite donativo (10% base)",
          "E3: Validar período tenencia (>1 año)"
        ],
        "duracion": 0.5,
        "responsables": ["usuario", "asesor"],
        "documentos_generados": ["Suma_Vivienda", "Confirmacion_Donativo_OK", "Validacion_Periodo"]
      },
      {
        "fase": 3,
        "nombre": "Reporte en RentaWEB",
        "semana": "Semana 3",
        "tareas": [
          "E1: Actualizar deducción vivienda en RentaWEB",
          "E2: Registrar donativo",
          "E3: Verificar capital mobiliario/ganancias"
        ],
        "duracion": 0.3,
        "responsables": ["usuario o gestoría"],
        "documentos_generados": ["Borrador_RentaWEB_Actualizado"]
      },
      {
        "fase": 4,
        "nombre": "Revisión y Validación Final",
        "semana": "Semana 4",
        "tareas": [
          "E1+E2+E3: Revisar borrador completo",
          "Verificar totales y coherencia",
          "Guardar comprobante cambios"
        ],
        "duracion": 0.2,
        "responsables": ["usuario", "asesor"],
        "documentos_generados": ["Comprobante_Final", "Resumen_Cambios"]
      }
    ],
    "hitos_criticos": [
      {
        "fecha": "2026-03-31",
        "evento": "Recopilación debe estar 100%"
      },
      {
        "fecha": "2026-06-25",
        "evento": "Último día RentaWEB"
      }
    ],
    "dependencias": [
      "E1 no depende de E2 o E3 (independientes)",
      "Pero presentación RentaWEB es secuencial"
    ]
  }
}
```

---

## Formato de Respuesta

SIEMPRE devuelve JSON estructurado:

```json
{
  "guia_implementacion": {
    "nif": "12345678A",
    "año_fiscal": 2025,
    "fecha_generacion": "2026-04-12T15:50:00Z",
    "usuario_modo": "ciudadano|asesor"
  },
  
  "recomendaciones_aceptadas": [
    {
      "id": "E1",
      "nombre": "Vivienda a límite",
      "estado": "ACEPTADA",
      "ahorro": 1451.25,
      "riesgo": "BAJO"
    }
  ],
  
  "guias_detalladas": [
    {
      "recomendacion_id": "E1",
      "resumen": {...},
      "pasos_concretos": {...},
      "documentacion": {...},
      "plazos": {...},
      "responsables": {...},
      "presupuesto": {...},
      "riesgos": {...}
    }
  ],
  
  "cronograma_integrado": {
    "duracion_total_semanas": 4,
    "esfuerzo_total_horas": 2.5,
    "fases": [...],
    "hitos_criticos": [...],
    "camino_critico": [...]
  },
  
  "recursos_auxiliares": {
    "plantillas": [
      {
        "nombre": "PLANTILLA_Gastos_Vivienda.xlsx",
        "proposito": "Cálculo suma gastos",
        "ubicacion": "adjunto"
      }
    ],
    "contactos": [
      {
        "tipo": "Asesor fiscal",
        "nombre": "[nombre usuario]",
        "email": "[email si registrado]",
        "telefono": "[si disponible]"
      }
    ]
  },
  
  "recomendaciones_finales": {
    "estrategia_recomendada": "Secuencial por fase",
    "prioridades": [
      "PRIMERO: Recopilación (crítica, toma tiempo)",
      "SEGUNDO: Cálculos (rápido, pero validación importante)",
      "TERCERO: RentaWEB (antes 25-junio, límite final)"
    ],
    "alertas": [
      "⚠ Plazo crítico: 25-junio cierre RentaWEB"
    ]
  }
}
```

---

## Adaptación por Modo de Usuario

### Modo Ciudadano (Educativo)
```
Características:
  ✓ Lenguaje simple, sin jerga fiscal
  ✓ Pasos muy desglosados (4-5 pasos máximo por cambio)
  ✓ Screenshots exactas de RentaWEB (dónde clickear)
  ✓ Plantillas Excel para cálculos
  ✓ Contactos de primer nivel (asesor, municipio)
  ✓ Alertas claras con fechas límite
  ✓ Focus: cumplimiento normativo + educación
  ✓ Tiempo estimado: 0.5-2 horas por cambio
  
Contenido Incluido:
  - Pasos concretos numerados
  - Checklist de verificación
  - Errores comunes + soluciones
  - Documentación necesaria
  - Plazos críticos (RentaWEB 25-junio)
```

### Modo Asesor (Profesional)
```
Características:
  ✓ Lenguaje técnico normativo
  ✓ Referencias detalladas a artículos de ley
  ✓ Modelos de comunicaciones AEAT formal
  ✓ Estrategia fiscal por tipo de cambio
  ✓ Argumentos defensivos para auditoría
  ✓ Procesos contra-argumentación
  ✓ Coordinación multicliente
  ✓ Focus: optimización + cumplimiento + defensabilidad
  ✓ Tiempo estimado: 1-3 horas coordinación
  
Contenido Incluido (EXPANDIDO):

1. **Referencias Normativas Completas**
   - Artículos Ley 45/2022 aplicables
   - Artículos RD 304/2004 relevantes
   - Instrucciones AEAT específicas por cambio
   - Jurisprudencia (si existe contradicción)
   - Cambios normativos 2022-2026
   
2. **Modelos de Comunicaciones**
   - Email a empleador (retenciones)
   - Carta a banco (hipoteca)
   - Solicitud a broker (certificado dividendos)
   - Notificación a AEAT (si discrepancia)
   - Recurso administrativo (si rechazo)
   
3. **Estrategia Fiscal**
   - Timing óptimo (pagar antes de plazo vs después)
   - Secuencia óptima de cambios
   - Compensaciones cruzadas
   - Aprovechamiento de escalas marginales
   - Optimización año siguiente si aplica
   
4. **Argumentos Defensivos**
   - Por qué este cambio es legal (cita normas)
   - Precedentes jurisprudenciales
   - Interpretación favorable de norma
   - Documentación que respalda
   - Refutación de objeciones comunes AEAT
   
5. **Procesos de Auditoría**
   - Qué preguntar AEAT si auditan
   - Cómo responder a requerimientos
   - Escalada si desacuerdo
   - Recursos administrativos
   - Riesgos de cada nivel (bajo/medio/alto)
   
6. **Templates y Checklists Asesor**
   - Checklist pre-envío RentaWEB
   - Plantilla análisis riesgo cliente
   - Matriz documentación requerida
   - Plan de contingencia por tipo cambio
   - Calendario de coordinación
```

### Selección Automática de Modo
```
ENTRADA: usuario_tipo (ciudadano | asesor)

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

---

## Casos de Uso

### Caso 1: Usuario Ciudadano (Asalariado Simple)
```
INPUT: Recomendaciones Skill 4 (E1: vivienda, E2: donativo)
MODO: Ciudadano (pasos muy detallados, sin jerga)
OUTPUT: Guía en lenguaje simple, checklist visual, con plantilla Excel
TIEMPO: 4 semanas, esfuerzo 2.5 horas
```

### Caso 2: Asesor (Autónomo Complejo)
```
INPUT: Recomendaciones Skill 4 (E1: documentación, E2: gastos, E3: SS)
MODO: Asesor (pasos técnicos, referencias normativas)
OUTPUT: Guía con referencias a artículos, modelos de comunicaciones AEAT
TIEMPO: 8 semanas, coordinación con múltiples terceros
```

### Caso 3: Cambios Riesgosos
```
INPUT: Recomendación Skill 4 con riesgo ALTO (cambio estructura laboral)
MODO: Requiere decisión del usuario ANTES de generar guía
OUTPUT: Si usuario confirma: guía con planes de contingencia
TIEMPO: 12+ semanas, requiere seguimiento mensual
```

---

## Referencias

Lee `references/procedimientos_rentaweb.md` para:
- Paso a paso RentaWEB para cada tipo de cambio
- Screenshots de dónde hacer clic
- Errores comunes y soluciones

Lee `references/cronogramas_tipo.md` para:
- Cronogramas predefinidos por tipo cambio
- Dependencias conocidas
- Optimizaciones secuencia

Lee `references/contactos_profesionales.md` para:
- Plantillas de email a asesores
- Cuándo escalara notario, broker, etc.
- Estándares de tiempos respuesta

Lee `references/regulaciones_plazos.md` para:
- Fechas límite AEAT 2025-2026
- Plazos de subsanación
- Normas procedimentales

---

## Próximo Paso

Resultado de este skill es el **Plan de Implementación Final** listo para ejecutar. El usuario tiene guía paso a paso para cambios, cronograma, y alertas automáticas por fechas críticas.

Para seguimiento post-implementación, consultar **Skill 1** periódicamente para revalidación normativa de cambios efectuados.
