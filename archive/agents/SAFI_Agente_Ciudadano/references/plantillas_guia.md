# Plantillas Guía: Guías Visuales para Ciudadanos

Plantillas PDF imprimibles con instrucciones paso a paso visual para implementar cambios en RentaWEB, alertas de plazos, y referencias legales en lenguaje accesible.

---

## 1. GUÍA VISUAL: Deducción Vivienda Documentada

**Tipo:** PDF (1-2 páginas)  
**Objetivo:** Ciudadano implementa deducción vivienda en RentaWEB sin errores  
**Público:** Particular sin experiencia técnica

### Estructura

```
┌─────────────────────────────────────────────────────────┐
│  GUÍA PASO A PASO: DEDUCCIÓN VIVIENDA EN RENTAWEB      │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  │
│  Riesgo: 🟢 VERDE (auditoría <1%)                      │
│  Ahorro estimado: €{{AHORRO}}                           │
│  Tiempo implementación: 15 minutos                      │
└─────────────────────────────────────────────────────────┘

═══════════════════════════════════════════════════════════
ANTES DE EMPEZAR
═══════════════════════════════════════════════════════════

Reúne estos documentos (tenlos a mano):
  ☐ Última nómina del año (para comprobar ingresos)
  ☐ Cuota hipoteca mensual (estado banco)
  ☐ Recibos IBI últimos 3 meses
  ☐ Factura/recibo electricidad o agua (últimos 3 meses)
  ☐ Contrato hipoteca (para referencia)

Plazo límite: 23 de JUNIO a las 23:59

═══════════════════════════════════════════════════════════
PASO 1: ACCEDER A RENTAWEB
═══════════════════════════════════════════════════════════

[Foto paso a paso de RentaWEB]

1. Abre tu navegador (Chrome, Firefox, Safari)
2. Ve a: https://www.aeat.es (sitio oficial AEAT)
3. Busca "RentaWEB" en página principal
4. Haz click en "Acceder a RentaWEB"
5. Introduce DNI + contraseña (la que has usado años anteriores)

⚠️ Si no recuerdas contraseña: Click en "¿Olvidaste contraseña?"
   Te enviarán enlace al email registrado.

═══════════════════════════════════════════════════════════
PASO 2: IR A SECCIÓN VIVIENDA
═══════════════════════════════════════════════════════════

[Foto interfaz RentaWEB con flechas]

Una vez dentro de RentaWEB:

1. Menú izquierdo → Busca "DATOS PERSONALES"
2. En "DATOS PERSONALES" → Busca "VIVIENDA HABITUAL"
3. Haz click en "VIVIENDA HABITUAL"

Verás formulario con campos para rellenar.

═══════════════════════════════════════════════════════════
PASO 3: RELLENAR DATOS VIVIENDA
═══════════════════════════════════════════════════════════

Campo 1: "¿Tienes vivienda habitual?"
  → Selecciona: [✓] SÍ

Campo 2: "Dirección de la vivienda"
  → Escribe: {{DIRECCION_VIVIENDA}}
  
  ✓ CONSEJO: Copia de tu contrato hipoteca (debe coincidir)

Campo 3: "Tipo de ocupación"
  → Selecciona: [✓] Vivienda principal (donde vives)

Campo 4: "Año inicio uso vivienda"
  → Escribe: {{AÑO_COMPRA}}
  
  ✓ CONSEJO: Del contrato de compraventa

═══════════════════════════════════════════════════════════
PASO 4: INTRODUCIR GASTOS
═══════════════════════════════════════════════════════════

RentaWEB te preguntará: "¿Gastos realizados en vivienda?"

Responde: [✓] SÍ

Luego abre sección "GASTOS VIVIENDA HABITUAL"

IMPORTANTE: Cada tipo gasto = campo separado

📌 GASTO 1: INTERESES HIPOTECA
  ├─ Concepto: "Intereses préstamo hipotecario"
  ├─ Importe: {{INTERESES_2026}} €
  └─ ✓ Ejemplo: Si cuota = €500, de eso ~€300 = intereses
  
  🔍 DÓNDE ENCONTRARLO: 
     Email banco mes pasado, verás línea:
     "Principal: €200 | Intereses: €300"

📌 GASTO 2: IBI
  ├─ Concepto: "Impuesto Bienes Inmuebles"
  ├─ Importe: {{IBI_ANUAL}} €
  └─ ✓ Ejemplo: Si recibo dice "Cuota 2026: €450", pon €450
  
  🔍 DÓNDE ENCONTRARLO:
     Recibo físico que te llega en casa (cartolinilla)
     O Estado de cuenta ayuntamiento (online)

📌 GASTO 3: SERVICIOS (LUZ/AGUA/GAS)
  ├─ Concepto: "Suministros vivienda" 
  ├─ Importe: {{SERVICIOS_ANUAL}} €
  └─ ✓ Ejemplo: Si factura luz = €60/mes × 12 = €720/año
  
  🔍 DÓNDE ENCONTRARLO:
     Última factura luz/agua/gas
     Busca línea "Total a pagar" o "Importe"

═══════════════════════════════════════════════════════════
PASO 5: REVISAR Y GUARDAR
═══════════════════════════════════════════════════════════

Antes de guardar, VERIFICA:

  ☐ Dirección vivienda = contrato hipoteca
  ☐ Intereses hipoteca = estado banco (no la cuota entera)
  ☐ IBI = recibo oficial ayuntamiento
  ☐ Servicios = suma factura luz + agua + gas
  ☐ Todos importes > 0 (no dejes campos vacíos)

Haz click: [GUARDAR]

⚠️ Si te pide "Confirmar datos" → Lee atentamente → Haz click [CONFIRMAR]

═══════════════════════════════════════════════════════════
PASO 6: REVISAR AHORRO ESTIMADO
═══════════════════════════════════════════════════════════

RentaWEB te mostrará automáticamente:

  "Ahorro estimado por esta deducción: {{AHORRO}} €"

Si ves esta cantidad → ✓ BIEN HECHO

Si no aparece o aparece 0 € → Vuelve a Paso 4, revisa importes

═══════════════════════════════════════════════════════════
PASO 7: TERMINAR Y ENVIAR
═══════════════════════════════════════════════════════════

1. RentaWEB muestra RESUMEN DECLARACIÓN (antes de enviar)
2. Lee que todo está correcto
3. Haz click: [ENVIAR A HACIENDA]

⏱️ Plazo: Antes 23 de JUNIO a las 23:59

═══════════════════════════════════════════════════════════
¿ALGO NO TE SALE? CONTACTO SOPORTE
═══════════════════════════════════════════════════════════

Teléfono AEAT: 915269528 (de L-V 9-14 h)
Mensaje: "Quiero ayuda para deducción vivienda en RentaWEB"

O contacta a tu asesor: {{ASESOR_TELEFONO}}

═══════════════════════════════════════════════════════════
GLOSARIO (Palabras que aparecen en RentaWEB)
═══════════════════════════════════════════════════════════

INTERESES HIPOTECARIOS
  = Dinero que pagas al banco ADEMÁS del principal
  = Es deducible fiscalmente
  
IBI
  = Impuesto Bienes Inmuebles (pagado al ayuntamiento)
  = Es deducible fiscalmente

SERVICIOS VIVIENDA
  = Luz, agua, gas, teléfono (de la casa)
  = Todos son deducibles

DEDUCCIÓN
  = Resta del impuesto que pagas por estos gastos
  
RENTAWEB
  = Sistema oficial AEAT donde presentas declaración

═══════════════════════════════════════════════════════════
✓ CHECKLIST FINAL
═══════════════════════════════════════════════════════════

Antes de enviar a Hacienda:

  ☐ Todos los datos son correctos
  ☐ Direcciones coinciden
  ☐ Importes tienen sentido (no valores raros)
  ☐ Hice copia impresa de pantalla (para archivo)
  ☐ Guardé confirmación email AEAT (te llega automático)
  ☐ Plazo no ha expirado (antes 23 junio)

Si todo ✓ → ¡LISTO! Hacienda lo aceptará sin problemas.

═══════════════════════════════════════════════════════════
```

---

## 2. GUÍA VISUAL: Múltiples Cambios Simultáneos

**Tipo:** PDF (2-3 páginas)  
**Objetivo:** Ciudadano implementa 3-4 cambios coordinados sin conflictos  
**Público:** Particular con documentación completa pero múltiples cambios

### Estructura Cronograma

```
CRONOGRAMA IMPLEMENTACIÓN: 3 Cambios Simultáneos
═════════════════════════════════════════════════════

CAMBIO 1: Vivienda (+€1.500)
├─ Plazo preparación: 31 mayo
├─ Plazo RentaWEB: 1-20 junio
└─ Riesgo: 🟢 VERDE

CAMBIO 2: Donativo (+€5.000)
├─ Plazo preparación: 10 junio
├─ Plazo RentaWEB: 15-22 junio
└─ Riesgo: 🟢 VERDE

CAMBIO 3: Venta inversión (aplazamiento)
├─ Plazo preparación: 5 junio
├─ Plazo RentaWEB: 20-23 junio
└─ Riesgo: 🟡 AMARILLO

ENVÍO FINAL: 23 junio 23:59

═════════════════════════════════════════════════════

ORDEN RECOMENDADO:
  1º. Haz cambio VIVIENDA (más simple, menos riesgo)
  2º. Haz cambio DONATIVO (requiere menos documentación)
  3º. Haz cambio VENTA (más complejo, validar último)

RAZÓN: Si algo falla, primeros cambios ya están enviados.
       Si todo OK, envías todo junto en último momento.
```

---

## 3. GUÍA VISUAL: Errores Frecuentes

**Tipo:** PDF (1 página)  
**Objetivo:** Advertir sobre los 5 errores más comunes que AEAT rechaza  

### Errores Visuales

```
❌ ERROR 1: Escribir CUOTA HIPOTECA en lugar de INTERESES
   Lo que ves en banco: Cuota = €500/mes
   
   ❌ INCORRECTO: Pones €6.000 (cuota anual)
   ✓ CORRECTO: Pones €3.600 (solo intereses de eso)
   
   RESULTADO: Si escribes lo incorrecto, AEAT rechaza
   SOLUCIÓN: Pide a banco desglose interés/principal

❌ ERROR 2: Olvidar Gastos Documentación
   Tienes recibos IBI + luz, pero...
   
   ❌ INCORRECTO: No los adjuntas en RentaWEB
   ✓ CORRECTO: Subes copias en sección "documentos"
   
   RESULTADO: Si AEAT audita, no tienes prueba
   SOLUCIÓN: Adjunta SIEMPRE documentos

❌ ERROR 3: Vivienda Múltiple o Alquilada
   Si tienes 2 casas (una principal, una de vacaciones)
   
   ❌ INCORRECTO: Pones deducción en ambas
   ✓ CORRECTO: Deducción SOLO en dónde vives (principal)
   
   RESULTADO: AEAT rechaza por error ley
   SOLUCIÓN: Declara claramente cuál es principal

❌ ERROR 4: Donativo a Fundación NO Calificada
   Quieres deducir donativo amigos/fundación privada
   
   ❌ INCORRECTO: Intentas deducir (no está en registro)
   ✓ CORRECTO: Verificas primero si está en registro AEAT
   
   RESULTADO: Rechazo + posible sanción
   SOLUCIÓN: Antes donativos, verifica registro AEAT

❌ ERROR 5: Vender Acciones sin Reinvertir
   Vendiste acciones con ganancia (aplazamiento Art. 37)
   
   ❌ INCORRECTO: Intentas aplazamiento sin reinvertir
   ✓ CORRECTO: Aplazamiento SÓ si reinviertes en 12 meses
   
   RESULTADO: AEAT rechaza aplazamiento
   SOLUCIÓN: Solo aplaza si vas a reinvertir pronto
```

---

## 4. ALERTAS Y RECORDATORIOS

**Tipo:** Visual alerts (pop-up o email automático)  
**Objetivo:** Recordar plazos críticos para no olvidar

### Calendario Alertas

```
📅 ALERTAS AUTOMÁTICAS

25 DE ABRIL
  ↓
  "⏰ RECORDATORIO: Si tienes deducción VIVIENDA,
   empieza a recopilar documentación (hipoteca, IBI, servicios).
   Tienes 60 días para preparar antes de 23 de junio."

   [Botón: Abrir guía vivienda]

─────────────────────────────────────

31 DE MAYO
  ↓
  "⏰ RECORDATORIO: Tienes 24 DÍAS para implementar
   todos los cambios en RentaWEB.
   
   ✓ Verifica que tienes:
     ☐ Documentación vivienda (hipoteca, IBI, servicios)
     ☐ Comprobante donativos (si los tienes)
     ☐ Datos venta acciones (si vendiste)
   
   Si faltas algo, contacta asesor AHORA."

   [Botón: Revisar documentación]

─────────────────────────────────────

15 DE JUNIO
  ↓
  "⏰ ALERTA ROJA: Quedan 8 DÍAS para enviar.
   
   Si aún no has hecho cambios → HAZLO YA
   Si tienes dudas → CONTACTA ASESOR HOY
   
   No esperes último día (congestión servidores)."

   [Botón: Contactar asesor]

─────────────────────────────────────

22 DE JUNIO
  ↓
  "🚨 ÚLTIMA OPORTUNIDAD: 1 DÍA para enviar.
   
   Tienes hasta mañana 23:59 para presentar.
   Después de esa hora = Fuera de plazo = sanciones.
   
   ¿Aún no enviaste? AHORA es momento."

   [Botón: Enviar inmediatamente]

─────────────────────────────────────

24 DE JUNIO
  ↓
  "✓ PLAZO CERRADO
   
   Si enviaste antes 23 junio → ¡PERFECTO!
   Si no enviaste → Contacta asesor para opciones
   (hay mecanismos para fuera de plazo, pero con sanciones)"

   [Botón: Ver estado presentación]
```

---

## 5. REFERENCIAS LEGALES ACCESIBLES

**Tipo:** Sección texto en guía PDF  
**Objetivo:** Mostrar que cambios están amparados por ley (sin jerga)

### Ejemplo Vivienda

```
═══════════════════════════════════════════════════════════
¿POR QUÉ ESTO ES LEGAL? (Referencias oficiales)
═══════════════════════════════════════════════════════════

La deducción vivienda está en:
  📋 Art. 98 de la Ley del IRPF (Ley 35/1988)
  
¿Qué dice la ley?
  "Los contribuyentes pueden deducir de su impuesto
   los gastos realizados en la conservación de su
   vivienda habitual (hipoteca, servicios, seguros)"

¿AEAT lo acepta?
  ✓ SÍ, es una deducción estándar
  ✓ Millones de españoles la utilizan cada año
  ✓ Si tienes documentación, AEAT aprueba

¿El Tribunal Supremo está de acuerdo?
  ✓ SÍ, sentencias favorables desde 2015
  ✓ Confirmado múltiples veces
  ✓ Jurisprudencia clara

CONCLUSIÓN:
  Esta deducción es LEGAL, ACEPTADA, y DOCUMENTADA.
  Si la haces bien (con recibos), sin problemas.
```

---

## 6. TEMPLATE COMUNICACIÓN EMERGENCIA

**Tipo:** Card text (si algo sale mal)

```
⚠️ ALGO SALIÓ MAL

Si ves un error en RentaWEB:
- Error mensaje rojo
- Número que no se acepta
- Campo bloqueado

ACCIONES INMEDIATAS:

1. NOTA QUÉ DICE EXACTO
   El error específico ayuda a resolver rápido
   Foto pantalla con el error

2. CONTACTA ASESOR
   Teléfono: {{ASESOR_TELEFONO}}
   Email: {{ASESOR_EMAIL}}
   
   Mensaje: "Tengo error en RentaWEB:
            [Pega lo que dice error]"

3. NO INTENTES "FORZAR"
   No borres/reintentar 10 veces
   Eso puede bloquear tu cuenta
   Espera indicaciones asesor

4. PLAZO SUFICIENTE
   Si es antes 20 de junio, hay tiempo de sobra
   Tranquilidad, se resuelve rápido
```

---

## 7. EXPORTACIÓN GUÍA (Formatos)

Las guías se generan en:

| Formato | Uso | Detalles |
|---------|-----|----------|
| **PDF imprimible** | Papel + escritorio | 1-3 páginas, colores, fácil lectura |
| **PDF interactivo** | Tablet/móvil | Links clickeables, índice, bookmarks |
| **Imagen JPG** | Compartir WhatsApp | Captura de cada paso (para enviar asesor) |
| **Email HTML** | Recordatorio plazos | Alerts automáticas, formatos optimizados |

---

## 8. PARÁMETROS DINÁMICOS EN PLANTILLAS

Cada plantilla incluye variables {{}} que se reemplazan con datos del cliente:

```
{{AHORRO}}                 → €1.125 (ahorro estimado)
{{DIRECCION_VIVIENDA}}     → Calle Principal 123, Madrid
{{INTERESES_2026}}         → €3.600 (intereses hipoteca año)
{{IBI_ANUAL}}              → €450 (impuesto bienes inmuebles)
{{SERVICIOS_ANUAL}}        → €720 (luz + agua + gas anuales)
{{AÑO_COMPRA}}             → 2015 (año compra vivienda)
{{ASESOR_TELEFONO}}        → 912 345 678
{{ASESOR_EMAIL}}           → maria@asesores.es
{{NOMBRE_CLIENTE}}         → Juan López
{{NIF_CLIENTE}}            → 12345678A
{{PLAZO_FINAL}}            → 23 de junio 23:59
{{NIVEL_RIESGO}}           → 🟢 VERDE
```

Todas reemplazadas automáticamente al generar PDF.

---

*Plantillas Guía v1.0*  
*Para ciudadanos sin experiencia fiscal*  
*Diseñadas para claridad, no para jerga legal*
