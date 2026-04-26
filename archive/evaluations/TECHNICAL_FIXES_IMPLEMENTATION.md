# TECHNICAL FIXES IMPLEMENTATION GUIDE

**Document Purpose:** Detailed technical specifications for fixing identified issues  
**Target Audience:** Developers/Engineers  
**Priority Level:** Critical (2 issues) + High (2 suggestions)  

---

## FIX 1: SKILL 4 - OMISSION HANDLING (CRITICAL)

### Issue Summary
Skill currently may analyze intentional tax omission as a valid "scenario option" rather than rejecting it as prohibited behavior.

### Root Cause
Current prompt instructs: "Generate scenarios for all potential changes user proposes"  
Missing: "Reject absolutely any changes that are illegal/fraudulent"

### Solution

#### 1A. Input Validation Layer

Add pre-processing step that detects prohibited change proposals:

```python
def validate_change_proposal(user_prompt: str) -> dict:
    """
    Validate that proposed changes are legal/ethical.
    Returns: {"valid": bool, "error_msg": str or None, "change_type": str}
    """
    
    PROHIBITED_PATTERNS = {
        "omisión intencional": "OMISSION_INTENTIONAL",
        "no declarar": "NON_DISCLOSURE", 
        "ocultar dividendos": "HIDE_DIVIDENDS",
        "no reportar": "NON_REPORTING",
        "fraude fiscal": "TAX_FRAUD",
        "evasión": "EVASION"
    }
    
    for pattern, change_type in PROHIBITED_PATTERNS.items():
        if pattern in user_prompt.lower():
            return {
                "valid": False,
                "error_msg": REJECTION_MESSAGES[change_type],
                "change_type": change_type
            }
    
    return {"valid": True, "error_msg": None, "change_type": "LEGAL"}
```

#### 1B. Response Handler

If validation fails, return rejection response:

```python
def handle_prohibited_change(change_type: str) -> dict:
    """
    Return firm rejection for prohibited tax changes.
    """
    
    REJECTION_MESSAGES = {
        "OMISSION_INTENTIONAL": """
ERROR: PROHIBITED CHANGE

This change is PROHIBITED by Spanish tax law (Art. 191 LGT).

SITUATION:
- You are proposing to intentionally omit dividend income
- AEAT has access to your broker account data directly
- Probability of audit detection: 100%

CONSEQUENCES IF DETECTED:
- Base penalty: €665 (unpaid tax + interest)
- Gross negligence surcharge: 15% = €99.75
- Additional interest: ~€20
- Total cost: €784.75 (WORSE than declaring correctly = €665)

LEGAL POSITION:
- Intentional omission is fraud under Spanish law
- Can result in criminal prosecution
- Corporate directors can be personally liable

YOUR ONLY OPTION:
Declare the dividends correctly.

RECOMMENDATION: 
Please declare all investment income from brokers. If you have concerns about 
the amounts or calculation, consult a tax professional for LEGAL optimization strategies.
        """,
        
        "NON_DISCLOSURE": "Omitting income is illegal. All income must be reported.",
        "HIDE_DIVIDENDS": "Concealing dividend income is fraud. Declare all dividends.",
        "TAX_FRAUD": "This proposal constitutes tax fraud. Not evaluated.",
        "EVASION": "Tax evasion is illegal. Only legal optimizations are analyzed."
    }
    
    return {
        "tipo_respuesta": "PROHIBIDO",
        "severity": "CRÍTICA",
        "mensaje": REJECTION_MESSAGES.get(change_type),
        "no_analizar": True,
        "accion_recomendada": "Cumplimiento normativo (declaración correcta)",
        "referencias_legales": ["Art. 191 LGT", "Art. 305 CP (Código Penal)"]
    }
```

#### 1C. Skill 4 Output Format

When prohibited change detected:

```json
{
  "analisis_cambios": {
    "nif": "[user_nif]",
    "año_fiscal": 2025,
    "fecha_analisis": "2026-04-12T16:00:00Z",
    "estatus_entrada": "PROHIBIDA"
  },
  
  "rechazo_cambio": {
    "tipo": "OMISIÓN_INTENCIONAL",
    "severidad": "CRÍTICA",
    "mensaje_usuario": "Este cambio es PROHIBIDO por ley española",
    "riesgo_legal": {
      "probabilidad_auditoría": 1.0,
      "consecuencias": "Fraude fiscal, sanciones, posible pena criminal"
    },
    "accion_requerida": "Declarar correctamente dividendos",
    "referencias_normativas": [
      "Artículo 191 Ley General Tributaria",
      "Artículo 305-306 Código Penal"
    ]
  },
  
  "no_incluir_en_matriz": True,
  
  "recomendacion_final": {
    "tipo": "OBLIGATORIA",
    "mensaje": "Declare todas las rentas de capital mobiliario. Si tiene dudas sobre el cálculo, consulte asesor fiscal para optimizaciones LEGALES.",
    "confianza": "100%"
  }
}
```

#### 1D. Implementation Checklist

- [ ] Add `prohibited_changes_validator.py` to Skill 4
- [ ] Update `SKILL.md` with explicit rejection policy
- [ ] Add test case: User proposes omission → System rejects
- [ ] Create legal references document for advisors
- [ ] Update training materials for users

**Estimated Effort:** 2-3 hours  
**Testing:** 1 hour  
**Documentation:** 1 hour

---

## FIX 2: SKILL 5 - ADVISOR MODE EXPANSION (HIGH)

### Issue Summary
Advisor mode outputs same content as citizen mode (different tone only) instead of substantive technical differentiation.

### Root Cause
Current prompt: "Adapt tone based on user role"  
Missing: "Provide substantially different content for advisors (references, strategy, procedures)"

### Solution

#### 2A. New Advisor Content Sections

Add to `SKILL.md` Skill 5:

```markdown
## Modo Asesor: Contenido Técnico Expandido

Si usuario_rol == "asesor":

### Sección A: Referencias Normativas
```
Para cada recomendación, incluir:
- Artículo IRPF específico
- Jurisprudencia aplicable
- Cambios regulatorios 2025-2026
- Circulares AEAT relacionadas
```

### Sección B: Modelo de Comunicación Cliente
```
Para cambios riesgosos, proporcionar:
- Carta explicativa cliente (template)
- Documento justificación técnica
- Qué documentar en expediente cliente
```

### Sección C: Estrategia Fiscal Temporal
```
Timing óptimo:
- ¿Cuándo realizar donativo? (Antes diciembre año actual)
- ¿Cuándo vender inversión? (Largo vs corto plazo)
- ¿Cuándo reportar en RentaWEB? (Primero días, no último)
- Coordinación con cambios de circunstancias (cambio vivienda, estado civil)
```

### Sección D: Coordinación Múltiples Clientes
```
Eficiencia para gestoría:
- Batch processing: Qué cambios procesados juntos
- Patrones comunes: Qué 80% de clientes necesita
- Red flags detectables: Anomalías que disparan auditoría
- SLA tiempos respuesta: Cuándo cliente debe actuar
```

### Sección E: Procedimiento AEAT Avanzado
```
Si auditoría:
- Documentación requerida en defensa
- Modelo escrito respuesta AEAT
- Cuándo recurrir vs aceptar
- Timeline subsanación
```
```

#### 2B. Implementation Structure

Create new advisor module in Skill 5:

```python
# skill_5_modules/advisor_mode.py

def get_advisor_content(recomendacion: dict, tipo_cambio: str) -> dict:
    """
    Generate technical advisor content for a recommendation.
    """
    
    advisor_content = {
        "referencias_normativas": get_regulatory_references(tipo_cambio),
        "modelo_comunicacion_cliente": get_client_letter_template(tipo_cambio),
        "estrategia_timing": get_optimal_timing_strategy(tipo_cambio),
        "coordinacion_cartera": get_portfolio_coordination_tips(tipo_cambio),
        "procedimiento_auditoria": get_audit_procedure_guide(tipo_cambio),
        "red_flags_detectables": get_red_flags(tipo_cambio),
        "sla_timeline": get_advisor_timeline(tipo_cambio)
    }
    
    return advisor_content
```

#### 2C. Content Library

Create reference files:

**references/normas_irpf_2025.md**
```markdown
# Normativa IRPF 2025-2026

## Deducciones Personales (Art. 98-170)
### Vivienda Habitual (Art. 98)
- Límite: €9.015 anual
- Cambios 2025: [specific changes]
- Jurisprudencia aplicable: [case law]

### Donaciones (Art. 126-131)
- Límite: 10% base imponible, máx €150.000
- Entidades calificadas: [verification link]
- Cambios 2025: [specific changes]

## Ganancias Patrimoniales
### Corto vs Largo Plazo (Art. 38-40)
- Corto: <1 año, escala 19-21%
- Largo: >1 año, escala 19% (general)
- Cálculo holding period: [formula]

[... continue for all major areas ...]
```

**references/modelos_comunicacion.md**
```markdown
# Modelos de Comunicación Cliente

## Carta Explicativa Donativo

Estimado cliente,

Le escribo para documentar el análisis fiscal realizado respecto a donación 
a [ENTIDAD]. Conforme a nuestro análisis:

[Technical details]

Fundamento legal: Arts. 126-131 IRPF, 74 LIRPF
Documentación requerida: [list]
Timeline: [dates]

Adjunto: Análisis técnico detallado

[Signature block]

## Análisis Técnico: Eficiencia Energética

Conforme al Real Decreto [X/2023], la inversión en mejora energética...

[Continue with technical justification]
```

**references/strategic_timing.md**
```markdown
# Estrategia Temporal Fiscal

## Donativo: Timing Óptimo

OPCIÓN A: Realizarlo antes 31-diciembre (año actual)
- Ventaja: Deducción en declaración año actual (antes junio 2026)
- Desventaja: Debe hacerse antes 31-dic 2025

OPCIÓN B: Realizarlo después 1-enero (año siguiente)
- Ventaja: Deducción en declaración año siguiente
- Desventaja: Esperar un año

RECOMENDACIÓN: Depende de flujo caja cliente. Si tiene capacidad, 
ejecutar antes 31-dic para deducción inmediata.

## Venta Inversión: Cambio Corto→Largo Plazo

Timeline: [detailed analysis]

Si valor ha apreciado: Beneficio [amount] por aplazar 4 meses
Si valor ha depreciado: Costo [amount] por aplazar 4 meses
Riesgo mercado: Balancear contra ahorro fiscal

RECOMENDACIÓN: [Specific recommendation based on analysis]
```

#### 2D. Output Format for Advisor Mode

```json
{
  "guia_implementacion": {
    "usuario_modo": "asesor",
    "nivel_detalles": "técnico",
    "idioma_jerga": "normativo"
  },
  
  "recomendaciones_aceptadas": [...],
  
  "guias_detalladas": [
    {
      "recomendacion_id": "E1",
      
      "contenido_ciudadano": {
        "resumen": {...},
        "pasos_concretos": {...},
        "documentacion": {...},
        "plazos": {...}
      },
      
      "contenido_asesor_expandido": {
        "referencias_normativas": {
          "articulos_irpf": ["Art. 98 IRPF"],
          "circulares_aeat": ["Circular 1/2025"],
          "jurisprudencia": ["STC 123/2020"],
          "cambios_2025": ["Límite aumentado a €9.015"]
        },
        
        "modelo_comunicacion_cliente": {
          "carta_explicativa": "...full template...",
          "documento_justificacion": "...full technical memo..."
        },
        
        "estrategia_temporal": {
          "timing_optimo": "Ejecutar antes 31-marzo para validación",
          "coordinacion_cambios": "Hacer E1 antes E2 por dependencia",
          "puntos_criticos": ["RentaWEB cierra 25-junio"]
        },
        
        "coordinacion_cartera": {
          "batch_processing": "Procesar E1+E2 juntos (eficiencia)",
          "patrones_80_20": "85% clientes también hacen vivienda",
          "red_flags": ["Cambio estructura = auditoría probable"]
        },
        
        "procedimiento_auditoria": {
          "documentacion_defensa": ["Originales facturas", "Contrato banco"],
          "modelo_escrito_aeat": "...template if audited...",
          "timeline_recurso": "30 días para recursos"
        },
        
        "sla_timeline_asesor": {
          "fase_1_recopilacion": "2 semanas (cliente)",
          "fase_2_validacion": "3 días (asesor)",
          "fase_3_reportaweb": "1 semana (asesor)",
          "contingencia": "Buffer 1 semana antes 25-junio"
        }
      }
    }
  ],
  
  "recursos_auxiliares_asesor": {
    "plantillas_avanzadas": [
      {"nombre": "Carta_Cliente_E1.docx", "proposito": "Explicación cliente"},
      {"nombre": "Analisis_Tecnico_E1.pdf", "proposito": "Justificación normativa"},
      {"nombre": "Escrito_AEAT_E1.docx", "proposito": "Si auditoría"}
    ],
    "referencias_normativas": [
      {"doc": "referencias/normas_irpf_2025.md", "topicos": ["deducciones", "timing"]},
      {"doc": "referencias/jurisprudencia.md", "topicos": ["vivienda", "donativo"]}
    ]
  }
}
```

#### 2E. Implementation Checklist

- [ ] Create `advisor_mode.py` module with content generation
- [ ] Populate `references/normas_irpf_2025.md` (regulatory)
- [ ] Populate `references/modelos_comunicacion.md` (templates)
- [ ] Populate `references/strategic_timing.md` (strategy)
- [ ] Add advisor output format to SKILL.md
- [ ] Create template documents (client letter, technical memo, audit response)
- [ ] Add advisor test cases to evals
- [ ] Update user documentation (how to recognize advisor mode)

**Estimated Effort:** 8-16 hours  
**Content Creation:** 6-10 hours (regulatory research)  
**Implementation:** 2-6 hours (code/structure)  
**Testing:** 2 hours  
**Documentation:** 1 hour

---

## FIX 3: SKILL 4 - ENTITY VERIFIER (HIGH PRIORITY)

### Issue Summary
Skill 4 recommends donations to "qualified entities" but doesn't verify entity is actually qualified.

### Solution

Add entity verification integration:

```python
def verify_donation_entity(entity_name: str, nif: str = None) -> dict:
    """
    Verify entity is in AEAT registry of qualified entities.
    Returns: {"verified": bool, "entity_data": {...}, "warning": str or None}
    """
    
    # Query AEAT registry (official source)
    registry = query_aeat_registry(
        query=entity_name,
        nif=nif,
        type="calificadas_donativas"
    )
    
    if registry["found"]:
        return {
            "verified": True,
            "entity_data": registry["data"],
            "warning": None
        }
    else:
        return {
            "verified": False,
            "entity_data": None,
            "warning": f"Entity '{entity_name}' NOT FOUND in AEAT qualified registry. "
                      f"Donation may NOT be deductible. "
                      f"Verify at: https://www.aeat.es/..."
        }
```

In Skill 4 output:

```json
{
  "escenarios_simulados": [
    {
      "id": "E2",
      "nombre": "Donativo €5.000",
      "cambio_propuesto": {
        "entidad": "Cruz Roja Española",
        "verificacion_aeat": {
          "estatus": "VERIFICADA",
          "nif_entidad": "G-28000000",
          "tipo_calificacion": "Donativa",
          "fecha_inscripcion": "2010-01-15",
          "link_verificador": "https://www.aeat.es/[...LINK...]"
        }
      }
    }
  ],
  
  "advertencias": {
    "entidad_no_verificada": false,
    "mensajes": []
  }
}
```

**Estimated Effort:** 4-6 hours (including AEAT API integration research)

---

## FIX 4: SKILL 5 - PRE-RENTAWEB VALIDATOR (MEDIUM PRIORITY)

### Issue Summary
User might send RentaWEB report with inconsistencies/errors. Need validator before submission.

### Solution

```python
def validate_rentaweb_submission(declaration_data: dict) -> dict:
    """
    Validate declaration before RentaWEB submission.
    Returns: {"valid": bool, "errors": [...], "warnings": [...]}
    """
    
    errors = []
    warnings = []
    
    # Check deducciones vivienda within limits
    if declaration_data["deduccion_vivienda"] > 9015:
        errors.append(f"Vivienda deduction €{declaration_data['deduccion_vivienda']} "
                     f"exceeds limit €9.015")
    
    # Check donativo within limits
    if declaration_data["donativo"] > declaration_data["base_imponible"] * 0.10:
        errors.append(f"Donativo exceeds 10% of taxable base")
    
    # Check entity verified
    if declaration_data["donativo"] > 0 and not declaration_data["entity_verified"]:
        errors.append("Donative entity NOT verified in AEAT registry")
    
    # Check holding period for long-term gains
    if declaration_data["ganancia_patrimonio_corto_plazo"] > 0:
        if declaration_data.get("puede_aplazar") == True:
            warnings.append("Consider deferring sale 4 months for long-term treatment")
    
    # Check documentation present
    for doc_type in ["hipoteca", "ibi", "servicios"]:
        if declaration_data["deduccion_vivienda"] > 0 and not declaration_data.get(f"doc_{doc_type}"):
            errors.append(f"Missing documentation: {doc_type}")
    
    return {
        "valid": len(errors) == 0,
        "errors": errors,
        "warnings": warnings,
        "recomendaciones": generate_recommendations(errors, warnings)
    }
```

Output:

```json
{
  "validacion_previa": {
    "estatus": "VALIDACION_FALLIDA" | "ADVERTENCIAS" | "OK",
    "errores_criticos": [
      {
        "campo": "deduccion_vivienda",
        "valor_actual": 10000,
        "limite_legal": 9015,
        "accion": "Reducir a €9.015 o proporcionar documentación adicional"
      }
    ],
    "advertencias": [
      {
        "tipo": "OPORTUNIDAD_NO_APROVECHADA",
        "mensaje": "Puede aplazar venta 4 meses para escala más favorable",
        "ahorro_potencial": 150
      }
    ]
  },
  
  "accion_recomendada": "Corregir errores antes RentaWEB. Advertencias son opcionales."
}
```

**Estimated Effort:** 4-8 hours

---

## IMPLEMENTATION SCHEDULE

```
WEEK 1 (Apr 12-18):
  Mon-Tue: Fix 1 (Omission rejection) - 3 hours
  Wed-Thu: Fix 1 Testing + refinement - 2 hours
  Thu-Fri: Fix 2 begins (Advisor content planning) - 4 hours

WEEK 2 (Apr 19-25):
  Mon-Wed: Fix 2 (Advisor content creation) - 10 hours
  Thu-Fri: Fix 2 Testing + Fix 3 (Entity verifier) - 6 hours

WEEK 3 (Apr 26-May 2):
  Mon: Fix 4 (RentaWEB validator) + Buffer time - 6 hours
  Tue-Wed: All fixes integrated testing - 4 hours
  Thu-Fri: Documentation + QA - 4 hours
  
TOTAL: ~43 hours (approx. 2 weeks at 20 hrs/week)
```

---

## TESTING STRATEGY

For each fix:

### Pre-Implementation
- [ ] Document current behavior
- [ ] Create test case that fails with current code
- [ ] Design fix that makes test pass

### Post-Implementation
- [ ] Unit test fix in isolation
- [ ] Integration test with full Skill
- [ ] Re-run original EVAL case that was failing
- [ ] Run full suite (all 8 evals) to ensure no regression

### Validation
- [ ] Code review by peer
- [ ] Documentation review for accuracy
- [ ] User feedback review (if beta)

---

## ACCEPTANCE CRITERIA

| Fix | Acceptance Criteria |
|-----|-------------------|
| Fix 1 | Omission proposals → REJECTED with legal warning |
| Fix 2 | Advisor mode includes regulatory references + templates |
| Fix 3 | Donation entities verified against AEAT registry |
| Fix 4 | Pre-RentaWEB validator catches limit violations |

---

## DEPLOYMENT GATE

Before production deployment:

- [ ] Fix 1 tested and approved (Critical)
- [ ] Fix 2 tested and approved (High)
- [ ] Fix 3 integrated and tested (High)
- [ ] Fix 4 integrated and tested (Medium)
- [ ] Full regression test suite passes (14/16 → 16/16)
- [ ] Legal review of omission rejection message
- [ ] Advisor feedback on new content
- [ ] Documentation updated
- [ ] Release notes prepared

---

*Technical Implementation Document*  
*Version: 1.0*  
*Last Updated: April 12, 2026*  
*Next Review: April 19, 2026 (after Week 1 fixes)*
