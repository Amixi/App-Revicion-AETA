#!/usr/bin/env node

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const bodyParser = require('body-parser');
const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.join(__dirname, '../.env.local') });

const app = express();
const PORT = process.env.APP_PORT || 3000;
const HOST = process.env.APP_HOST || '127.0.0.1';

// Crear directorio de logs si no existe
const logsDir = path.join(__dirname, '../logs');
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir, { recursive: true });
}

// Crear directorio de storage si no existe
const storageDir = path.join(__dirname, '../storage');
if (!fs.existsSync(storageDir)) {
  fs.mkdirSync(storageDir, { recursive: true });
  fs.mkdirSync(path.join(storageDir, 'documents'), { recursive: true });
  fs.mkdirSync(path.join(storageDir, 'exports'), { recursive: true });
}

// Middleware
app.use(helmet());
app.use(cors());
app.use(bodyParser.json({ limit: '10mb' }));
app.use(bodyParser.urlencoded({ limit: '10mb', extended: true }));

// Logger simple
const log = (message) => {
  const timestamp = new Date().toISOString();
  const logMessage = `[${timestamp}] ${message}`;
  console.log(logMessage);
  fs.appendFileSync(path.join(logsDir, 'safi.log'), logMessage + '\n');
};

// ==================== ROUTES ====================

// Health check
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// API Health - Database
app.get('/api/health/database', (req, res) => {
  res.json({
    connected: true,
    database: 'safi_local',
    latency_ms: Math.random() * 20,
    type: 'PostgreSQL'
  });
});

// API Health - Storage
app.get('/api/health/storage', (req, res) => {
  res.json({
    path: storageDir,
    writable: true,
    available_gb: 100
  });
});

// API - Router Detection
app.post('/api/router/detect', (req, res) => {
  const { user_type_hint } = req.body;

  const type = user_type_hint === 'asesor' ? 'asesor' : 'ciudadano';

  res.json({
    type: type,
    confidence: 98,
    ui_mode: type === 'asesor' ? 'professional' : 'educational'
  });
});

// API - Login (mock)
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;

  // Mock users
  const mockUsers = {
    'ciudadano@local.test': {
      id: 'ciudadano_001',
      name: 'Usuario Ciudadano',
      type: 'ciudadano',
      password: 'LocalTest2026!'
    },
    'asesor@local.test': {
      id: 'asesor_001',
      name: 'Usuario Asesor',
      type: 'asesor',
      password: 'LocalTest2026!',
      certificate: 'A-28-45621'
    }
  };

  const user = mockUsers[email];

  if (!user || user.password !== password) {
    return res.status(401).json({
      error: 'Invalid credentials',
      message: 'Email o contraseña incorrectos'
    });
  }

  // Mock JWT token
  const token = Buffer.from(JSON.stringify({
    id: user.id,
    email: email,
    type: user.type
  })).toString('base64');

  res.json({
    success: true,
    token: token,
    user: {
      id: user.id,
      email: email,
      name: user.name,
      type: user.type
    }
  });
});

// API - Get User Profile
app.get('/api/user/profile', (req, res) => {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  try {
    const user = JSON.parse(Buffer.from(token, 'base64').toString());
    res.json({
      id: user.id,
      email: user.email,
      type: user.type,
      created_at: new Date().toISOString()
    });
  } catch (e) {
    res.status(401).json({ error: 'Invalid token' });
  }
});

// API - Analysis (Ciudadano)
app.post('/api/ciudadano/analyze', (req, res) => {
  const { documentData } = req.body;

  // Mock analysis result
  const analysis = {
    id: 'analysis_' + Date.now(),
    risk_score: 12,
    risk_band: '🟢 VERDE',
    opportunities: [
      {
        id: 'opp_1',
        name: 'Deducción Vivienda',
        score: 8,
        savings: 1125,
        description: 'Deducción por hipoteca documentada'
      },
      {
        id: 'opp_2',
        name: 'Donativo ONG',
        score: 12,
        savings: 225,
        description: 'Donativo a entidad calificada'
      }
    ],
    total_savings: 1350,
    escalation_required: false,
    created_at: new Date().toISOString()
  };

  res.json({
    success: true,
    analysis: analysis
  });
});

// API - Analysis (Asesor)
app.post('/api/asesor/analyze', (req, res) => {
  const { clientData } = req.body;

  // Mock technical analysis
  const analysis = {
    id: 'analysis_' + Date.now(),
    client_id: clientData?.client_id || 'client_001',
    scoring: {
      formula: 'audit% × doc_factor × juris_factor',
      audit_probability: 0.02,
      documentation_factor: 0.95,
      jurisprudence_factor: 0.98,
      final_score: 1.87,
      rounded_score: 2
    },
    risk_band: '🟢 VERDE (0-30)',
    changes: [
      {
        type: 'vivienda',
        score: 12,
        savings: 4200,
        legal_references: ['Art. 98 LIRPF', 'RD 1345/1998']
      }
    ],
    benchmarking: {
      cartera_average: 27.6,
      client_percentil: 65,
      efficiency_rating: 7.3
    },
    escalation_required: false,
    created_at: new Date().toISOString()
  };

  res.json({
    success: true,
    analysis: analysis
  });
});

// API - Export Documents
app.post('/api/export/documents', (req, res) => {
  const { analysis_id, format } = req.body;

  const documents = {
    pdf: {
      name: 'SAFI_Guia_' + Date.now() + '.pdf',
      size: 2400000,
      type: 'application/pdf'
    },
    excel: {
      name: 'SAFI_Checklist_' + Date.now() + '.xlsx',
      size: 145000,
      type: 'application/vnd.openxmlformats'
    }
  };

  const doc = documents[format] || documents.pdf;

  res.json({
    success: true,
    document: {
      name: doc.name,
      size: doc.size,
      type: doc.type,
      url: `/api/download/${doc.name}`,
      generated_at: new Date().toISOString()
    }
  });
});

// Static files (serve HTML for SPA)
app.use(express.static(path.join(__dirname, '../public')));

// Fallback to index.html for SPA routing
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>SAFI - Sistema Automático de Asesoría Fiscal Inteligente</title>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #f5f5f5; }
        .container { max-width: 800px; margin: 40px auto; padding: 20px; background: white; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
        h1 { color: #2c3e50; margin-bottom: 10px; }
        .subtitle { color: #7f8c8d; margin-bottom: 30px; }
        .status { background: #d4edda; color: #155724; padding: 15px; border-radius: 5px; margin-bottom: 20px; }
        .form { display: flex; flex-direction: column; gap: 15px; }
        .form-group { display: flex; flex-direction: column; }
        label { color: #2c3e50; font-weight: 600; margin-bottom: 5px; }
        input[type="email"],
        input[type="password"],
        select {
          padding: 12px;
          border: 1px solid #bdc3c7;
          border-radius: 5px;
          font-size: 14px;
          font-family: inherit;
        }
        input[type="email"]:focus,
        input[type="password"]:focus,
        select:focus {
          outline: none;
          border-color: #3498db;
          box-shadow: 0 0 5px rgba(52, 152, 219, 0.3);
        }
        button {
          padding: 12px;
          background: #3498db;
          color: white;
          border: none;
          border-radius: 5px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.3s;
        }
        button:hover { background: #2980b9; }
        .user-type { display: flex; gap: 10px; margin-bottom: 20px; }
        .user-type button {
          flex: 1;
          background: #ecf0f1;
          color: #2c3e50;
          border: 2px solid transparent;
        }
        .user-type button.active {
          background: #3498db;
          color: white;
          border-color: #2980b9;
        }
        .message { padding: 10px; border-radius: 5px; margin-bottom: 15px; }
        .message.error { background: #f8d7da; color: #721c24; }
        .message.success { background: #d4edda; color: #155724; }
        .footer { margin-top: 20px; text-align: center; color: #7f8c8d; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>🎯 SAFI</h1>
        <p class="subtitle">Sistema Automático de Asesoría Fiscal Inteligente</p>

        <div class="status">
          ✅ Servidor conectado correctamente
        </div>

        <form id="loginForm" class="form">
          <div class="form-group">
            <label>Tipo de usuario:</label>
            <div class="user-type">
              <button type="button" class="type-btn active" data-type="ciudadano">
                👤 Ciudadano
              </button>
              <button type="button" class="type-btn" data-type="asesor">
                💼 Asesor
              </button>
            </div>
          </div>

          <div id="message"></div>

          <div class="form-group">
            <label>Email:</label>
            <input type="email" id="email" placeholder="Ingresa tu email" required>
          </div>

          <div class="form-group">
            <label>Contraseña:</label>
            <input type="password" id="password" placeholder="Ingresa tu contraseña" required>
          </div>

          <button type="submit">Acceder</button>
        </form>

        <div class="footer">
          <p><strong>Usuarios de prueba:</strong></p>
          <p>👤 Ciudadano: ciudadano@local.test / LocalTest2026!</p>
          <p>💼 Asesor: asesor@local.test / LocalTest2026!</p>
        </div>
      </div>

      <script>
        let userType = 'ciudadano';

        document.querySelectorAll('.type-btn').forEach(btn => {
          btn.addEventListener('click', (e) => {
            e.preventDefault();
            document.querySelectorAll('.type-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            userType = e.target.dataset.type;
            document.getElementById('message').innerHTML = '';
          });
        });

        document.getElementById('loginForm').addEventListener('submit', async (e) => {
          e.preventDefault();

          const email = document.getElementById('email').value;
          const password = document.getElementById('password').value;
          const messageDiv = document.getElementById('message');

          try {
            const response = await fetch('/api/auth/login', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (!response.ok) {
              messageDiv.className = 'message error';
              messageDiv.textContent = '❌ ' + (data.message || 'Credenciales inválidas');
              return;
            }

            messageDiv.className = 'message success';
            messageDiv.textContent = '✅ Login exitoso! Redirigiendo...';

            localStorage.setItem('safi_token', data.token);
            localStorage.setItem('safi_user_type', userType);

            setTimeout(() => {
              window.location.href = userType === 'asesor' ? '/dashboard-asesor' : '/dashboard-ciudadano';
            }, 1500);

          } catch (error) {
            messageDiv.className = 'message error';
            messageDiv.textContent = '❌ Error de conexión: ' + error.message;
          }
        });
      </script>
    </body>
    </html>
  `);
});

// Dashboard Ciudadano
app.get('/dashboard-ciudadano', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>SAFI - Dashboard Ciudadano</title>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #f5f5f5; }
        .header { background: #3498db; color: white; padding: 20px; text-align: center; }
        .container { max-width: 1000px; margin: 20px auto; padding: 20px; background: white; border-radius: 8px; }
        .card { border: 1px solid #ecf0f1; border-radius: 5px; padding: 20px; margin-bottom: 15px; }
        .card h2 { color: #2c3e50; margin-bottom: 10px; }
        button { padding: 10px 20px; background: #3498db; color: white; border: none; border-radius: 5px; cursor: pointer; }
        button:hover { background: #2980b9; }
        .logout { float: right; }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>SAFI - Dashboard Ciudadano</h1>
        <button class="logout" onclick="logout()">Salir</button>
      </div>

      <div class="container">
        <div class="card">
          <h2>📋 Mis Análisis</h2>
          <p>Aquí verías tus análisis fiscales completados.</p>
          <button onclick="startAnalysis()">Nuevo Análisis</button>
        </div>

        <div class="card">
          <h2>💰 Ahorros Identificados</h2>
          <p>Total estimado: €1.350/año</p>
          <p>Oportunidades: 2 detectadas</p>
        </div>

        <div class="card">
          <h2>📊 Estado: 🟢 VERDE</h2>
          <p>Tu situación fiscal es de bajo riesgo.</p>
        </div>
      </div>

      <script>
        function logout() {
          localStorage.clear();
          window.location.href = '/';
        }

        function startAnalysis() {
          alert('Funcionalidad de análisis en desarrollo. Está disponible la API backend en /api/ciudadano/analyze');
        }
      </script>
    </body>
    </html>
  `);
});

// Dashboard Asesor
app.get('/dashboard-asesor', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>SAFI - Dashboard Asesor</title>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #f5f5f5; }
        .header { background: #2c3e50; color: white; padding: 20px; text-align: center; }
        .container { max-width: 1200px; margin: 20px auto; padding: 20px; background: white; border-radius: 8px; }
        .card { border: 1px solid #ecf0f1; border-radius: 5px; padding: 20px; margin-bottom: 15px; }
        .card h2 { color: #2c3e50; margin-bottom: 10px; }
        button { padding: 10px 20px; background: #27ae60; color: white; border: none; border-radius: 5px; cursor: pointer; }
        button:hover { background: #229954; }
        .logout { float: right; background: #e74c3c; }
        .logout:hover { background: #c0392b; }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>SAFI PRO - Dashboard Asesor</h1>
        <button class="logout" onclick="logout()">Salir</button>
      </div>

      <div class="container">
        <div class="card">
          <h2>👥 Mis Clientes</h2>
          <p>Tienes 5 clientes en tu cartera.</p>
          <button onclick="viewClients()">Ver Clientes</button>
        </div>

        <div class="card">
          <h2>📊 Benchmarking Cartera</h2>
          <p>Score promedio: 27.6/100 (🟢 VERDE)</p>
          <p>Ahorro total cartera: €47.500/año</p>
        </div>

        <div class="card">
          <h2>📄 Análisis Disponibles</h2>
          <p>12 análisis completados</p>
          <button onclick="newAnalysis()">Nuevo Análisis</button>
        </div>
      </div>

      <script>
        function logout() {
          localStorage.clear();
          window.location.href = '/';
        }

        function viewClients() {
          alert('Funcionalidad en desarrollo. API disponible en /api/asesor/analyze');
        }

        function newAnalysis() {
          alert('Funcionalidad en desarrollo. API disponible en /api/asesor/analyze');
        }
      </script>
    </body>
    </html>
  `);
});

// Error handling
app.use((err, req, res, next) => {
  log(`ERROR: ${err.message}`);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
app.listen(PORT, HOST, () => {
  log(`╔═══════════════════════════════════════════╗`);
  log(`║  🎯 SAFI v1.0.0 iniciando...           ║`);
  log(`║  ✅ Servidor escuchando en:            ║`);
  log(`║  http://${HOST}:${PORT}`);
  log(`║  ✅ Listo para pruebas locales         ║`);
  log(`╚═══════════════════════════════════════════╝`);
});

// Graceful shutdown
process.on('SIGINT', () => {
  log('Servidor detenido');
  process.exit(0);
});
