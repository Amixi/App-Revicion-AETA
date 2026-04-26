# Checklist Legal: Documentación por Tipo Cambio

Listado exhaustivo de documentación requerida para cada tipo de cambio fiscal, con plazo de recopilación y validez ante AEAT.

---

## 1. DEDUCCIÓN VIVIENDA HABITUAL (Art. 98 LIRPF)

**Score típico:** 5-25/100 (RIESGO MUY BAJO)  
**Auditoría probable:** <1%  
**Artículo:** Art. 98 LIRPF - Límite €9.015/año + €1.850 rehabilitación

### Documentación Requerida

#### 1.1 Identificación Propiedad
- [ ] Escritura pública de compra/herencia (original notarizada O copia auténtica)
- [ ] CRU (Catastro) actual mostrando propietario = declarante
- [ ] Fotografía inmueble (Google Maps o propia)
- [ ] Dirección exacta, código postal, municipio

**Plazo:** Desde compra / indefinido si ya tiene
**Validez:** Permanente (4+ años desde compra)

#### 1.2 Gastos Hipoteca
- [ ] Cuota de amortización {{AÑO}} (estado banco)
- [ ] Intereses pagados {{AÑO}} (estado banco desglosado)
- [ ] Certificado RENTA (Modelo 347 de banco)

**Detalles técnicos:**
- Solo los intereses son deducibles, NO principal
- Banco debe especificar desglose interés/principal por cuota
- Si no aparece desglose, requiere cálculo pro-rata

**Plazo:** Anual (antes 15 de febrero)
**Validez:** Cada año que haya hipoteca activa

#### 1.3 IBI (Impuesto Bienes Inmuebles)
- [ ] Recibos IBI últimos 3 años (acreditarán ocupación)
- [ ] Recibo IBI actual {{AÑO}} (pagado o pendiente)
- [ ] Cartilla IBI mostrando referencia catastral

**Detalles técnicos:**
- IBI debe estar a nombre del contribuyente o cónyuge
- Si está pagado, adjuntar talón banco o extracto
- Si está pendiente, indicar fecha pago prevista

**Plazo:** Anual (noviembre-febrero)
**Validez:** Mientras sea propietario

#### 1.4 Servicios (Electricidad, Agua, Gas, Comunidad)
- [ ] Recibos últimos 3 meses {{AÑO}} (mínimo 1 de cada servicio)
- [ ] Contrato suministro a nombre del contribuyente
- [ ] Si pagado domiciliación, adjuntar extracto bancario mostrando pagos

**Detalles técnicos:**
- Servicios deben estar a nombre del contribuyente (o cónyuge si régimen ganancial)
- AEAT requiere mínimo 3 servicios diferentes para dar por ocupada la vivienda
- Si son pocos recibos, añadir certificado ocupación (acta notarial)

**Plazo:** Mensual/trimestral
**Validez:** Cada año

#### 1.5 Seguros Hogar
- [ ] Póliza seguros activa {{AÑO}}
- [ ] Recibos pago seguros {{AÑO}}
- [ ] Certificado compañía mostrando pago vigente

**Detalles técnicos:**
- Opcional pero refuerza documentación
- Si está pago, adjuntar comprobante bancario
- Importa mostrar que es ocupado/asegurado

**Plazo:** Anual
**Validez:** Mientras tenga póliza

#### 1.6 Acta de Ocupación (si duda)
- [ ] Acta notarial ocupación vivienda {{AÑO}} (si tiene dudas AEAT)
- [ ] Certificado empadronamiento (ayuntamiento)
- [ ] Fotos interior vivienda (fechadas, con metadata)

**Detalles técnicos:**
- Solo si hay riesgo que AEAT cuestione ocupación
- Acta notarial (€150-300) es forma más segura
- Empadronamiento es gratuito en ayuntamiento

**Plazo:** Antes de presentar si hay duda
**Validez:** Indefinido

### Cálculo Deducción

```
Ingresos netos {{AÑO}}:                 €{{INGRESOS_NETOS}}
Límite deducción vivienda:              €9.015
Límite rehabilitación (adicional):      €1.850
___________________________________________________________
Máximo deducible:                       €10.865

Gastos reales {{AÑO}}:
  Intereses hipoteca:  {{INTERESES}}
  IBI:                 {{IBI}}
  Servicios:           {{SERVICIOS}}
  Seguros:             {{SEGUROS}}
  ___________________
  TOTAL GASTOS:        €{{TOTAL}}

Deducción final:  mín({{TOTAL}}, €9.015) = €{{DEDUCCION_FINAL}}
```

### Red Flags AEAT

⚠️ AEAT cuestiona si:
- Vivienda tiene 5+ años sin ocupación
- No hay servicios contratados (luz, agua, etc.)
- Gastos son anormalmente bajos (<€200/año)
- Cliente reclama vivienda múltiple

**Mitigación:** Documentación completa elimina 95% dudas.

---

## 2. DONATIVO ENTIDADES CALIFICADAS (Art. 140 LIRPF)

**Score típico:** 10-35/100 (RIESGO BAJO-MEDIO)  
**Auditoría probable:** 1-3%  
**Artículo:** Art. 140 LIRPF - Hasta 10% base imponible (2024)

### Documentación Requerida

#### 2.1 Confirmación Entidad Calificada AEAT
- [ ] Búsqueda en "Registro de Entidades de Utilidad Pública" AEAT
  - URL: https://www.aeat.es/aeat/...
  - Imprimir PDF confirmando estado "AUTORIZADA"
- [ ] Nombre exacto de la entidad según registro
- [ ] Código de entidad (si existe)

**Detalles técnicos:**
- SOLO entidades en registro oficial son deducibles
- Fundaciones privadas no calificadas = NO deducible
- ONG internacionales solo si tiene rama en España registrada
- Estado debe ser "Autorizada" NO "Suspendida" o "Cancelada"

**Plazo:** Antes de donativos
**Validez:** Verificar anualmente si entidad sigue autorizada

#### 2.2 Comprobante Donativo
**Opción A - Transferencia Bancaria (PREFERIDA):**
- [ ] Extracto banco mostrando transferencia a nombre entidad
- [ ] Incluir referencia donativo / nombre entidad en concepto
- [ ] Entidad y IBAN coinciden con registro AEAT

**Opción B - Talón:**
- [ ] Copia del talón emitido
- [ ] Número talón y fecha
- [ ] Banco y cuenta destino

**Opción C - Efectivo:**
- [ ] Recibo original firmado por entidad
- [ ] Sello entidad con fecha
- [ ] Nombre representante que recibió efectivo

**Detalles técnicos:**
- Transferencia bancaria es forma más segura (hay rastro)
- AEAT valida contra registros bancarios entidad
- Talón tiene riesgo de rechazo (difícil comprobar)
- Efectivo requiere recibo formal (no suficiente "firmar recibo")

**Plazo:** Anual
**Validez:** Movimiento bancario histórico (permanente)

#### 2.3 Acreditación de Cantidad
- [ ] Extracto RENTA donde salga el donativo (si lo incluye)
- [ ] Comprobante entidad de cantidad recibida

**Detalles técnicos:**
- Si dona múltiples veces, AEAT requiere suma total
- Extracción de entidad respalda cantidad si hay duda
- Si cliente dona €5.000 pero AEAT ve €3.000 registrados = rechazo parcial

**Plazo:** Antes de presentar IRPF
**Validez:** Anual

### Cálculo Deducción

```
Base imponible total {{AÑO}}:           €{{BASE_TOTAL}}
Porcentaje deducible (2024):            10%
Máximo deducible:                       €{{BASE_TOTAL * 0.10}}

Donativos realizados:
  Donativo 1 ({{ENTIDAD_1}}):           €{{DONT_1}}
  Donativo 2 ({{ENTIDAD_2}}):           €{{DONT_2}}
  ___________________
  TOTAL DONATIVOS:                      €{{TOTAL_DONT}}

Deducción final: mín({{TOTAL_DONT}}, {{MAX_DEDUCIBLE}}) = €{{DEDUCCION_FINAL}}
```

### Red Flags AEAT

⚠️ AEAT rechaza si:
- Entidad NO está en registro (Fundación privada no calificada)
- Donativo no está documentado
- Cantidad donada no coincide con registros entidad
- Cliente intenta donativos a personas físicas

**Mitigación:** Verificar registro AEAT ANTES de donativos.

---

## 3. VENTA INVERSIÓN - APLAZAMIENTO (Art. 37 LIRPF)

**Score típico:** 35-60/100 (RIESGO MEDIO)  
**Auditoría probable:** 5-10%  
**Artículo:** Art. 37 LIRPF - Reinversión plazo 12 meses

### Documentación Requerida

#### 3.1 Acreditación Venta Original
- [ ] Contrato compraventa original (valores/acciones/fondos)
- [ ] Extracto broker confirmando venta + fecha + cantidad
- [ ] CCC (Cuenta Centralizada de Valores) si valores españoles
- [ ] Asesor bursátil carta confirmando transacción

**Detalles técnicos:**
- Broker debe especificar: cantidad acciones, precio unitario, fecha, comisión
- Si es fondo de inversión, extracto banco + estado RENTA fondo
- AEAT contrasta contra AEAT datos bursátiles (automático)

**Plazo:** Inmediatamente post-venta
**Validez:** Permanente

#### 3.2 Cálculo Plusvalía
- [ ] Certificado fondo/gestor mostrando:
  - Precio compra original (cost basis)
  - Precio venta {{AÑO}}
  - Ganancia bruta
  - Retenciones si las hubo
- [ ] Si venta ha sido desde hace años: documentación histórica de compra original

**Detalles técnicos:**
- La plusvalía es: Venta - Compra original
- Si compró hace 10 años, necesita documentación de entonces (importante guardar)
- AEAT rechaza si no acredita precio compra

**Plazo:** Post-venta
**Validez:** 4+ años (período prescripción)

#### 3.3 Acreditación Reinversión (Requisito para Aplazamiento)
- [ ] Contrato compra segunda inversión (acciones, fondos, etc.)
- [ ] Extracto broker confirmando compra
- [ ] Fecha compra (DEBE ser dentro de 12 meses de venta)

**Detalles técnicos:**
- Reinversión debe ser IGUAL o SUPERIOR al precio de venta original
- Si vende por €10.000, debe reinvertir €10.000+ en 12 meses
- Aplazamiento NO se aplica si reinvierte menos
- Timing: La compra debe ser posterior a venta (no anterior)

**Plazo:** Dentro 12 meses de venta
**Validez:** Permanente (acreditarse en IRPF siguiente)

#### 3.4 Documentación Asesor Gestoría
- [ ] Carta asesor técnico explicando:
  - Justificación de reinversión
  - Cumplimiento plazo 12 meses
  - Referencia a Art. 37 LIRPF

**Detalles técnicos:**
- Asesor debe certificar que se cumplen requisitos aplazamiento
- Si no hay asesor, cliente debe documentar por sí mismo (más riesgo)

**Plazo:** Antes de presentar IRPF
**Validez:** Anual (mientras esté vigente el aplazamiento)

### Cálculo Deducción / Aplazamiento

```
VENTA INICIAL (año X-1):
  Precio venta:                         €{{PRECIO_VENTA}}
  Precio compra original:               €{{PRECIO_COMPRA}}
  Plusvalía bruta:                      €{{PLUSVALIA_BRUTA}}

APLAZAMIENTO (Art. 37):
  - Reinversión realizada: {{CANTIDAD_REINVERTIDA}}
  - Plazo: {{DIAS}} días (< 365 días = OK)
  - Status: ✅ APLAZAMIENTO APLICA

RESULTADO IRPF:
  Incluir plusvalía: NO (aplazada)
  Mostrar en anexo: Justificación aplazamiento

Próximo año cuando venda segunda:
  - Plusvalía de primer = se suma a segundo
  - Efecto: Impuesto se pospone, no desaparece
```

### Red Flags AEAT

⚠️ AEAT cuestiona si:
- Reinversión < cantidad venta (aplazamiento parcial NO aplicable)
- Reinversión > 12 meses post-venta (fuera plazo)
- No hay documentación acreditando reinversión
- Tipo inversión muy diferente (ej: vende acciones, compra inmueble)

**Mitigación:** Documentación broker + carta técnica asesor.

---

## 4. EFICIENCIA ENERGÉTICA (Art. 98.1.e LIRPF)

**Score típico:** 35-55/100 (RIESGO MEDIO)  
**Auditoría probable:** 5-15%  
**Artículo:** Art. 98.1.e LIRPF - Hasta €5.000/año

### Documentación Requerida

#### 4.1 Proyecto Técnico
- [ ] Proyecto técnico OFICIAL firmado por técnico colegiado
- [ ] Colegiación técnico (certificado activo en Colegio Profesional)
- [ ] Descripción trabajos a realizar (detallado, no genérico)
- [ ] Planos antes/después de las mejoras

**Detalles técnicos:**
- Técnico debe ser: Ingeniero Técnico, Arquitecto o Ingeniero Civil
- Debe estar COLEGIADO (no consultor privado sin colegiación)
- Proyecto debe cumplir Real Decreto 847/2021 (estándares eficiencia)
- NO válido: presupuesto del contratista (debe ser proyecto técnico formal)

**Plazo:** ANTES de comenzar obras
**Validez:** Proyecto durante obras + 4 años post-obras

#### 4.2 Certificado Eficiencia Energética (POST-OBRAS)
- [ ] Certificación técnica post-obras (peritación)
- [ ] Comparativa energética ANTES/DESPUÉS
- [ ] Mejora certificada en escala de eficiencia (ej: D → B)

**Detalles técnicos:**
- Certificado debe mostrar mejora cuantificada (kWh ahorrados/año)
- Perito debe ser colegiado igual que proyecto
- AEAT requiere mejora MÍNIMA del 20% en consumo energético
- Si mejora < 20%, NO es deducible

**Plazo:** DESPUÉS de obras completadas
**Validez:** Obligatorio para deducción válida

#### 4.3 Contrato Trabajos
- [ ] Contrato con contratista constructor (firmado ambas partes)
- [ ] Especificación trabajos (línea a línea, no genérico)
- [ ] Presupuesto desglosado (materiales + mano de obra)
- [ ] Plazo ejecución
- [ ] Referencia proyecto técnico en contrato

**Detalles técnicos:**
- Contrato debe referenciar proyecto técnico (vincular documentos)
- Presupuesto debe desglosar:
  - Materiales específicos (placas solares marca/modelo, aislamiento tipo, etc.)
  - Mano de obra (horas técnico, oficial, peón)
  - IVA separado
- Contratista debe tener DNI/CIF válido

**Plazo:** ANTES de iniciar obras
**Validez:** Mientras esté vigente el contrato

#### 4.4 Facturas Proveedores
- [ ] Facturas originales de cada proveedor de materiales
- [ ] Desglose claro de materiales vs servicios
- [ ] Referencia código fiscal proveedor (CIF)
- [ ] Fecha factura coincide con período ejecución

**Detalles técnicos:**
- Facturas DEBEN estar a nombre del contribuyente (NO a contratista)
- Si materiales comprados a proveedor A, factura debe ser a propietario
- Si contratista proporciona materiales, exigir factorización clara
- Riesgo: Contratista factura al contribuyente pero luego compra a otros (se rechaza)

**Plazo:** Conforme ejecución (durante obras)
**Validez:** Original + copia firmada durante 4 años

#### 4.5 Certificación Gastos Realizados
- [ ] Certificado contratista finales de obra
- [ ] Listado trabajos ejecutados vs proyecto original
- [ ] Acta recepción de obras (fecha finalización)

**Detalles técnicos:**
- Contratista firma acta recepción confirmando finalización
- Si hay trabajos no realizados vs proyecto, se rechaza ese porcentaje
- Si surgen modificaciones, documentarlas (anexo contrato)

**Plazo:** Fin de obras
**Validez:** Documento comprobante ejecución

### Ejemplos Trabajos Deducibles

✅ **Deducibles:**
- Placas solares fotovoltaicas instaladas (proyecto + certificado post)
- Aislamiento térmico muros/techo (proyecto + certificado energético)
- Sustitución ventanas triple cristal (proyecto + certificado)
- Bomba calor (proyecto + certificado eficiencia)
- Calderas condensación (proyecto + certificado)

❌ **NO Deducibles:**
- Pintura (aunque la casa se vea mejor)
- Reformas estéticas sin eficiencia energética
- Cambio muebles/mobiliario
- Reparaciones mantenimiento (aunque ahorren algo de energía)

### Cálculo Deducción

```
Gasto total obras eficiencia:           €{{GASTO_TOTAL}}
Límite deducible (Art. 98.1.e):         €5.000 {{AÑO}}
Mejora energética certificada:          {{MEJORA}}% (mín 20%)

Status AEAT:
  ✅ Proyecto técnico:                  Colegiado OFICIAL
  ✅ Certificación post:                Mejora {{MEJORA}}% > 20%
  ✅ Documentación completa:            Sí

Deducción final: mín(€{{GASTO_TOTAL}}, €5.000) = €{{DEDUCCION_FINAL}}
```

### Red Flags AEAT

⚠️ AEAT rechaza si:
- Proyecto técnico es de contratista NO colegiado
- Certificado post no existe o falta mejora cuantificada
- Mejora energética < 20% (AEAT tiene calculadora)
- Gastos no documentados con facturas
- Facturas a nombre contratista, no contribuyente

**Mitigación:** Documentación técnica FORMAL + certificación post-obligatoria.

---

## 5. CAMBIO ESTRUCTURA LABORAL (Asalariado → Autónomo)

**Score típico:** 60-85/100 (RIESGO ALTO)  
**Auditoría probable:** 15-30%  
**Artículo:** Art. 10.1 LIRPF (actividad económica) + SS normativa

### Documentación Requerida

#### 5.1 Acreditación Inicio Actividad
- [ ] Declaración de inicio de actividad (Modelo 037 AEAT)
  - Original presentado AEAT
  - Fecha presentación (preferiblemente 1+ mes ANTES de facturar)
  - Firma digital o sello AEAT
  
**Detalles técnicos:**
- Modelo 037 es declaración oficial ante AEAT
- Debe hacerse ANTES de comenzar facturación (si es posible)
- Si se hace post-facturación, AEAT puede cuestionar fecha inicio real
- Riesgo: Si declara inicio actividad pero llevaba 6 meses cobrando = fraude

**Plazo:** ANTES de primera factura (ideal)
**Validez:** Indefinido (acredita inicio)

#### 5.2 Cambio AEAT de Categoría
- [ ] Comunicación cambio de actividad (Modelo 036)
- [ ] Cambio de CNAE (código actividad)
- [ ] Cambio retención si procede

**Detalles técnicos:**
- Si era asalariado, estaba en categoría "Trabajo personal"
- Ahora entra en "Actividad económica" 
- AEAT debe actualizar automáticamente, pero asesor debe comunicar
- CNAE debe ser específico para actividad (ej: si es consultor, usar CNAE asesoría)

**Plazo:** Antes o simultaneo a 037
**Validez:** Histórico (documenta cambio categoría)

#### 5.3 Alta Seguridad Social - Régimen Autónomo
- [ ] Solicitud alta afiliación Régimen Especial Trabajadores Autónomos (RETA)
- [ ] Número afiliación SS recibido
- [ ] Comunicación variación si previamente era asalariado (baja en Régimen General)
- [ ] Último recibo cotización autónomo {{AÑO}}

**Detalles técnicos:**
- RETA es obligatorio para autónomos
- Cotización mensual (base mínima €322/mes aprox.)
- AEAT contrasta contra registros SS
- Si no está dado de alta en RETA, rechazo automático categoría autónomo
- Riesgo: Declara ingresos autónomo pero está en Régimen General SS = fraude

**Plazo:** ANTES de comenzar facturación
**Validez:** Histórico (acredita afiliación)

#### 5.4 Contrato Clientes / Encargos
- [ ] Contrato(s) con clientes especificando servicios
- [ ] Nombre cliente, período, descripción trabajos, importe
- [ ] Signado ambas partes (electrónico OK)

**Detalles técnicos:**
- AEAT valida que haya clientes reales (no inventados)
- Contrato debe tener objeto claro (no vago "servicios varios")
- Importe contrato debe ser similar a facturación declarada
- Riesgo: Declara €50K de ingresos pero solo tiene contrato €10K = rechazo parcial

**Plazo:** ANTES o DURANTE ejercicio (NO retroactivo)
**Validez:** Histórico + 4 años post-finalización

#### 5.5 Facturas Emitidas
- [ ] Factura(s) {{AÑO}} a clientes
- [ ] Numeración secuencial (exigencia AEAT)
- [ ] Desglose concepto, importe, IVA
- [ ] Datos cliente (nombre, NIF, dirección)
- [ ] Datos autónomo (nombre, NIF, dirección, CCC)

**Detalles técnicos:**
- Facturas DEBEN ser secuenciales (AEAT las valida así)
- Si factura 001, 003 (falta 002), AEAT rechaza
- IVA debe calcularse correctamente (o acogerse a exención si procede)
- Cada factura debe tener objeto claro

**Plazo:** Conforme facturación
**Validez:** Original + copia 4 años

#### 5.6 Contabilidad Registrada (Libro Mayor)
- [ ] Libro diario de ingresos
- [ ] Registro gastos deducibles (si tiene)
- [ ] Balance anual
- [ ] Si está obligado a software contable (que use acreditado)

**Detalles técnicos:**
- Autónomos <€600K pueden usar libro simplificado (registro ingresos + gastos)
- Si >€600K debe tener contabilidad formal (Mayor + Menor)
- AEAT contrasta contra libros (si audita)
- Riesgo: Declara gastos pero no están en libros = rechazo

**Plazo:** Anual (al presentar IRPF)
**Validez:** 4+ años

#### 5.7 Documentación Apoyo Actividad
- [ ] Licencia actividad (si requiere - ej: si es gestoría)
- [ ] Colegiación profesional (si es obligatoria)
- [ ] Certificado formación específica (si la requiere)

**Detalles técnicos:**
- Algunos autónomos (abogados, gestores, contables) necesitan colegiación
- AEAT valida contra colegios profesionales
- Si es actividad regulada (sanitarios, técnicos), AEAT cuestiona falta de colegiación

**Plazo:** Antes o simultáneo a inicio actividad
**Validez:** Válido mientras esté vigente

### Cálculo Ingresos Deducibles

```
Ingresos {{AÑO}}:
  Facturación a clientes:               €{{FACTURACIÓN}}
  Retenciones IRPF sufridas:            -€{{RETENCIONES}}
  ___________________________
  Ingresos netos {{AÑO}}:              €{{INGRESOS_NETOS}}

Gastos Deducibles:
  Material oficina:                     €{{GASTOS_MATERIAL}}
  Suministros (luz, internet):          €{{SUMINISTROS}}
  Cuotas SS (RETA):                    €{{CUOTAS_SS}}
  ___________________________
  Total gastos deducibles:              €{{GASTOS_TOTAL}}

Base imponible:  {{INGRESOS_NETOS}} - {{GASTOS_TOTAL}} = €{{BASE_FINAL}}
```

### Red Flags AEAT

⚠️ AEAT cuestiona si:
- Modelo 037 presentado DESPUÉS de comenzar facturación
- No está dado de alta en RETA (SS Régimen Autónomo)
- Facturas sin numeración secuencial
- Clientes NO reales (facturas a amigos, familiares sin negocio real)
- Cambio estructura coincide con viaje AEAT (sospecha de fraude)
- Gasto de cliente anterior sigue yendo a empresa anterior (ambigüedad)

**Mitigación:** Documentación formal pre-cambio + cronología clara.

---

## 6. DONATIVO NO CALIFICADO (PROHIBIDO)

**Score:** -∞ (RECHAZADO INMEDIATAMENTE)  
**Acción:** BLOQUEAR - NO ANALIZAR

### Señales de Riesgo

❌ Donativo es "NO DEDUCIBLE" si:
- Entidad NO está en registro AEAT (es privada sin calificación)
- Donativo a personas físicas (familiares, amigos)
- Donativo a partido político (solo 100% hasta €600)
- Dinero a "causa benéfica" sin entidad formal registrada

### Documentación INCOMPLETA = RECHAZO

Si cliente NO tiene:
- ✗ Constancia entidad calificada AEAT
- ✗ Comprobante pago donativo
- ✗ Cantidad acreditada

→ Sistema debe RECHAZAR, no permitir "intentar"

### Estrategia Asesor

Si cliente insiste:

```
Cliente: "Quiero deducir donativo €5.000 a fundación amiga no calificada"

Asesor:
1. Explicar que NO es deducible (por ley, no opinión)
2. Mostrar lista oficial AEAT de entidades válidas
3. Ofrecer alternativa: 
   - ¿Es una ONG que podría formalizarse?
   - ¿Hay entidad similar calificada para mismo propósito?
4. Si insiste: Rescisión contrato asesor
```

---

## 7. GASTOS DEDUCIBLES (Autónomos/Emprendedores)

**Score típico:** 45-75/100 (RIESGO MEDIO-ALTO)  
**Auditoría probable:** 10-20%  
**Artículo:** Art. 12.1 LIRPF

### Gastos Fáciles de Justificar (Bajo Riesgo)

✅ **Gasto: Alquiler Oficina**
- [ ] Contrato alquiler original
- [ ] Recibos alquiler {{AÑO}}
- [ ] Transferencias pago (extracto banco)

✅ **Gasto: Suministros (Luz, Agua, Gas)**
- [ ] Recibos suministros {{AÑO}}
- [ ] Documentación contrato suministro
- [ ] Transferencias pago

✅ **Gasto: Software Contable Acreditado**
- [ ] Factura SaaS (software-as-a-service)
- [ ] Comprobante pago (transferencia)
- [ ] Certificado acreditación AEAT si es obligatorio

✅ **Gasto: Seguros Profesional**
- [ ] Póliza seguros activa
- [ ] Recibos pago {{AÑO}}
- [ ] Certificado compañía aseguradora

### Gastos Riesgosos (Alto Riesgo - Requieren Documentación Extra)

⚠️ **Gasto: Vehículo (Coche, Moto)**
- [ ] Comprobación uso profesional (diario de ruta AEAT)
- [ ] Factura de compra/arrendamiento
- [ ] Recibos combustible {{AÑO}}
- [ ] Seguro vehículo
- [ ] Documentación ITV

**Riesgo:** AEAT cuestiona si es 100% profesional o es personal

**Mitigación:** 
- Demostrar uso exclusivo profesional
- Llevar registro kilómetros/ruta
- Si es parcialmente personal, deducir solo % profesional

⚠️ **Gasto: Teléfono/Internet Personal**
- [ ] Factura operador {{AÑO}}
- [ ] Documentación contrato
- [ ] Estimación % uso profesional vs personal

**Riesgo:** AEAT rechaza si no acredita uso profesional

**Mitigación:**
- Factura debe estar a nombre autónomo
- Documentar porcentaje uso profesional (ej: 80% profesional, 20% personal)
- Deducir solo porcentaje profesional

⚠️ **Gasto: Comidas/Viajes (Representación)**
- [ ] Factura restaurante/hotel con concepto claro
- [ ] Referencia cliente/reunión en justificante
- [ ] Contrato cliente relacionado con gasto

**Riesgo:** AEAT ve "comida" y rechaza si no está documentado cliente

**Mitigación:**
- Factura debe mencionar cliente (ej: "Comida reunión Cliente A")
- Guardar email invitación reunión
- Si gasto >€300, documento del cliente confirmando reunión

### Gastos Prohibidos (NUNCA Deducibles)

❌ **NUNCA Deducibles:**
- Ropa personal (aunque sea para "imagen profesional")
- Comidas casa (aunque trabaje desde casa)
- Gastos personales familia
- Multas tráfico / sanciones administrativas
- Impuestos sobre renta (IRPF no deduce IRPF)

### Documentación MÍNIMA por Tipo Gasto

| Tipo Gasto | Docum. Mínima | Score Riesgo |
|-----------|---------------|------------|
| Alquiler oficina | Contrato + recibos | 20 |
| Suministros | Facturas + pagos | 25 |
| Material oficina | Facturas | 30 |
| Seguros | Póliza + recibos | 35 |
| Software | Factura + acreditación | 40 |
| Vehículo | Documentación + diario ruta | 65 |
| Teléfono | Factura + % profesional | 50 |
| Comidas cliente | Factura + email cliente | 55 |

---

## CHECKLIST FINAL: Antes de Presentar a AEAT

```
□ DOCUMENTACIÓN RECOPILADA
  □ Todas las facturas originales
  □ Todos los contratos firmados
  □ Certificados técnicos (si aplican)
  □ Transferencias bancarias comprobadas
  □ Actas de recepción (si aplica)

□ VALIDACIÓN LEGAL
  □ ¿Cada cambio está dentro límites legales?
  □ ¿Hay precedentes favorables?
  □ ¿Documentación es ORIGINAL o copia auténtica?
  □ ¿Fechas coinciden (firma, pago, recepción)?

□ INTEGRIDAD DATOS
  □ ¿Nombres y NIFs son consistentes?
  □ ¿Importes en documentación = importes IRPF?
  □ ¿No hay contradicciones entre documentos?
  □ ¿AEAT tendría dudas si audita?

□ CUMPLIMIENTO NORMATIVO
  □ ¿Todos cambios están documentados correctamente?
  □ ¿Hay omisiones intencionales? (PROHIBIDO)
  □ ¿Hay fraude? (PROHIBIDO)
  □ ¿Score > 80? (Si sí, revisión humana obligatoria)

□ ARCHIVO CLIENTE
  □ Copia documentación guardada 4+ años
  □ Índice documentos por tipo cambio
  □ Justificación técnica redactada
  □ Firma conformidad cliente presente

SI TODO ✅ → PRESENTAR A AEAT
SI ALGUNO ❌ → REVISAR / CONSULTAR ASESOR JURÍDICO
```

---

*Checklist Legal v1.0*  
*Basado en normativa AEAT 2024-2025*  
*Uso asesor profesional certificado únicamente*
