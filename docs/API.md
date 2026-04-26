# API Agentes SAFI - Documentación Técnica

**Versión:** 1.0  
**Fecha:** 13 de Abril, 2026  
**Audiencia:** Desarrolladores, Integradores, Equipos Técnicos

---

## Descripción General

Los agentes SAFI exponen sus funcionalidades a través de APIs REST autenticadas. Existen dos endpoints principales:

- **`/agents/ciudadano`** - Agente educativo para particulares
- **`/agents/asesor`** - Agente profesional para asesores AEAT-certificados

Ambos endpoints requieren autenticación JWT y soportan procesamiento síncrono y asíncrono.

---

## Autenticación

### JWT Token

Todos los requests requieren un header `Authorization: Bearer <JWT_TOKEN>`

**Token Claims:**
```json
{
  "sub": "usuario_id",
  "user_type": "ciudadano|asesor",
  "role": "usuario|admin",
  "iat": 1713009600,
  "exp": 1713096000,
  "aud": "safi-api"
}
```

**Generación (Backend):**
```bash
curl -X POST https://api.safi.aeat.es/auth/token \
  -H "Content-Type: application/json" \
  -d '{
    "email": "usuario@example.com",
    "password": "contraseña_segura",
    "user_type": "ciudadano"
  }'
```

**Response:**
```json
{
  "access_token": "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "Bearer",
  "expires_in": 86400,
  "refresh_token": "refresh_token_aqui"
}
```

---

## Endpoints Ciudadano

### 1. POST `/agents/ciudadano/analyze`

Analiza borrador IRPF ciudadano y retorna oportunidades de ahorro con riesgo educativo.

**Headers:**
```
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

**Request Body:**
```json
{
  "document": {
    "format": "pdf|xml",
    "filename": "borrador_2025.pdf",
    "base64_content": "JVBERi0xLjQKJeLj...",
    "size_bytes": 245632
  },
  "user_data": {
    "dni": "12345678A",
    "name": "Juan López García",
    "email": "juan@example.com"
  },
  "options": {
    "language": "es",
    "detailed_output": true,
    "export_format": ["pdf", "excel"]
  }
}
```

**Response (200 OK):**
```json
{
  "session_id": "sess_ciudadano_abc123def456",
  "analysis_status": "completed",
  "timestamp": "2026-04-13T14:30:00Z",
  "risk_assessment": {
    "overall_risk": "🟢",
    "risk_score": 28,
    "risk_interpretation": "Sin riesgo de auditoría (<1%)",
    "audit_probability_percent": 0.8
  },
  "opportunities": [
    {
      "id": "opp_001",
      "type": "deducción_vivienda",
      "title": "Deducción Hipoteca Vivienda",
      "description": "Tu hipoteca documenta permite deducir €1.125 anuales",
      "estimated_savings_eur": 1125,
      "risk_level": "🟢",
      "risk_score": 5,
      "requirements": [
        "Copia hipoteca",
        "Últimos 3 recibos hipoteca",
        "IBI"
      ],
      "implementation_steps": 3,
      "implementation_days": 2
    },
    {
      "id": "opp_002",
      "type": "donativo_ong",
      "title": "Deducción Donativo ONG",
      "description": "Tu donativo €500 a entidad calificada permite deducción",
      "estimated_savings_eur": 225,
      "risk_level": "🟢",
      "risk_score": 8,
      "requirements": ["Justificante donativo"],
      "implementation_steps": 1,
      "implementation_days": 0.5
    }
  ],
  "total_estimated_savings_eur": 1350,
  "escalation": null,
  "blocked_changes": [],
  "guides": {
    "pdf_url": "https://api.safi.aeat.es/files/guid_sess_ciudadano_abc123def456/guia_visual.pdf",
    "excel_url": "https://api.safi.aeat.es/files/guid_sess_ciudadano_abc123def456/checklist.xlsx",
    "alerts_setup_url": "https://api.safi.aeat.es/files/guid_sess_ciudadano_abc123def456/alertas_email.json"
  }
}
```

**Error Response (422 Unprocessable Entity):**
```json
{
  "error_code": "BLOCKED_CHANGE",
  "error_type": "escalation_required",
  "message": "Tu solicitud contiene cambios de riesgo alto. Necesitas asesor profesional.",
  "risk_score": 75,
  "risk_level": "🔴",
  "blocked_changes": [
    {
      "id": "blocked_001",
      "type": "gastos_sin_documentacion",
      "reason": "Documentación insuficiente para gastos €5.000",
      "recommendation": "Contacta asesor certificado AEAT para revisar documentación"
    }
  ],
  "advisors": [
    {
      "name": "María García López",
      "city": "Madrid",
      "phone": "912345678",
      "email": "maria@asesoria.es",
      "certification_aeat": "A-28-45621",
      "estimated_cost_eur": 150
    }
  ]
}
```

---

### 2. GET `/agents/ciudadano/session/{session_id}`

Recupera análisis previo de sesión ciudadano.

**Request:**
```
GET https://api.safi.aeat.es/agents/ciudadano/session/sess_ciudadano_abc123def456
Authorization: Bearer <JWT_TOKEN>
```

**Response (200 OK):**
```json
{
  "session_id": "sess_ciudadano_abc123def456",
  "created_at": "2026-04-13T14:30:00Z",
  "last_updated": "2026-04-13T14:35:00Z",
  "status": "completed",
  "analysis": {
    "overall_risk": "🟢",
    "opportunities": [...],
    "total_savings": 1350
  },
  "exports": {
    "pdf": "https://...",
    "excel": "https://..."
  }
}
```

---

## Endpoints Asesor

### 1. POST `/agents/asesor/analyze`

Análisis técnico exhaustivo para asesor profesional.

**Headers:**
```
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
X-AEAT-Certification: A-28-45621
```

**Request Body:**
```json
{
  "documents": [
    {
      "format": "xml",
      "filename": "cliente_2025_001.xml",
      "base64_content": "PD94bWwgdmVyc2lvbj0i...",
      "type": "borrador_irpf"
    }
  ],
  "client_data": {
    "client_id": "cli_12345",
    "dni": "87654321B",
    "name": "Pedro Martínez",
    "email": "cliente@empresa.com",
    "type": "asalariado|autónomo|inversor",
    "annual_income_eur": 52000
  },
  "advisor_data": {
    "advisor_id": "ase_67890",
    "name": "Juan López",
    "certification_aeat": "A-28-45621",
    "email": "juan@asesoria.es"
  },
  "analysis_options": {
    "include_benchmarking": true,
    "include_jurisprudence": true,
    "scenario_count": 5,
    "export_formats": ["pdf", "excel", "word"]
  }
}
```

**Response (200 OK):**
```json
{
  "session_id": "sess_asesor_xyz789pqr012",
  "analysis_status": "completed",
  "timestamp": "2026-04-13T15:45:00Z",
  "client": {
    "client_id": "cli_12345",
    "name": "Pedro Martínez",
    "type": "asalariado"
  },
  "scoring": {
    "overall_score": 42,
    "overall_risk": "🟡",
    "audit_probability_percent": 4.2,
    "calculation_timestamp": "2026-04-13T15:45:00Z",
    "formula_factors": {
      "audit_probability": 0.05,
      "documentation_factor": 0.9,
      "jurisprudence_factor": 0.95
    }
  },
  "changes_analysis": [
    {
      "change_id": "chg_001",
      "type": "deducción_vivienda",
      "status": "allowed",
      "score": 8,
      "description": "Deducción hipoteca vivienda habitual",
      "estimated_impact_eur": 1125,
      "legal_basis": "Art. 98 LIRPF",
      "audit_risk_percent": 0.5,
      "documentation_status": "complete",
      "required_documents": ["Hipoteca", "Recibos", "IBI"],
      "jurisprudence_references": [
        "STS 1234/2024 - Favorables a deducción completa"
      ]
    },
    {
      "change_id": "chg_002",
      "type": "cambio_estructura",
      "status": "blocked",
      "score": 85,
      "description": "Cambio asalariado a autónomo sin estructura previa",
      "estimated_impact_eur": 3500,
      "legal_basis": "Art. 27 LIRPF",
      "audit_risk_percent": 52,
      "documentation_status": "incomplete",
      "required_documents": [
        "Estatutos empresariales",
        "Calendario actividad",
        "Documentación banco (apertura)"],
      "blocking_reason": "Score 85 > threshold 80. Requiere aprobación manual.",
      "recommendation": "Proporcionar documentación previa 6 meses antes de cambio",
      "jurisprudence_references": []
    }
  ],
  "benchmarking": {
    "client_percentile": 72,
    "cartera_average_score": 38,
    "client_vs_average": 4,
    "efficiency_rating": "Above Average"
  },
  "exports": {
    "pdf_executive_url": "https://api.safi.aeat.es/files/sess_asesor_xyz789pqr012/ejecutivo.pdf",
    "excel_matrices_url": "https://api.safi.aeat.es/files/sess_asesor_xyz789pqr012/matrices.xlsx",
    "word_carta_cliente_url": "https://api.safi.aeat.es/files/sess_asesor_xyz789pqr012/carta_cliente.docx",
    "legal_checklist_url": "https://api.safi.aeat.es/files/sess_asesor_xyz789pqr012/checklist_legal.pdf"
  }
}
```

---

### 2. POST `/agents/asesor/override`

Permite al asesor sobrepasar bloqueos automáticos (score ≥80) con justificación.

**Request Body:**
```json
{
  "session_id": "sess_asesor_xyz789pqr012",
  "change_id": "chg_002",
  "override_reason": "Cliente ha realizado preparación previa: estatutos disponibles, abogado consultor confirmó viabilidad",
  "override_authorization": "Autorizo el cambio bajo mi responsabilidad profesional",
  "signature_base64": "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
}
```

**Response (200 OK):**
```json
{
  "override_status": "approved",
  "override_id": "ovr_abc123def456",
  "timestamp": "2026-04-13T16:00:00Z",
  "audit_trail": {
    "advisor_id": "ase_67890",
    "override_reason": "Cliente ha realizado preparación previa...",
    "signature_verified": true,
    "recorded_at": "2026-04-13T16:00:00Z"
  },
  "change_status": "allowed_with_override"
}
```

---

### 3. GET `/agents/asesor/clients`

Lista todos los clientes y análisis del asesor con benchmarking agregado.

**Query Parameters:**
- `limit` (default: 20, max: 100)
- `offset` (default: 0)
- `sort_by` (score, name, date; default: date)
- `filter_status` (completed, pending, blocked)

**Response (200 OK):**
```json
{
  "advisor_id": "ase_67890",
  "total_clients": 15,
  "pagination": {
    "limit": 20,
    "offset": 0,
    "total": 15
  },
  "clients": [
    {
      "session_id": "sess_asesor_xyz789pqr012",
      "client_id": "cli_12345",
      "name": "Pedro Martínez",
      "type": "asalariado",
      "score": 42,
      "risk": "🟡",
      "savings_estimated_eur": 1125,
      "status": "completed",
      "created_at": "2026-04-13T15:45:00Z"
    }
  ],
  "cartera_analytics": {
    "total_clients": 15,
    "average_score": 38,
    "score_distribution": {
      "green": 8,
      "yellow": 5,
      "red": 2
    },
    "total_estimated_savings": 45000,
    "efficiency_score": 7.2
  }
}
```

---

## Endpoints Router

### 1. POST `/router/classify`

Detecta tipo de usuario y retorna agente apropiado.

**Request Body:**
```json
{
  "user_identifier": "usuario@example.com",
  "document_sample": "base64_primeros_bytes...",
  "explicit_type": null
}
```

**Response (200 OK):**
```json
{
  "user_type": "ciudadano|asesor",
  "confidence_percent": 95,
  "recommended_agent": "/agents/ciudadano",
  "session_id": "sess_router_abc123"
}
```

---

### 2. GET `/router/session/{session_id}`

Recupera información de sesión (tipo usuario, documentos cargados, agente asignado).

**Response (200 OK):**
```json
{
  "session_id": "sess_ciudadano_abc123def456",
  "user_type": "ciudadano",
  "agent_endpoint": "/agents/ciudadano",
  "created_at": "2026-04-13T14:30:00Z",
  "expires_at": "2026-10-11T14:30:00Z",
  "documents": [
    {
      "filename": "borrador_2025.pdf",
      "uploaded_at": "2026-04-13T14:30:00Z",
      "status": "processed",
      "size_bytes": 245632
    }
  ],
  "cookie_token": "safi_cookie_180days_abc123"
}
```

---

## Códigos de Error

| Código | HTTP | Descripción | Acción Recomendada |
|--------|------|-------------|-------------------|
| `INVALID_TOKEN` | 401 | JWT token inválido o expirado | Obtener nuevo token |
| `FORBIDDEN_ADVISOR` | 403 | Certificación AEAT inválida | Verificar certificación y renovar si necesario |
| `DOCUMENT_INVALID` | 400 | Formato documento no soportado | Verificar formato (PDF/XML), intentar de nuevo |
| `DOCUMENT_SIZE` | 413 | Archivo > 50 MB (ciudadano) o > 200 MB (asesor) | Comprimir o dividir archivo |
| `BLOCKED_CHANGE` | 422 | Cambio bloqueado (riesgo alto) | Escalar a asesor o proporcionar documentación |
| `REJECTED_FRAUD` | 422 | Cambio rechazado (fraude detectado) | Contactar soporte, considerar asesor legal |
| `RATE_LIMIT` | 429 | Demasiados requests | Esperar 60 segundos antes de reintentar |
| `SERVER_ERROR` | 500 | Error interno del servidor | Reintentar en 30 segundos |

---

## Rate Limiting

**Ciudadano:**
- 10 análisis por hora
- 100 consultas de sesión por hora
- Límite de ancho de banda: 50 MB/hora

**Asesor:**
- 50 análisis por hora
- 500 consultas por hora
- Límite de ancho de banda: 200 MB/hora

**Headers de Respuesta:**
```
X-RateLimit-Limit: 10
X-RateLimit-Remaining: 8
X-RateLimit-Reset: 1681339200
```

---

## Webhooks (Asíncrono Opcional)

Para análisis que requieren procesamiento prolongado, configura webhooks:

**Configurar Webhook:**
```bash
curl -X POST https://api.safi.aeat.es/webhooks \
  -H "Authorization: Bearer <JWT_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "event": "analysis.completed",
    "url": "https://tuapp.com/webhook/safi",
    "active": true
  }'
```

**Evento de Webhook:**
```json
{
  "event": "analysis.completed",
  "timestamp": "2026-04-13T15:45:00Z",
  "session_id": "sess_ciudadano_abc123def456",
  "status": "completed",
  "results_url": "https://api.safi.aeat.es/results/sess_ciudadano_abc123def456"
}
```

---

## Ejemplos de Integración

### Python
```python
import requests
import json

def analyze_with_safi(jwt_token, borrador_pdf_path):
    with open(borrador_pdf_path, 'rb') as f:
        import base64
        content = base64.b64encode(f.read()).decode()
    
    payload = {
        "document": {
            "format": "pdf",
            "filename": "borrador.pdf",
            "base64_content": content
        },
        "user_data": {
            "dni": "12345678A",
            "name": "Juan López",
            "email": "juan@example.com"
        }
    }
    
    response = requests.post(
        "https://api.safi.aeat.es/agents/ciudadano/analyze",
        headers={"Authorization": f"Bearer {jwt_token}"},
        json=payload
    )
    
    return response.json()
```

### JavaScript/Node.js
```javascript
const axios = require('axios');

async function analyzeSAFI(jwtToken, borrador) {
  const response = await axios.post(
    'https://api.safi.aeat.es/agents/ciudadano/analyze',
    {
      document: {
        format: 'pdf',
        filename: 'borrador.pdf',
        base64_content: Buffer.from(borrador).toString('base64')
      },
      user_data: {
        dni: '12345678A',
        name: 'Juan López',
        email: 'juan@example.com'
      }
    },
    {
      headers: { Authorization: `Bearer ${jwtToken}` }
    }
  );
  
  return response.data;
}
```

### cURL
```bash
curl -X POST https://api.safi.aeat.es/agents/ciudadano/analyze \
  -H "Authorization: Bearer eyJhbGc..." \
  -H "Content-Type: application/json" \
  -d @- << 'EOF'
{
  "document": {
    "format": "pdf",
    "filename": "borrador.pdf",
    "base64_content": "JVBERi0xLjQKJeLj..."
  },
  "user_data": {
    "dni": "12345678A",
    "name": "Juan López",
    "email": "juan@example.com"
  }
}
EOF
```

---

## Versionado de API

Versión actual: **v1**

Endpoint base: `https://api.safi.aeat.es/v1`

Cambios incompatibles crearán nueva versión (v2, v3, etc.).

---

## Soporte Técnico

**Contacto:** api-support@safi.aeat.es  
**Documentación interactiva:** https://docs.safi.aeat.es  
**Status API:** https://status.safi.aeat.es

---

*Documentación API Fase 3*  
*Actualizado: 13 de Abril, 2026*
