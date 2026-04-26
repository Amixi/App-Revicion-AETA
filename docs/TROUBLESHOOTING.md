# Troubleshooting & FAQ Técnico SAFI

**Versión:** 1.0  
**Fecha:** 13 de Abril, 2026  
**Audiencia:** Ciudadanos, Asesores, Equipo Soporte Técnico

---

## Tabla de Contenidos

1. [Problemas de Acceso](#problemas-de-acceso)
2. [Carga de Documentos](#carga-de-documentos)
3. [Análisis y Resultados](#análisis-y-resultados)
4. [Errores de Riesgo y Bloqueos](#errores-de-riesgo-y-bloqueos)
5. [Exportación de Archivos](#exportación-de-archivos)
6. [Gestión de Sesión](#gestión-de-sesión)
7. [Problemas de Rendimiento](#problemas-de-rendimiento)
8. [Preguntas Técnicas Frecuentes](#preguntas-técnicas-frecuentes)
9. [Escalación a Soporte](#escalación-a-soporte)

---

## Problemas de Acceso

### P: "No puedo entrar. Error: INVALID_TOKEN"

**Causas Posibles:**
- Token JWT ha expirado
- Credenciales incorrectas
- Sesión caducada (>24 horas)
- Cookie borrada del navegador

**Solución:**
1. Haz logout completo:
   - Ve a Configuración → Cerrar Sesión
   - Borra cookies del navegador (Ctrl+Shift+Delete)
2. Abre SAFI en una pestaña nueva (incógnito si es posible)
3. Vuelve a iniciar sesión con tu DNI + contraseña AEAT
4. Si persiste: **Contacta soporte** (ver sección final)

**Tiempo esperado:** 2-3 minutos

---

### P: "La contraseña es correcta pero no entra"

**Causas Posibles:**
- Contraseña de RentaWEB es diferente a la de SAFI
- Cuenta no activada en SAFI
- Certificado digital no vinculado (asesores)

**Solución Ciudadanos:**
1. Usa la **misma contraseña de RentaWEB** (no de email)
2. Si no la recuerdas: [Resetear contraseña RentaWEB](https://www.aeat.es)
3. Espera 5 minutos después de reset
4. Intenta login nuevamente

**Solución Asesores:**
1. Verifica tu certificado AEAT esté activo (no expirado)
2. Ve a tu plataforma AEAT y revinca el certificado
3. Espera 30 minutos para sincronización
4. Intenta acceder a SAFI nuevamente

---

### P: "Error 403: No tengo permisos (FORBIDDEN_ADVISOR)"

**Causa:** Tu certificado AEAT no es válido o ha expirado

**Solución:**
1. Verifica estatus certificado: [Colegio de Asesores](https://www.colegiodeasesoresmadrid.es) (o tu provincia)
2. Si está expirado: **Renuévalo inmediatamente**
3. Después de renovación, espera 24-48 horas para sincronización con SAFI
4. Si renovaste y aún no funciona: **Contacta soporte** con número certificado

**¿Eres asesor de otra provincia?** SAFI reconoce certificados de todos los colegios españoles. Si falla:
- Contacta: `soporte@safi.aeat.es`
- Incluye: tu número certificación + provincia

---

### P: "Cookie de sesión expirada"

**Mensaje:** "Tu sesión ha expirado. Por favor, vuelve a iniciar sesión."

**Cause:** Sesión > 180 días (ciudadano) o > 90 días (asesor)

**Solución:** Haz login nuevamente. Tu histórico de análisis se guardará en "Mis Análisis".

---

## Carga de Documentos

### P: "No puedo cargar el PDF. Error: INVALID_FORMAT"

**Causas Posibles:**
- Archivo no es PDF genuino (es imagen con extensión .pdf)
- Archivo corrupto o descargado incompleto
- Navegador antiguo sin soporte PDF

**Solución:**
1. **Descarga nuevamente el borrador** desde RentaWEB:
   - Ve a www.aeat.es → Mi Declaración → Descargar Borrador
   - Selecciona **PDF Imprimible** (no XML si no sabes qué es)
   - Descarga a una carpeta conocida (Descargas)
2. **Verifica el archivo:**
   - Abre el PDF en tu ordenador (con Adobe Reader o navegador)
   - Si se abre correctamente, sigue al paso 3
   - Si no abre → Descarga nuevamente
3. **Carga en SAFI:**
   - Haz click "Cargar Documento"
   - Selecciona el PDF
   - Espera a que suba 100% antes de continuar

**Browsers soportados:** Chrome, Firefox, Safari, Edge (versiones 2024+)

---

### P: "Archivo demasiado grande. Límite 50 MB"

**Causa:** El PDF es demasiado pesado (probablemente tiene imágenes incluidas)

**Solución (Ciudadano):**
- SAFI puede analizar PDFs hasta 50 MB
- Si tu borrador es > 50 MB:
  1. Ve a RentaWEB
  2. Descarga el **Resumen (no PDF completo)**
  3. Carga el resumen en SAFI

**Solución (Asesor):**
- Límite es 200 MB total (5 documentos máx, 50 MB cada uno)
- Si excedes: Carga documentos por separado en diferentes sesiones

---

### P: "Error cargando XML: INVALID_XML_FORMAT"

**Causa:** El XML de RentaWEB está corrupto o no es formato estándar

**Solución:**
1. Ve a RentaWEB
2. En lugar de descargar XML, **descarga PDF**
3. Sube el PDF a SAFI (funciona igual de bien)
4. Si necesitas XML:
   - Descarga nuevamente desde RentaWEB
   - Verifica que sea un archivo .xml (no .txt)
   - Intenta subir nuevamente

---

### P: "Carga está muy lenta"

**Causa:** Conexión internet lenta o archivo pesado

**Solución:**
1. **Comprueba conexión:**
   - Abre www.google.com
   - Si es lenta, reinicia router (apaga 30 segundos)
2. **Usa wifi mejor:**
   - Acércate al router
   - O usa 4G si wifi es muy lento
3. **Reinicia el navegador:**
   - Cierra completamente (Cmd+Q en Mac, Alt+F4 en Windows)
   - Abre de nuevo
   - Intenta carga nuevamente
4. **Prueba en otro dispositivo:**
   - Si funciona → El problema era tu dispositivo
   - Si falla igual → Contacta soporte

---

## Análisis y Resultados

### P: "¿Por qué el análisis tarda tanto? (>2 minutos)"

**Tiempo esperado:**
- **Ciudadano:** 30 segundos - 2 minutos
- **Asesor:** 1 - 5 minutos (especialmente si hay benchmarking)

**Si tarda > 5 minutos:**
1. Abre la consola del navegador (F12)
2. Ve a pestaña "Network"
3. Mira si hay algún request en rojo (error)
4. Si ves error: **Recarga la página** (Ctrl+R)
5. Si persiste: **Contacta soporte** con screenshot de error

---

### P: "¿Por qué mi análisis no coincide con lo que espero?"

**Solución paso a paso:**

1. **Verifica que subiste el archivo correcto:**
   - En SAFI, ve a "Mis Sesiones"
   - Haz click en tu sesión actual
   - Mira "Documento Cargado" → ¿Es el año correcto? ¿Contiene tus datos?

2. **Verifica que completaste la Entrevista:**
   - SAFI hace preguntas personalizadas (Skill 3)
   - Si respondiste incompleto → análisis será parcial
   - Ve a "Reanudar Análisis" y completa todas las preguntas

3. **Comprueba tu borrador en RentaWEB:**
   - A veces RentaWEB muestra datos incorrectos
   - Entra en RentaWEB y revisa: "Mis Datos" → ¿Salarios son correctos? ¿Retenciones?
   - Si algo está mal en RentaWEB → SAFI no puede arreglarlo

4. **Si aún no cuadra:**
   - Contacta soporte con: tu DNI (anónimo), análisis ID, y qué esperas

---

### P: "SAFI encontró oportunidades que no sabía que tenía"

**Esto es normal.** SAFI analiza casos que ciudadanos frecuentemente pasan por alto:

**Ejemplos comunes:**
- **Deducción vivienda:** Muchos creen que "ya se descuenta" pero en realidad hay deducción adicional
- **Donativos:** Olvidas que donaste a un ONG en 2024 (recibo en email)
- **Gastos profesionales:** Si trabajas por cuenta propia, muchos gastos son deducibles

**¿Cómo verifico que SAFI está en lo correcto?**
1. Descarga la **Guía Visual PDF** que SAFI proporciona
2. Lee la sección "Por qué es importante" para cada oportunidad
3. Verifica que tienes la documentación requerida
4. Si dudas: **consulta con un asesor** (SAFI ofrecerá contactos si el riesgo es alto)

---

## Errores de Riesgo y Bloqueos

### P: "Mi cambio dice 🔴 ROJO. ¿Qué significa?"

**Significa:** AEAT tiene >15% probabilidad de auditar este cambio

**Esto NO significa que sea ilegal**, solo que hay riesgo.

**Opciones:**
1. **Contacta un asesor certificado:**
   - SAFI te proporciona contactos locales
   - Asesor revisar documentación y baja el riesgo
   - Costo típico: €50-200

2. **Proporciona más documentación:**
   - A veces falta 1 documento que baja el riesgo de ROJO a AMARILLO
   - Lee qué documentación requiere y reúnela
   - Vuelve a cargar sesión con documentación nueva

3. **Desiste del cambio:**
   - Si el riesgo no vale la pena
   - Simplemente no implementes este cambio

---

### P: "Dice que mi cambio está BLOQUEADO. ¿Por qué?"

**Motivos comunes:**

| Motivo | Significa | Solución |
|--------|-----------|----------|
| Score ≥70 (ciudadano) | Riesgo muy alto sin asesor | Contacta asesor certificado |
| Score ≥80 (asesor) | Cambio crítico, necesita override | Proporciona justificación + firma |
| Omisión intencional | FRAUDE detectado | SAFI rechaza automáticamente |
| Gastos sin documentación | Documentación insuficiente | Reúne documentación y vuelve a intentar |

**¿Cómo desbloquearse?**

**Si eres ciudadano:**
- Contacta asesor → asesor analiza como "Agente Asesor" → asesor puede hacer override
- Costo: €50-200 aproximadamente

**Si eres asesor:**
- Proporciona justificación profesional en el override
- Firma digitalmente
- SAFI registra override en audit trail

---

### P: "Dice FRAUDE DETECTADO. ¿Ahora qué?"

**Es una protección para ti.** SAFI bloqueó algo que sería ilegal.

**Causas detectadas:**
- Omitir ingresos que AEAT conoce
- Deducción a entidad no calificada
- Gastos que son gastos personales (no profesionales)

**Solución:**
1. **NO intentes insistir.** SAFI rechaza automáticamente.
2. **Entiende por qué es fraude:**
   - Lee el mensaje de SAFI
   - Explica las consecuencias legales (multa 2.000€+)
3. **Opción legal:**
   - Si ya omitiste ingresos: Contacta asesor para **Declaración Complementaria** (reduce sanciones)
   - Asesor presenta corrección voluntaria a AEAT
   - Pagas impuestos atrasados + pequeño interés (sin multa)

---

## Exportación de Archivos

### P: "No puedo descargar el PDF / Excel"

**Causas Posibles:**
- Navegador bloqueó la descarga
- Servidor de archivos sobrecargado
- Sesión expiró

**Solución:**
1. **Comprueba permisos de descarga:**
   - Algunos navegadores bloquean descargas de HTTPS con settings strict
   - Haz click derecho en link "Descargar" → "Guardar como"
   - Selecciona carpeta de destino

2. **Limpia cache navegador:**
   - Ctrl+Shift+Delete (o Cmd+Shift+Delete en Mac)
   - Selecciona "Archivos en caché"
   - Click "Borrar datos"
   - Vuelve a SAFI e intenta descarga

3. **Prueba con otro navegador:**
   - Chrome, Firefox, Safari, Edge
   - Si funciona en otro → El problema era tu navegador

4. **Reinicia sesión:**
   - Cierra SAFI
   - Abre en una pestaña nueva (o incógnito)
   - Vuelve a cargar tu análisis
   - Intenta descarga nuevamente

---

### P: "El PDF/Excel se abre pero está vacío o corrupto"

**Causa:** Archivo se descargó incompleto (conexión interrumpida)

**Solución:**
1. Elimina el archivo corrupto de tu ordenador
2. Vuelve a SAFI
3. Haz click "Descargar" nuevamente
4. Espera a que descargue 100% antes de abrir
5. Verifica que se descargó correctamente (tamaño > 100 KB)

---

### P: "¿Dónde encuentro mis exportaciones antiguas?"

**Ubicación:**
- **Ciudadano:** Ve a "Mis Análisis" → Selecciona análisis antiguo → "Descargar Archivos"
- **Asesor:** Ve a "Mis Clientes" → Selecciona cliente → "Documentos Históricos"

**Duración de archivos:**
- Se almacenan **90 días** después del último acceso
- Después se archivan (aún puedes contactar soporte para recuperar)

---

## Gestión de Sesión

### P: "¿Puedo usar SAFI en dos dispositivos a la vez?"

**Ciudadano:** SÍ, sin problemas
- Puedes tener sesión abierta en el móvil Y en el ordenador
- Cookie es compartida (si usas la misma cuenta AEAT)

**Asesor:** SÍ, pero con límites
- Máximo 3 sesiones simultáneas (para seguridad)
- Si intentas 4ª sesión → se cierra la sesión más antigua
- Razón: evita acceso no autorizado a archivos cliente

---

### P: "Mi sesión se cerró sin motivo"

**Causas Posibles:**
1. **Inactividad:** No hiciste nada durante 45 minutos
2. **Múltiples dispositivos:** Abriste SAFI en otro dispositivo (asesor)
3. **Token expiró:** >24 horas de sesión continua
4. **Servidor reinició:** Mantenimiento programado (raro)

**Solución:** Haz login nuevamente. Tu análisis se guardará en "Mis Análisis".

**¿Cómo evitarlo?**
- En configuración: Activa "Recuérdame por 180 días"
- O marca sesión como "Importante" (no se cierra por inactividad)

---

### P: "¿Cómo logout completamente?"

**Pasos:**
1. Ve a tu **Perfil** (esquina superior derecha)
2. Click **Cerrar Sesión**
3. Tu sesión se cierra
4. Cookie se borra (si seleccionaste "no recuérdame")

**Borrado de datos locales (opcional):**
- Si quieres borrar todo rastro del navegador:
  - Abre DevTools (F12)
  - Application → Local Storage → Delete "safi_*"
  - Application → Cookies → Delete "safi_*"

---

## Problemas de Rendimiento

### P: "SAFI está muy lento / se congela"

**Diagnóstico:**

1. **¿Es lento al subir archivos?**
   - Problema: conexión internet
   - Solución: Mejora wifi o usa 4G

2. **¿Es lento al analizar?**
   - Ciudadano: Espera hasta 2 minutos (es normal)
   - Asesor: Espera hasta 5 minutos con benchmarking (es normal)
   - Si tarda > tiempo esperado → Contacta soporte

3. **¿Es lento al descargar?**
   - Abre DevTools (F12) → Network
   - Mira velocidad de descarga
   - Si ves "stalled" (en rojo) → Conexión lenta
   - Intenta en otro momento del día (menos congestión)

4. **¿Se congela el navegador?**
   - Cierra SAFI
   - Reinicia navegador completo
   - Abre incógnito
   - Vuelve a SAFI
   - Si funciona → Cache estaba corrupto

---

### P: "Error de servidor 500"

**Significa:** Error interno en servidores SAFI

**Solución:**
1. **Espera 30 segundos** (servidor probablemente está reiniciando)
2. **Recarga página** (F5 o Ctrl+R)
3. Si persiste:
   - Intenta en **otro navegador**
   - Intenta en **otro dispositivo**
   - Intenta en **otra red** (4G vs wifi)
4. Si falla en todos lados → **Contacta soporte** (es un problema del servidor)

**¿Qué información proporcionar?**
- Hora exacta del error
- Lo que estabas haciendo
- Screenshot del mensaje de error
- Tu DNI (se guardaremos anónimo)

---

## Preguntas Técnicas Frecuentes

### P: "¿SAFI tiene acceso a mis datos AEAT?"

**Respuesta:** NO.

**Cómo funciona:**
1. TÚ descargas tu borrador desde RentaWEB
2. TÚ lo cargas a SAFI
3. SAFI ve SOLO lo que TÚ le das
4. AEAT no comparte tus datos con SAFI automáticamente
5. Si SAFI necesita datos AEAT (como certificación asesor), TÚ autorizas en login

---

### P: "¿Es seguro guardar mi borrador en SAFI?"

**Sí, es seguro:**
- **Encriptación:** AES-256 en tránsito + almacenamiento
- **Autenticación:** JWT tokens + certificados SSL
- **Acceso:** Solo tú (y tu asesor si lo permites)
- **AEAT:** No accede a archivos
- **Terceros:** No vemos tus datos

**Duración:** 90 días después de última sesión, luego se archiva

---

### P: "¿Qué pasa si olvido mi contraseña?"

**Procedimiento:**

**Ciudadanos:**
1. Click "¿Olvidaste contraseña?" en login SAFI
2. Introduce tu DNI
3. SAFI envía link de reset a tu email AEAT
4. Haz click en link (válido 24 horas)
5. Crea contraseña nueva
6. Login con contraseña nueva

**Si no recibes email:**
- Revisa spam/basura
- Espera 5 minutos (a veces tarda)
- Intenta reset nuevamente
- Si persiste: **Contacta soporte**

**Asesores:**
- No se puede reset online por seguridad
- Contacta Colegio de Asesores de tu provincia
- Ellos verifican identidad y resetean certificado

---

### P: "¿Cuál es la diferencia técnica entre Ciudadano y Asesor?"

| Aspecto | Ciudadano | Asesor |
|--------|-----------|--------|
| **UI/UX** | Educativa, sin jerga | Técnica, profesional |
| **Scoring** | Colores 🟢/🟡/🔴 | Numérico 0-100 |
| **Escalada** | ≥70 bloquea | ≥80 bloquea (con override) |
| **Exportación** | PDF guía + Excel checklist | 7 documentos (ejecutivo, matrices, cartas, etc.) |
| **Benchmarking** | No | Sí (cartera de clientes) |
| **Multi-documento** | 1 a la vez | 5 simultáneos, 20 máximo |
| **Tiempo análisis** | 30 seg - 2 min | 1 - 5 minutos |

---

### P: "¿Se puede integrar SAFI con otra software?"

**Sí, a través de API:**
- Endpoint: `https://api.safi.aeat.es/v1`
- Autenticación: JWT token
- Documentación: [Ver API Docs](./DOCUMENTACION_API_AGENTES.md)

**Casos de uso:**
- Asesores integran en su software de contabilidad
- RentaWEB podría integrar SAFI como sugerencia
- Aplicaciones móviles pueden usar API

**Para integrar:** Contacta `api@safi.aeat.es`

---

### P: "¿Cuál es el límite de clientes que un asesor puede tener?"

**Límites técnicos:**
- Máximo 100 clientes en cartera (límite SAFI)
- Máximo 20 documentos simultáneamente en sesión
- Máximo 5 análisis concurrentes (al mismo tiempo)

**¿Qué pasa si tienes >100 clientes?**
- Crea una sesión de asesor para sub-colegas (con mismo certificado)
- O usa API para distribuir entre múltiples equipos

---

## Escalación a Soporte

### Contacto Soporte

| Tipo de Problema | Canal | Tiempo Respuesta |
|------------------|-------|------------------|
| **Urgente (Error crítico)** | Teléfono: 915269528 | 15 minutos |
| **Técnico (Bug, performance)** | Email: soporte@safi.aeat.es | 2-4 horas |
| **Legal (Interpretación cambios)** | Email: asesoría@safi.aeat.es | 1-2 días |
| **Administrativo (Cambios datos)** | Portal web: safi.aeat.es/soporte | 24-48 horas |
| **Seguridad (Datos filtrados)** | Email urgente: security@safi.aeat.es | 1 hora |

### Horario Soporte

- **Ciudadano:** L-V 09:00-14:00 (sin soporte tardes/fines de semana)
- **Asesor:** L-V 08:00-19:00, Sábado 09:00-14:00

### Qué Información Proporcionar

**Siempre incluye:**
1. Tu DNI o certificación (anónimo si prefieres)
2. Qué estabas haciendo cuando ocurrió el error
3. Mensaje de error exacto (o screenshot)
4. Sistema operativo (Windows 10, Mac, Linux)
5. Navegador (Chrome, Firefox, Safari)

**Información que acelera resolución:**
- ID de sesión (aparece en URLs: `sess_ciudadano_abc123...`)
- Hora exacta del problema
- Pasos para reproducir el error
- ¿Funciona en otro dispositivo?
- ¿Funciona en otro navegador?

### Ejemplo Email a Soporte

```
Asunto: [URGENTE] Error cargando documento PDF

Cuerpo:
Hola,

Tengo un problema al cargar mi borrador IRPF:

Situación:
- Descargué borrador desde RentaWEB (2025)
- Intento cargarlo en SAFI
- Recibo error: "INVALID_FORMAT"
- PDF abre correctamente en Adobe Reader

Detalles técnicos:
- Sistema: Windows 11
- Navegador: Chrome (Versión 124)
- Hora del error: 13:45 del 13 de Abril 2026
- Tamaño archivo: 2.3 MB

¿Puede ayudame?

Gracias,
Juan López
DNI: 12345678A
```

---

### Escalación a Legal/Compliance

**Si tienes dudas sobre la LEGALIDAD de un cambio:**

1. **Primer nivel:** Lee la guía SAFI (sección "Por qué es importante")
2. **Segundo nivel:** Contacta un asesor certificado (SAFI proporciona contactos)
3. **Tercer nivel:** Si desconfías de SAFI:
   - Email: `asesoría@safi.aeat.es`
   - Asunto: "Pregunta sobre legalidad de cambio XYZ"
   - Respuesta en 1-2 días hábiles

**No intentes desmentir a SAFI por email casual.** Usa el procedimiento de escalación formal.

---

## Preguntas de Seguridad

### P: "¿Es legal usar SAFI para optimizar impuestos?"

**Sí, completamente legal.**

SAFI te ayuda a:
- ✅ Usar deducciones que la ley permite
- ✅ Estructurar ingresos dentro de límites legales
- ✅ Documentar cambios correctamente

SAFI **bloquea:**
- ❌ Omisión de ingresos
- ❌ Fraude deliberado
- ❌ Deducción de gastos personales

---

### P: "¿Qué pasa si AEAT audita después de usar SAFI?"

**Tres escenarios:**

**1. SAFI te aconsejó bien (95% de casos):**
- Documentación está completa ✅
- Cambios están dentro de la ley ✅
- AEAT audita → Aprueba sin problemas ✅

**2. SAFI se equivocó (raro):**
- SAFI cometió error en análisis
- AEAT rechaza el cambio
- Pagas impuestos atrasados + pequeño interés
- Sin multa (fue error honesto)

**3. Tú no proporcionaste documentación (tu responsabilidad):**
- Cambio estaba permitido, pero falta documentación
- AEAT audita → Multa significativa (500€-5.000€+)
- **Evítalo:** SAFI te dice qué documentación necesitas

---

### P: "¿Si cometo fraude, SAFI me denuncia?"

**No, SAFI no denuncia a AEAT.**

**Lo que SAFI hace:**
- Detecta cambios sospechosos
- Te lo **bloquea** (no implementado)
- Te lo **explica**
- Te ofrece soluciones legales

**Después es responsabilidad tuya** si intentas algo ilegal por otra vía.

---

## Conclusión

**Si tu problema no está en esta lista:**

Contáctanos:
- 📞 **Teléfono:** 915269528 (L-V 09:00-14:00)
- ✉️ **Email:** soporte@safi.aeat.es
- 🌐 **Portal web:** safi.aeat.es/soporte

**Tiempo de respuesta:**
- Crítico: 15 minutos
- Técnico: 2-4 horas
- Normal: 1-2 días

---

*Troubleshooting & FAQ Fase 3*  
*Actualizado: 13 de Abril, 2026*  
*Versión 1.0 - Inicial*
