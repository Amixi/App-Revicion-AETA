# Templates Exportación: Formatos Descargables para Ciudadanos

Plantillas en Excel, PDF y email que el ciudadano descarga después del análisis. Incluye checklists, alertas automáticas, calendario plazos, y documentación para archivo personal.

---

## 1. EXCEL: Checklist Tareas y Documentación

**Archivo:** `SAFI_{{NOMBRE}}_{{AÑO}}_CHECKLIST.xlsx`  
**Descripción:** Hoja de cálculo para marcar qué documentación tiene y qué tareas completar  
**Formato:** Excel (.xlsx) - compatible con todos SO

### Estructura

```
┌─────────────────────────────────────────────────────────┐
│  CHECKLIST IMPLEMENTACIÓN IRPF {{AÑO}}                 │
│  Cliente: {{NOMBRE}}                                    │
│  NIF: {{NIF}}                                           │
│  Asesor: {{ASESOR_NOMBRE}}                             │
│  Fecha: {{HOY}}                                         │
└─────────────────────────────────────────────────────────┘

SECCIÓN 1: CAMBIOS IDENTIFICADOS
═════════════════════════════════════════════════════════

┌──┬─────────────────┬──────────┬─────────┬──────────┐
│✓ │ CAMBIO          │ RIESGO   │ AHORRO  │ ESTADO   │
├──┼─────────────────┼──────────┼─────────┼──────────┤
│☐ │ Vivienda        │ 🟢 BAJO  │ €1.125  │ Pendiente│
│☐ │ Donativo        │ 🟢 BAJO  │ €925    │ Pendiente│
│☐ │ Venta inversión │ 🟡 MEDIO │ €500    │ Pendiente│
└──┴─────────────────┴──────────┴─────────┴──────────┘

SECCIÓN 2: DOCUMENTACIÓN REQUERIDA (VIVIENDA)
═════════════════════════════════════════════════════════

Documento                    Estado      Plazo      Notas
─────────────────────────────────────────────────────────
☐ Cuota hipoteca (desglose)  Tengo      Antes 31/5  Del banco
☐ IBI últimos 3 meses        Tengo      Antes 31/5  Ayuntamiento
☐ Facturas luz/agua/gas      Tengo      Antes 31/5  Últimas 3
☐ Certificado ocupación      Pendiente  Antes 20/6  Si dudas AEAT
☐ Contrato hipoteca          Tengo      Archivo     Referencia

✓ SUBCHECK:
  Todos documetos reunidos:  ☐
  Importes verificados:      ☐
  Copias escaneadas:         ☐

SECCIÓN 3: CRONOGRAMA IMPLEMENTACIÓN
═════════════════════════════════════════════════════════

Hito                    Fecha       Estado      Notas
─────────────────────────────────────────────────────────
Recopilar documentación 31 mayo     ☐ Hecho    O en progreso
Revisar guía RentaWEB   10 junio    ☐ Hecho    O en progreso
Implementar cambio 1    15 junio    ☐ Hecho    O en progreso
Implementar cambio 2    18 junio    ☐ Hecho    O en progreso
Revisar todo            20 junio    ☐ Hecho    O en progreso
Enviar a AEAT           23 junio    ☐ Hecho    PLAZO FINAL

SECCIÓN 4: CONTACTOS EMERGENCIA
═════════════════════════════════════════════════════════

Asesor:
  Nombre: {{ASESOR_NOMBRE}}
  Teléfono: {{ASESOR_TELEFONO}}
  Email: {{ASESOR_EMAIL}}
  Disponible: L-V 9-18 h

AEAT:
  Teléfono: 915269528
  Email: respuesta.tributaria@aeat.es
  Disponible: L-V 9-14 h

SECCIÓN 5: NOTAS PERSONALES
═════════════════════════════════════════════════════════

Dudas sobre proceso:
[Espacio para notas del ciudadano]

Documentación que falta:
[Espacio para notar qué está pendiente]

Observaciones AEAT (si audita):
[Espacio para registrar comunicaciones futuras]
```

### Fórmulas Automáticas

```
Celda: TOTAL_AHORRO
Fórmula: =SUMA(C3:C5)
Resultado automático: €2.550 (suma todos ahorros)

Celda: % DOCUMENTACION_COMPLETADA
Fórmula: =CONTAR(Documentación!A:A[✓]) / 5 * 100
Resultado: 80% (progreso documentación)

Celda: DIAS_PARA_PLAZO
Fórmula: =FECHA(2026,6,23) - HOY()
Resultado: 71 días (tiempo restante)
```

---

## 2. PDF: Resumen Ejecutivo Imprimible

**Archivo:** `SAFI_{{NOMBRE}}_RESUMEN_{{AÑO}}.pdf`  
**Descripción:** 1 página con resumen ejecutivo, ahorros, riesgos, próximos pasos  
**Uso:** Imprimir y guardar en archivo personal

### Contenido

```
╔═══════════════════════════════════════════════════════╗
║                    RESUMEN EJECUTIVO                 ║
║             ANÁLISIS IRPF {{AÑO}} - {{NOMBRE}}      ║
╚═══════════════════════════════════════════════════════╝

📊 OPORTUNIDADES IDENTIFICADAS

  Cambio 1: Deducción Vivienda
  ├─ Beneficio: €1.125 de ahorro en cuota
  ├─ Riesgo: 🟢 VERDE (auditoría <1%)
  ├─ Documentación: ✓ Completa
  └─ Acción: Implementar en RentaWEB

  Cambio 2: Donativo ONG Calificada
  ├─ Beneficio: €925 de ahorro en cuota
  ├─ Riesgo: 🟢 VERDE (auditoría <1%)
  ├─ Documentación: ✓ Completa
  └─ Acción: Implementar en RentaWEB

  Cambio 3: Venta Inversión (Aplazamiento)
  ├─ Beneficio: €500 de ahorro en cuota
  ├─ Riesgo: 🟡 AMARILLO (auditoría 3-5%)
  ├─ Documentación: ⚠️ Falta certificación post
  └─ Acción: Preparar documentación + implementar

═══════════════════════════════════════════════════════

💰 BENEFICIO TOTAL ESTIMADO

  OPCIÓN 1: Vivienda + Donativo (BAJO RIESGO)
  └─ Ahorro: €2.050

  OPCIÓN 2: Todos (MEDIO RIESGO, máximo beneficio)
  └─ Ahorro: €2.550

  RECOMENDACIÓN: Opción 2 (documentación preparada)

═══════════════════════════════════════════════════════

⏰ PLAZO LÍMITE: 23 de JUNIO 23:59

  No admitidas declaraciones después.
  Presentación típica: 15-20 junio (evitar congestión)

═══════════════════════════════════════════════════════

✅ PRÓXIMOS PASOS

  1. Descargar GUÍAS visuales (por cada cambio)
  2. Reunir DOCUMENTACIÓN (según checklist)
  3. LEER guía RentaWEB paso a paso
  4. IMPLEMENTAR cambios en orden recomendado
  5. REVISAR antes de enviar
  6. ENVIAR antes 23 junio

  ⏱️ Tiempo estimado: 3-4 horas (no urgente)

═══════════════════════════════════════════════════════

📞 SOPORTE

  Asesor: {{ASESOR_NOMBRE}}
  Teléfono: {{ASESOR_TELEFONO}}
  Email: {{ASESOR_EMAIL}}

  "Si tienes cualquier duda o necesitas ayuda,
   no dudes en contactarme. Estoy aquí para eso."

═══════════════════════════════════════════════════════

Firma Asesor: ________________    Fecha: __________
Firma Cliente: ________________   Fecha: __________

Este documento debe guardarse en archivo del contribuyente
durante 4 años (período prescripción AEAT).
```

---

## 3. CALENDARIO: Alertas Automáticas por Email/SMS

**Tipo:** Notificaciones automáticas  
**Frecuencia:** Según hito / días antes de plazo

### Configuración Alertas

```
ALERTA 1: NOTIFICACIÓN INICIAL
Cuándo: Inmediatamente después análisis
Contenido:
  "✓ ANÁLISIS COMPLETADO
   
   Hemos identificado {{N_CAMBIOS}} oportunidades
   que podrían ahorrarte €{{TOTAL_AHORRO}}.
   
   📥 Descargas disponibles:
     - Guía paso a paso (PDF)
     - Checklist documentación (Excel)
     - Resumen ejecutivo (PDF)
   
   ⏰ Plazo: 23 de junio
   
   👉 SIGUIENTE PASO: Lee las guías"

───────────────────────────────────────────────────────

ALERTA 2: RECORDATORIO DOCUMENTACIÓN
Cuándo: 5 de mayo (20 días antes plazo)
Contenido:
  "⏰ RECORDATORIO: 50 DÍAS para enviar
   
   Para implementar tus cambios, necesitas:
   ✓ Documentación vivienda
   ✓ Comprobante donativos
   ✓ Datos venta inversión
   
   ☐ Tienes recopilada ya? Verifica checklist.
   ☐ Te falta algo? Contacta asesor HOY.
   
   👉 NO ESPERES al último día"

───────────────────────────────────────────────────────

ALERTA 3: PLAZO MEDIO
Cuándo: 31 de mayo (23 DÍAS antes)
Contenido:
  "⏰ ALERTA: 23 DÍAS para presentar
   
   Si aún NO has recopilado documentación → HAZLO AHORA
   Si aún NO has revisado guías → LÉELAS HOY
   Si tienes dudas → CONTACTA ASESOR ANTES LUNES
   
   No esperes al último momento (servidores congestionados).
   
   👉 ACCIÓN INMEDIATA: Comienza a implementar"

───────────────────────────────────────────────────────

ALERTA 4: INICIO PRESENTACIÓN
Cuándo: 10 de junio (13 DÍAS antes)
Contenido:
  "⏰ HOY COMIENZA PRESENTACIÓN
   
   A partir de hoy puedes entrar en RentaWEB
   e implementar tus cambios.
   
   ✓ CHECKLIST FINAL:
     ☐ Tengo documentación completa
     ☐ He leído guía paso a paso
     ☐ Sé los importes exactos
   
   👉 SI TODO ✓: Comienza a implementar cambios"

───────────────────────────────────────────────────────

ALERTA 5: PLAZO CORTO (1 SEMANA)
Cuándo: 16 de junio (7 DÍAS antes)
Contenido:
  "🔴 ALERTA ROJA: ÚLTIMA SEMANA
   
   Quedan 7 DÍAS para enviar la declaración.
   
   ❌ Si aún NO has empezado en RentaWEB → EMPIEZA YA
   ❌ Si tienes dudas → CONTACTA ASESOR INMEDIATAMENTE
   ❌ NO ESPERES AL VIERNES (servidores al máximo)
   
   👉 TIEMPO DE ACTUAR: HOY O MAÑANA A MÁS TARDAR"

───────────────────────────────────────────────────────

ALERTA 6: ÚLTIMO DÍA
Cuándo: 22 de junio (1 DÍA antes)
Contenido:
  "🚨 ÚLTIMO DÍA PARA ENVIAR
   
   Mañana a las 23:59 se cierra el plazo.
   
  ❌ Si aún NO has presentado → HAZLO HOY
  ⚠️ Si presentas mañana → Riesgo de timeout
  
  La presentación tarda máximo 1 minuto.
  No esperes a última hora.
  
  👉 ENVÍA HOY (tranquilidad garantizada)"

───────────────────────────────────────────────────────

ALERTA 7: PLAZO CERRADO
Cuándo: 24 de junio (después plazo)
Contenido:
  "✓ PLAZO CERRADO
   
  Si presentaste antes 23:59 → PERFECTO ✓
  
  Si NO presentaste:
    → Contacta asesor para opciones
    → Hay mecanismos fuera de plazo
    → Pero generan sanciones (€25-€200)
    → Mejor ponerse en contacto ya
  
  Recibirás confirmación email de AEAT en 48h.
  
  👉 PRÓXIMO PASO: Guardar confirmación en archivo"
```

### Configuración de Canal

| Alerta | Email | SMS | App | Elegible Si |
|--------|-------|-----|-----|------------|
| 1 | ✅ | ✅ | ✅ | Siempre |
| 2 | ✅ | ✅ | ✅ | Plazo > 45 días |
| 3 | ✅ | ✅ | ✅ | Plazo > 20 días |
| 4 | ✅ | ✅ | ✅ | Plazo > 10 días |
| 5 | ✅ | ✅ | ✅ | Plazo < 7 días |
| 6 | ✅ | ✅ | ✅ | Plazo < 2 días |
| 7 | ✅ | ❌ | ✅ | Post-deadline |

Ciudadano elige en preferencias qué canales activar.

---

## 4. PLANTILLA EMAIL: Notificación Confirmación AEAT

**Tipo:** Email template (se recibe de AEAT automático)  
**Descripción:** Email confirmación de presentación (para archivo)

```
De: notificaciones-aeat@aeat.es
Asunto: Confirmación presentación Declaración IRPF {{AÑO}}
A: {{EMAIL_CLIENTE}}

───────────────────────────────────────────────────────

Estimado/a {{NOMBRE}},

CONFIRMA CIÓN DE PRESENTACIÓN

Su Declaración de la Renta ha sido presentada
correctamente en los sistemas de AEAT.

📋 DATOS PRESENTACIÓN:

  Número referencia:     {{REF_AEAT}}
  Fecha presentación:    {{FECHA_HORA}}
  NIF declarante:        {{NIF}}
  Ejercicio fiscal:      {{AÑO}}
  
  Base imponible:        €{{BASE_IMPONIBLE}}
  Cuota a ingresar:      €{{CUOTA_FINAL}}
  
  Cambios aplicados:
    ✓ Deducción vivienda: €{{VIVI}}
    ✓ Donativo: €{{DON}}
    ✓ Venta inversión: €{{VENTA}}

✅ ESTADO: ACEPTADA Y REGISTRADA EN AEAT

Si auditoría futura, AEAT utilizará esta presentación
como documento oficial.

📧 PRÓXIMA COMUNICACIÓN:

Si hay duda, AEAT contactará en próximas semanas
(típicamente NO contactan si todo OK).

💾 GUARDE ESTE EMAIL

Archivo este correo durante 4 años como prueba
de haber cumplido obligación fiscal en plazo.

───────────────────────────────────────────────────────

Saludos,
Sistema AEAT
```

---

## 5. DOCUMENTO ARCHIVO: Justificación Técnica para Archivo

**Tipo:** PDF para guardar en carpeta "Impuestos"  
**Descripción:** Documento técnico explicando cada cambio (legalmente)

```
╔═══════════════════════════════════════════════════════╗
║     JUSTIFICACIÓN TÉCNICA IRPF {{AÑO}} - ARCHIVO    ║
║              (Guardar 4 años mínimo)                 ║
╚═══════════════════════════════════════════════════════╝

CLIENTE: {{NOMBRE}} (NIF {{NIF}})
ASESOR: {{ASESOR}}
FECHA ANÁLISIS: {{HOY}}
FECHA PRESENTACIÓN: {{FECHA_ENVIO}}
REFERENCIA AEAT: {{REF_AEAT}}

═══════════════════════════════════════════════════════

CAMBIO 1: DEDUCCIÓN VIVIENDA HABITUAL
─────────────────────────────────────────────────────

Marco Legal:
  Art. 98 LIRPF (Ley 35/1988, de 22 de noviembre)
  
Cálculo:
  Intereses hipoteca:     €{{INTERESES}}
  + IBI:                  €{{IBI}}
  + Servicios:            €{{SERVICIOS}}
  ═══════════════════════════
  Total deducción:        €{{DED_VIVI}}
  
  Ahorro (45% marginal):  €{{AHORRO_VIVI}}

Documentación que acredita:
  ☑ Escritura compraventa
  ☑ Estado banco (desglose intereses/principal)
  ☑ Recibos IBI últimos 3 meses
  ☑ Facturas servicios (luz, agua, gas)

Jurisprudencia:
  ST TS ha confirmado en múltiples sentencias que
  esta deducción es LEGAL y ESTABLE desde 2000.

Riesgo AEAT:
  🟢 BAJO (<1% auditoría)
  
Conclusión:
  Cambio perfectamente legal y documentado.

═══════════════════════════════════════════════════════

CAMBIO 2: DONATIVO ENTIDAD CALIFICADA
─────────────────────────────────────────────────────

[Mismo formato para cada cambio adicional]

═══════════════════════════════════════════════════════

CAMBIO 3: VENTA INVERSIÓN CON APLAZAMIENTO
─────────────────────────────────────────────────────

[Mismo formato para cada cambio adicional]

═══════════════════════════════════════════════════════

CONFIRMACIÓN CLIENTE

Doy fe de que:
  ☑ He revisado cada cambio propuesto
  ☑ Tengo los documentos que los acreditan
  ☑ Autorizo su presentación ante AEAT
  ☑ Asumo las consecuencias si AEAT audita

Firma: ____________________    Fecha: __________

═══════════════════════════════════════════════════════

ARCHIVO PERMANENTE

Este documento debe guardarse junto con:
  • Confirmación email AEAT
  • Fotocopias documentación
  • Copia declaración enviada
  • Notas sobre cualquier comunicación AEAT

Plazo retención: 4 años mínimo desde presentación
```

---

## 6. GUÍA CONTINGENCIA: Si AEAT Audita

**Tipo:** PDF de referencia (para emergencias)  
**Descripción:** Qué hacer si AEAT contacta cuestionando cambios

```
⚠️ SI AEAT AUDITA: GUÍA DE CONTINGENCIA

Si recibes carta/email de AEAT con preguntas:

PASO 1: NO ENTRES EN PÁNICO
  → Es normal que AEAT verifique
  → No significa que haya fraude
  → 99% se resuelven presentando documentación

PASO 2: LEE ATENTAMENTE
  → Qué cambio cuestiona (vivienda, donativo, etc)
  → Qué documentación pide
  → Qué plazo tiene para responder

PASO 3: REÚNE DOCUMENTACIÓN
  → Carpeta "Impuestos" que has estado manteniendo
  → Originales o copias autenticadas
  → Si falta algo → avisa AEAT pronto

PASO 4: CONTACTA ASESOR
  → Pasa email de AEAT a asesor
  → Asesor te dirá exactamente qué responder
  → Asesor puede redactar respuesta formal

PASO 5: RESPONDE EN PLAZO
  → No dejes expirar plazo (típicamente 10-15 días)
  → Respuesta debe ser clara y documentada
  → Asesor revisará antes de enviar

RESULTADO TÍPICO:
  ✓ Documentación está bien → AEAT acepta sin más
  ✓ Pequeño ajuste → AEAT rechaza parte
  ✓ Rare error → Ajuste + posible interés (pero no sanción si documentado)

TRANQUILIDAD:
  Si cambios estaban bien documentados → NO hay sanción
  Incluso si AEAT rechaza, solo pagas impuesto + interés
```

---

## 7. PARÁMETROS DE PERSONALIZACIÓN

Todos los templates reemplazan automáticamente:

```
{{NOMBRE}}              → Juan López García
{{NIF}}                 → 12345678A
{{AÑO}}                 → 2026
{{N_CAMBIOS}}           → 3
{{TOTAL_AHORRO}}        → €2.550
{{ASESOR_NOMBRE}}       → María Gómez
{{ASESOR_TELEFONO}}     → 912 345 678
{{ASESOR_EMAIL}}        → maria@asesores.es
{{FECHA_ENVIO}}         → 20 de junio, 18:45
{{REF_AEAT}}            → 2026/123456789
{{HOY}}                 → 13 de abril de 2026

[Para cada cambio:]
{{VIVI}}                → €1.125
{{DON}}                 → €925
{{VENTA}}               → €500
{{INTERESES}}           → €3.600
{{IBI}}                 → €450
{{SERVICIOS}}           → €720
```

---

## 8. DISTRIBUCIÓN Y ALMACENAMIENTO

### Descargas Automáticas

```
Después de análisis, ciudadano tiene opción:

[Descargar paquete completo]
  ↓
  ZIP con:
    ✓ Guía paso a paso (PDF)
    ✓ Guía vivienda detallada (PDF)
    ✓ Checklist Excel
    ✓ Resumen ejecutivo (PDF)
    ✓ Alertas configuradas (email + SMS)
    ✓ Documento archivo (PDF)
    ✓ Contacto emergencia (TXT)
```

### Almacenamiento Seguro

```
En SAFI (cloud encriptado):
  ✓ Sesión permanente 1 año
  ✓ Acceso 24/7 si necesita rever documentos
  ✓ Historial de alertas
  ✓ Log de cambios

En dispositivo local (ciudadano):
  ✓ PDF impreso en carpeta "Impuestos 2026"
  ✓ Excel en ordenador personal
  ✓ Email confirmación AEAT guardado
  ✓ Todo rescatable si dispositivo falla
```

---

*Templates Exportación v1.0*  
*Diseñados para ciudadanos sin experiencia*  
*Formatos: Excel, PDF, Email, SMS*
