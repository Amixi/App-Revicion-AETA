#!/usr/bin/env node

const http = require('http');
const url = require('url');
const path = require('path');
const fs = require('fs');
const querystring = require('querystring');

const PORT = 3000;
const HOST = '127.0.0.1';
const logsDir = path.join(__dirname, '../logs');
const storageDir = path.join(__dirname, '../storage');

// Crear directorios
if (!fs.existsSync(logsDir)) fs.mkdirSync(logsDir, { recursive: true });
if (!fs.existsSync(storageDir)) fs.mkdirSync(storageDir, { recursive: true });

// Logger
const log = (message) => {
  const timestamp = new Date().toISOString();
  const logMessage = `[${timestamp}] ${message}`;
  console.log(logMessage);
  fs.appendFileSync(path.join(logsDir, 'safi.log'), logMessage + '\n');
};

// Servidor HTTP
const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;

  // Headers
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  // OPTIONS para CORS
  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  // Health check
  if (pathname === '/health') {
    res.writeHead(200);
    res.end(JSON.stringify({
      status: 'ok',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      environment: 'development'
    }));
    return;
  }

  // Login
  if (pathname === '/api/auth/login' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const { email, password } = JSON.parse(body);

        const mockUsers = {
          'ciudadano@local.test': { id: 'ciudadano_001', name: 'Usuario Ciudadano', type: 'ciudadano', password: 'LocalTest2026!' },
          'asesor@local.test': { id: 'asesor_001', name: 'Usuario Asesor', type: 'asesor', password: 'LocalTest2026!' }
        };

        const user = mockUsers[email];

        if (!user || user.password !== password) {
          res.writeHead(401);
          res.end(JSON.stringify({ error: 'Invalid credentials' }));
          return;
        }

        const token = Buffer.from(JSON.stringify({ id: user.id, email, type: user.type })).toString('base64');

        res.writeHead(200);
        res.end(JSON.stringify({
          success: true,
          token: token,
          user: { id: user.id, email, name: user.name, type: user.type }
        }));
      } catch (e) {
        res.writeHead(400);
        res.end(JSON.stringify({ error: 'Invalid request' }));
      }
    });
    return;
  }

  // Análisis ciudadano
  if (pathname === '/api/ciudadano/analyze' && req.method === 'POST') {
    res.writeHead(200);
    res.end(JSON.stringify({
      success: true,
      analysis: {
        id: 'analysis_' + Date.now(),
        risk_score: 12,
        risk_band: '🟢 VERDE',
        opportunities: [
          { id: 'opp_1', name: 'Deducción Vivienda', score: 8, savings: 1125 },
          { id: 'opp_2', name: 'Donativo ONG', score: 12, savings: 225 }
        ],
        total_savings: 1350,
        escalation_required: false
      }
    }));
    return;
  }

  // Análisis asesor
  if (pathname === '/api/asesor/analyze' && req.method === 'POST') {
    res.writeHead(200);
    res.end(JSON.stringify({
      success: true,
      analysis: {
        id: 'analysis_' + Date.now(),
        scoring: { final_score: 2, formula: 'audit% × doc × juris' },
        risk_band: '🟢 VERDE (0-30)',
        changes: [{ type: 'vivienda', score: 12, savings: 4200 }],
        escalation_required: false
      }
    }));
    return;
  }

  // Login page (HTML)
  if (pathname === '/') {
    const loginPath = path.join(__dirname, 'ui/pages/login.html');
    if (fs.existsSync(loginPath)) {
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.writeHead(200);
      res.end(fs.readFileSync(loginPath, 'utf-8'));
      return;
    }
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.writeHead(200);
    res.end(`
      <!DOCTYPE html>
      <html lang="es">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>SAFI - Sistema Automático de Asesoría Fiscal Inteligente</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); min-height: 100vh; display: flex; align-items: center; justify-content: center; }
          .container { max-width: 400px; width: 90%; background: white; border-radius: 10px; box-shadow: 0 10px 40px rgba(0,0,0,0.2); padding: 40px; }
          h1 { color: #2c3e50; text-align: center; margin-bottom: 10px; font-size: 28px; }
          .subtitle { color: #7f8c8d; text-align: center; margin-bottom: 30px; }
          .status { background: #d4edda; color: #155724; padding: 12px; border-radius: 5px; margin-bottom: 25px; text-align: center; font-weight: 600; }
          .form { display: flex; flex-direction: column; gap: 15px; }
          .form-group { display: flex; flex-direction: column; }
          label { color: #2c3e50; font-weight: 600; margin-bottom: 8px; font-size: 14px; }
          input { padding: 12px; border: 2px solid #ecf0f1; border-radius: 5px; font-size: 14px; transition: border-color 0.3s; }
          input:focus { outline: none; border-color: #667eea; }
          button { padding: 12px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border: none; border-radius: 5px; font-size: 16px; font-weight: 600; cursor: pointer; transition: transform 0.2s; }
          button:hover { transform: translateY(-2px); }
          button:active { transform: translateY(0); }
          .message { padding: 10px; border-radius: 5px; margin-bottom: 15px; display: none; }
          .message.show { display: block; }
          .message.error { background: #f8d7da; color: #721c24; }
          .message.success { background: #d4edda; color: #155724; }
          .footer { margin-top: 25px; text-align: center; font-size: 12px; color: #95a5a6; border-top: 1px solid #ecf0f1; padding-top: 20px; }
          .footer strong { color: #2c3e50; display: block; margin-bottom: 8px; margin-top: 8px; }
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
              <label>Email:</label>
              <input type="email" id="email" placeholder="ejemplo@local.test" required>
            </div>

            <div class="form-group">
              <label>Contraseña:</label>
              <input type="password" id="password" placeholder="LocalTest2026!" required>
            </div>

            <div id="message" class="message"></div>

            <button type="submit">🚀 Acceder</button>
          </form>

          <div class="footer">
            <strong>👤 Ciudadano:</strong>
            ciudadano@local.test / LocalTest2026!
            <strong style="margin-top: 12px;">💼 Asesor:</strong>
            asesor@local.test / LocalTest2026!
          </div>
        </div>

        <script>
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
                messageDiv.className = 'message error show';
                messageDiv.textContent = '❌ Credenciales inválidas';
                return;
              }

              messageDiv.className = 'message success show';
              messageDiv.textContent = '✅ Login exitoso! Redirigiendo...';

              localStorage.setItem('safi_token', data.token);
              localStorage.setItem('safi_user', JSON.stringify(data.user));

              setTimeout(() => {
                window.location.href = data.user.type === 'asesor' ? '/dashboard-asesor' : '/dashboard-ciudadano';
              }, 1000);

            } catch (error) {
              messageDiv.className = 'message error show';
              messageDiv.textContent = '❌ Error: ' + error.message;
            }
          });
        </script>
      </body>
      </html>
    `);
    return;
  }

  // Dashboard Ciudadano
  if (pathname === '/dashboard-ciudadano') {
    const filePath = path.join(__dirname, 'ui/pages/dashboard-ciudadano.html');
    if (fs.existsSync(filePath)) {
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.writeHead(200);
      res.end(fs.readFileSync(filePath, 'utf-8'));
    } else {
      res.writeHead(404);
      res.end(JSON.stringify({ error: 'Dashboard not found' }));
    }
    return;
  }

  // Dashboard Ciudadano (legacy — never reached)
  if (pathname === '/dashboard-ciudadano-old') {
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.writeHead(200);
    res.end(`<html><body><div class="header">
          <h1>SAFI - Dashboard Ciudadano</h1>
          <button class="logout" onclick="logout()">Salir</button>
        </div>
        <div class="container">
          <div class="card">
            <h2>📋 Bienvenido a SAFI</h2>
            <p>Tu asistente fiscal inteligente.</p>
          </div>
          <div class="card">
            <h2>✅ Sistema Funcionando</h2>
            <p>El servidor está completamente operativo.</p>
            <p>API disponible en: http://127.0.0.1:3000/api/ciudadano/analyze</p>
          </div>
        </div>
        <script>
          function logout() {
            localStorage.clear();
            window.location.href = '/';
          }
        </script>
      </body>
      </html>
    `);
    return;
  }

  // Análisis Ciudadano
  if (pathname === '/analisis-ciudadano') {
    const filePath = path.join(__dirname, 'ui/pages/analisis-ciudadano.html');
    if (fs.existsSync(filePath)) {
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.writeHead(200);
      res.end(fs.readFileSync(filePath, 'utf-8'));
    } else {
      res.writeHead(404);
      res.end(JSON.stringify({ error: 'Page not found' }));
    }
    return;
  }

  // Análisis Asesor
  if (pathname === '/analisis-asesor') {
    const filePath = path.join(__dirname, 'ui/pages/analisis-asesor.html');
    if (fs.existsSync(filePath)) {
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.writeHead(200);
      res.end(fs.readFileSync(filePath, 'utf-8'));
    } else {
      res.writeHead(404);
      res.end(JSON.stringify({ error: 'Page not found' }));
    }
    return;
  }

  // Resultados Ciudadano
  if (pathname === '/resultados-ciudadano') {
    const filePath = path.join(__dirname, 'ui/pages/resultados-ciudadano.html');
    if (fs.existsSync(filePath)) {
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.writeHead(200);
      res.end(fs.readFileSync(filePath, 'utf-8'));
    } else {
      res.writeHead(404);
      res.end(JSON.stringify({ error: 'Page not found' }));
    }
    return;
  }

  // Resultados Asesor
  if (pathname === '/resultados-asesor') {
    const filePath = path.join(__dirname, 'ui/pages/resultados-asesor.html');
    if (fs.existsSync(filePath)) {
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.writeHead(200);
      res.end(fs.readFileSync(filePath, 'utf-8'));
    } else {
      res.writeHead(404);
      res.end(JSON.stringify({ error: 'Page not found' }));
    }
    return;
  }

  // Oportunidades Ciudadano
  if (pathname === '/oportunidades-ciudadano') {
    const filePath = path.join(__dirname, 'ui/pages/oportunidades-ciudadano.html');
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.writeHead(fs.existsSync(filePath) ? 200 : 404);
    res.end(fs.existsSync(filePath) ? fs.readFileSync(filePath, 'utf-8') : 'Not found');
    return;
  }

  // Documentos Ciudadano
  if (pathname === '/documentos-ciudadano') {
    const filePath = path.join(__dirname, 'ui/pages/documentos-ciudadano.html');
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.writeHead(fs.existsSync(filePath) ? 200 : 404);
    res.end(fs.existsSync(filePath) ? fs.readFileSync(filePath, 'utf-8') : 'Not found');
    return;
  }

  // Guía Fiscal Ciudadano
  if (pathname === '/guia-fiscal-ciudadano') {
    const filePath = path.join(__dirname, 'ui/pages/guia-fiscal-ciudadano.html');
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.writeHead(fs.existsSync(filePath) ? 200 : 404);
    res.end(fs.existsSync(filePath) ? fs.readFileSync(filePath, 'utf-8') : 'Not found');
    return;
  }

  // Contactar Asesor Ciudadano
  if (pathname === '/contactar-asesor-ciudadano') {
    const filePath = path.join(__dirname, 'ui/pages/contactar-asesor-ciudadano.html');
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.writeHead(fs.existsSync(filePath) ? 200 : 404);
    res.end(fs.existsSync(filePath) ? fs.readFileSync(filePath, 'utf-8') : 'Not found');
    return;
  }

  // Dashboard Asesor
  if (pathname === '/dashboard-asesor') {
    const filePath = path.join(__dirname, 'ui/pages/dashboard-asesor.html');
    if (fs.existsSync(filePath)) {
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.writeHead(200);
      res.end(fs.readFileSync(filePath, 'utf-8'));
    } else {
      res.writeHead(404);
      res.end(JSON.stringify({ error: 'Dashboard not found' }));
    }
    return;
  }

  // 404
  res.writeHead(404);
  res.end(JSON.stringify({ error: 'Not found' }));
});

// Iniciar servidor
server.listen(PORT, HOST, () => {
  log(`╔═══════════════════════════════════════════╗`);
  log(`║  🎯 SAFI v1.0.0 iniciando...           ║`);
  log(`║  ✅ Servidor escuchando en:            ║`);
  log(`║  http://${HOST}:${PORT}`);
  log(`║  ✅ Listo para pruebas locales         ║`);
  log(`╚═══════════════════════════════════════════╝`);
  console.log('\n✅ Abre tu navegador: http://127.0.0.1:3000\n');
});

process.on('SIGINT', () => {
  log('Servidor detenido');
  process.exit(0);
});
