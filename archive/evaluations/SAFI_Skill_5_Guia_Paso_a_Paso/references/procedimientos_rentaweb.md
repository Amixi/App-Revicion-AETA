# PROCEDIMIENTOS RENTAWEB 2025-2026

## Acceso a RentaWEB

```
URL: https://www.agenciatributaria.es/AEAT.internet/ir.html
Identificación:
  - DNI/NIE + Contraseña (si registrado)
  - O: Certificado digital (más seguro)
  - O: Clave PIN (if solicitud previa)

Primer acceso:
  1. Ir a www.aeat.es
  2. Buscar "RentaWEB"
  3. Click "Acceso"
  4. Si primera vez: "Registro" → crear usuario
  5. Email confirmación → verificar enlace
```

---

## Cambio 1: Aumentar Deducción Vivienda

```
DENTRO RENTAWEB:

1. Menú izquierdo → "Información fiscal"
2. Opción → "Modelo 100 - IRPF"
3. Si primera vez: descargar borrador previo
4. Click "Editar Borrador"

5. Sección "Declarante" → datos OK
6. Sección "Rendimientos Trabajo" → verificar montos
7. IMPORTANTE: Ir a "Deducciones" (último apartado)
8. Campo "Casilla 0100 - Vivienda Habitual"
9. Valor actual: [monto previo]
10. Nuevo valor: [€ documentado], máximo €9.015
11. Incluir descripción: "Hipoteca + IBI + servicios"
12. Click "Guardar cambios"

13. Sistema válida:
    - ¿Monto ≤ €9.015? ✓
    - ¿Dentro rango esperado? ✓
    - ¿Base imponible recalculada? ✓

14. Click "Aceptar cambios"
15. Verificar: Pantalla confirma nuevo total €[X]
16. Screenshot para comprobante

17. Click "Generar PDF" (borrador actualizado)
18. Descargar y guardar copia local
```

## Errores Comunes y Soluciones

```
ERROR 1: "Monto excede límite €9.015"
  Solución: Validar suma de recibos
  Si suma correcta pero sistema rechaza:
    - Contactar gestoría
    - O: Usar opción "Solicitar corrección"

ERROR 2: "Casilla 0100 no aparece"
  Causa: Sección "Deducciones" no visible
  Solución:
    - Scroll down a la página
    - O: Click "Expandir todas las secciones"
    - Casilla debe estar como campo editable

ERROR 3: "Cambio no se guarda"
  Causa: Session timeout
  Solución:
    - Logout completo (cerrar navegador)
    - Re-login y verificar cambio fue guardado
    - Si no: Intentar de nuevo

ERROR 4: "El documento de entrada no es válido"
  Causa: XML corrupto del borrador previo
  Solución:
    - Contactar AEAT (teléfono 901 12 12 12)
    - Solicitar "Borrador nuevo"
    - O: Usar gestoría para nuevo descargue
```

---

## Cambio 2: Registrar Donativo

```
DENTRO RENTAWEB:

1. Ya dentro borrador editado (pasos anteriores)
2. Ir a sección "Deducciones" (si ceraste, repetir paso 7)
3. Campo "Casilla 0101 - Donativo"
4. Valor actual: €[monto previo, si existe]
5. Nuevo valor: €[monto donativo], máximo 10% base
6. Incluir: Número entidad registrada AEAT (importante)

7. VALIDACIONES automáticas:
    - ¿Monto ≤ 10% base imponible? 
    - ¿Monto ≤ €150.000?
    - ¿Entidad registrada?

8. Si sistema pregunta "¿Entidad calificada?":
    - SI → continúa
    - NO → PARAR, verificar entidad en registro AEAT

9. Click "Guardar cambios"
10. Verificar confirmación
11. Screenshot para comprobante
```

---

## Cambio 3: Correcciones Capital Mobiliario

```
Sección "Capital Mobiliario" (dividendos, intereses)

1. En RentaWEB: buscar "Rendimientos Capital Mobiliario"
2. Campos típicos:
   - Casilla 0020: Dividendos
   - Casilla 0021: Retención dividendos
   - Casilla 0022: Intereses
   - Casilla 0023: Retención intereses

3. Procedimiento:
   - Sistema calcula retención automática
   - Usuario solo reporta montos percibidos
   - NO introducir retención manualmente (error común)

4. Si hay inconsistencia AEAT:
   - RentaWEB mostrará "Diferencia detectada"
   - Click en diferencia para ver detalles
   - Opción: "Aceptar datos AEAT" o "Reportar como mío"
   - Documentar decisión con justificación
```

---

## Cambio 4: Ganancias Patrimoniales

```
Sección "Ganancias y Pérdidas Patrimoniales"

1. Buscar "Ganancias Patrimoniales" o "Capital Patrimonial"
2. Campos:
   - Casilla 0030: Ganancias largo plazo (>1 año)
   - Casilla 0031: Pérdidas largo plazo
   - Casilla 0032: Ganancias corto plazo (<1 año)
   - Casilla 0033: Pérdidas corto plazo

3. Para cada operación:
   - Descripción: "Venta acciones XX", "Venta inmueble YY"
   - Ganancia/Pérdida: monto neto
   - Período tenencia: indicar si >1 año o <1 año
   - Documentación: tener a mano extracto broker o notaría

4. Sistema calcula:
   - Compensación automática pérdidas vs ganancias
   - Tratamiento fiscal diferente por plazo
   - Arrastres de años anteriores (si aplica)

5. CRÍTICO: 
   - Si ganancia >€5.000, tener documentación lista
   - Broker generará certificación si auditoría pregunta
```

---

## Cambio 5: Gastos Autónomo

```
Sección "Rendimientos Actividad Económica"

1. Buscar apartado "Gastos Actividad"
2. Campos disponibles:
   - Local/inmueble
   - Suministros materiales
   - Servicios profesionales
   - Gastos personal
   - Otros

3. Procedimiento:
   - Por cada categoría: introducir total anual
   - Sistema NO pide desglose (usar carpeta externa)
   - Mantener registros locales por si auditoría

4. Validaciones automáticas:
   - ¿Gastos < ingresos? (debe haber ganancia/pérdida neta)
   - ¿Ratio gasto/ingreso < 60%? (amarilla si >60%)
   - ¿Cotización SS reportada?

5. Cotización a Seguridad Social:
   - Campo "Cotizaciones": introducir monto
   - Sistema resta como deducción (20% tipicamente)
   - Si no figura: buscar apartado "Cotizaciones SS"

6. Si auditoría:
   - Carpeta local debe tener:
     * Factura por factura (incluso menores)
     * Libro diario o programa contabilidad
     * Declaración IVA trimestral (si aplicable)
```

---

## Cambio 6: Vivienda Habitual (Cambio Propiedad)

```
Si cambio de vivienda habitual durante año:

1. Ir a "Datos Personales" o "Vivienda Habitual"
2. Campo: "Fecha cambio residencia"
3. Sistema pide: 
   - Vivienda anterior: hasta [fecha]
   - Vivienda nueva: desde [fecha]

4. Si venta vivienda anterior:
   - Sistema automáticamente abre sección "Ganancias Patrimoniales"
   - Reportar ganancia/pérdida de venta
   - Documentación: notaría (escritura pública)

5. Si compra vivienda nueva:
   - Nueva deducción hipoteca aplica 2026
   - En 2025: solo período desde compra

6. IMPORTANTE:
   - Cambio residencia genera implicaciones múltiples
   - Asesor revisa automáticamente
   - Si duda: contactar antes de guardar
```

---

## Cambio 7: Eficiencia Energética

```
Sección "Deducciones" → "Eficiencia Energética"

1. Campo: "Mejoras energética realizadas en 2025"
2. Tipo de mejora (select):
   - Aislamiento térmico
   - Calefacción/A.C.
   - Energías renovables
   - Ventanas eficiencia
   - Sistema ventilación

3. Monto: introducir inversión total, máximo €4.000

4. Documentación NECESARIA:
   - Proyecto técnico (PDF): cálculo ahorro estimado
   - Certificado final: reducción real ≥30%
   - Facturas: detalle de gastos
   
5. Validación RentaWEB:
   - Si monto > €4.000: rechaza
   - Si sin certificado: aviso "requiere validación manual"
   - Sistema no valida documentación (AEAT verifica después)

6. Si hay advertencia:
   - Click "Continuar con advertencia"
   - O: Contactar gestoría para validación previa

7. TEMPORAL CRÍTICA:
   - Deducción aplica año en que se efectúa la mejora
   - Si obra finaliza enero 2026: deducción 2026 (no 2025)
   - Certificado final debe tener fecha en 2025 para deducir
```

---

## Cambio 8: Plan de Pensiones Privado

```
Sección "Rentas de Trabajo y Capital" o "Plan Pensiones"

1. Si contribuyó a Plan Pensiones en 2025:
   - Campo: "Aportaciones Plan Pensiones"
   - Monto máximo deducible: 30% de rendimiento trabajo
   - O límites por edad (si >50 años)

2. Documentación:
   - Certificado entidad gestora: comprobante aportación
   - Extracto cuenta: saldo final año

3. Validación:
   - Si monto > 30% rendimiento: rechaza
   - Sistema calcula límite automáticamente

4. Impacto:
   - Reduce base imponible directamente
   - Ahorro = monto × escala marginal
   - Fondos bloqueados hasta jubilación
```

---

## Finales: Guardar y Enviar

```
Una vez TODOS los cambios completados:

1. Revisar sección por sección:
   □ Identidad (nombres, NIF)
   □ Ingresos (trabajo, capital, patrimonial)
   □ Deducciones (vivienda, donativo, otros)
   □ Retenciones practicadas
   □ Cuota final

2. Buscar icono "Resumen" o "Vista previa"
3. Sistema genera PDF pre-llenado con cambios
4. Revisar TOTALES:
   - ¿Base imponible correcta?
   - ¿Cuota recalculada?
   - ¿Retenciones reflejan cambios?

5. Si TODO OK:
   - Click "Confirmar Declaración" o "Enviar Borrador"
   - Sistema muestra ÚLTIMO aviso antes envío
   - Click "Enviar a Hacienda" (punto de no retorno)

6. Después envío:
   - AEAT genera número de referencia
   - Screenshot pantalla confirmación
   - Email confirmación recibirás en 48h
   - Guardar todo como comprobante

7. Plazo límite:
   - RentaWEB acepta cambios: hasta 25-junio
   - Declaración se puede enviar: del 1 a 28 junio
```

---

## Troubleshooting: Contactos AEAT

```
PROBLEMAS TÉCNICOS:
  Teléfono: 901 12 12 12 (lunes-viernes 9-19h)
  Email: consultas@aeat.es
  Chat: https://www.aeat.es/aeat.internet/ir.html (si disponible)

PROBLEMAS CONTENIDO:
  Contactar Gestoría/Asesor
  O: AEAT (si son dudas normativas)

CAMBIOS POST-ENVÍO:
  Si detectas error después envío:
  1. NO enviar declaración nueva
  2. Usar "Solicitud Corrección" en AEAT
  3. O: Contactar a través de "Consultas Tributarias"
```

---

*Procedimientos RentaWEB vigentes para campaña 2025-2026. Versión para contribuyentes que declaran por Internet.*
