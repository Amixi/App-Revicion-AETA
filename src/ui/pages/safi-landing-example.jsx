import React, { useState, useEffect } from 'react';
import { Menu, X, CheckCircle, ArrowRight, Star, Send } from 'lucide-react';

export default function SAFILanding() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('');

  const colors = {
    primary: '#10B981',      // Green (tax authority connection)
    primaryDark: '#059669',
    secondary: '#1F2937',    // Dark gray
    background: '#FFFFFF',
    surface: '#F9FAFB',
    textPrimary: '#1F2937',
    textSecondary: '#6B7280',
    border: '#E5E7EB',
    accent: '#6366F1',       // Indigo for secondary accents
  };

  const features = [
    {
      icon: '⚖️',
      title: 'Marco Legal Normativo',
      description: 'Validación completa contra normativa fiscal española vigente'
    },
    {
      icon: '📄',
      title: 'Parser AEAT XML/PDF',
      description: 'Importa automáticamente datos de informes AEAT'
    },
    {
      icon: '💬',
      title: 'Entrevista Guiada',
      description: 'Proceso paso a paso para recopilar información completa'
    },
    {
      icon: '🎯',
      title: 'Analizador de Riesgo',
      description: 'Identificación de áreas de riesgo con puntuación 0-100'
    },
    {
      icon: '✨',
      title: 'Optimización IRPF',
      description: 'Sugerencias para maximizar deducciones permitidas'
    },
    {
      icon: '📊',
      title: 'Reportes Detallados',
      description: 'Documentación completa para tu declaración'
    }
  ];

  const useCases = [
    {
      title: 'Para Ciudadanos',
      icon: '👤',
      description: 'Simplifica tu declaración de IRPF',
      benefits: [
        'Guía interactiva fácil de seguir',
        'Validación automática de datos',
        'Confianza en tu declaración',
        'Soporte completo incluido'
      ]
    },
    {
      title: 'Para Asesores Fiscales',
      icon: '💼',
      description: 'Optimiza tu flujo de trabajo',
      benefits: [
        'Procesamiento en lote de clientes',
        'Análisis consistente y documentado',
        'Reportes profesionales listos',
        'Reducción de horas de trabajo'
      ]
    }
  ];

  const testimonials = [
    {
      quote: 'SAFI simplificó completamente mi declaración de IRPF. Lo que antes me tomaba horas, ahora lo hago en minutos.',
      author: 'María García',
      role: 'Trabajadora Autónoma',
      company: 'Consulting Freelance',
      rating: 5
    },
    {
      quote: 'Como asesor fiscal, SAFI me ahorra 5 horas por cliente. Los reportes son exactos y profesionales.',
      author: 'Juan López',
      role: 'Asesor Fiscal',
      company: 'Despacho Fiscal García',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white border-b border-gray-200 z-50 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white font-bold">
                S
              </div>
              <span className="font-bold text-lg">SAFI</span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex gap-8">
              {['Características', 'Soluciones', 'Recursos', 'Contacto'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className={`text-sm font-medium transition ${
                    activeNav === item.toLowerCase()
                      ? `text-[${colors.primary}]`
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {item}
                </a>
              ))}
            </div>

            {/* CTA Button */}
            <button className="hidden md:block px-6 py-2 rounded-full font-semibold transition"
              style={{
                backgroundColor: colors.primary,
                color: 'white'
              }}
              onMouseEnter={(e) => e.target.style.backgroundColor = colors.primaryDark}
              onMouseLeave={(e) => e.target.style.backgroundColor = colors.primary}
            >
              Empezar Gratis
            </button>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden pb-4 flex flex-col gap-4">
              {['Características', 'Soluciones', 'Recursos', 'Contacto'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-sm font-medium text-gray-600 hover:text-gray-900"
                >
                  {item}
                </a>
              ))}
              <button className="px-6 py-2 rounded-full font-semibold w-full"
                style={{
                  backgroundColor: colors.primary,
                  color: 'white'
                }}
              >
                Empezar Gratis
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left: Content */}
            <div>
              <h1 className="text-5xl sm:text-6xl font-bold mb-6" style={{ color: colors.textPrimary }}>
                Valida y Optimiza tu IRPF
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                SAFI utiliza inteligencia artificial para analizar tu declaración de impuestos, validar normativa fiscal y sugerir optimizaciones. Simple, seguro, confiable.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="px-8 py-4 rounded-full font-semibold text-white transition transform hover:scale-105"
                  style={{ backgroundColor: colors.primary }}
                >
                  Iniciar Validación Gratuita
                </button>
                <button className="px-8 py-4 rounded-full font-semibold border-2 transition hover:bg-gray-50"
                  style={{ borderColor: colors.primary, color: colors.primary }}
                >
                  Ver Demo
                </button>
              </div>
              <p className="text-sm text-gray-500 mt-6">✓ Sin tarjeta de crédito • ✓ Completamente gratuito • ✓ 100% seguro</p>
            </div>

            {/* Right: Visual */}
            <div className="hidden md:flex items-center justify-center">
              <div className="relative w-full aspect-square bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl flex items-center justify-center border border-green-200">
                <div className="text-center p-8">
                  <div className="text-6xl mb-4">📊</div>
                  <p className="text-gray-700 font-semibold">Análisis Inteligente de IRPF</p>
                  <p className="text-sm text-gray-500 mt-2">Validación en tiempo real contra normativa fiscal</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="características" className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 rounded-full text-sm font-semibold text-green-700 bg-green-100 mb-4">
              Capacidades
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold mb-4" style={{ color: colors.textPrimary }}>
              Tecnología Inteligente para tu Declaración
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Cada característica está diseñada para simplificar y optimizar tu proceso fiscal
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <div key={idx} className="p-8 bg-white rounded-xl border border-gray-200 hover:border-green-300 hover:shadow-lg transition">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-3" style={{ color: colors.textPrimary }}>
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section id="soluciones" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4" style={{ color: colors.textPrimary }}>
              Diseñado para Cada Usuario
            </h2>
            <p className="text-xl text-gray-600">
              Ya seas ciudadano o profesional fiscal, SAFI se adapta a tu flujo de trabajo
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {useCases.map((useCase, idx) => (
              <div key={idx} className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition">
                <div className="p-8">
                  <div className="text-5xl mb-4">{useCase.icon}</div>
                  <h3 className="text-2xl font-semibold mb-2" style={{ color: colors.textPrimary }}>
                    {useCase.title}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {useCase.description}
                  </p>
                  <ul className="space-y-3">
                    {useCase.benefits.map((benefit, bidx) => (
                      <li key={bidx} className="flex items-start gap-3">
                        <CheckCircle size={20} style={{ color: colors.primary }} className="flex-shrink-0 mt-1" />
                        <span className="text-gray-700">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4" style={{ color: colors.textPrimary }}>
              Confían en SAFI
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="bg-white p-8 rounded-xl border border-gray-200 hover:shadow-lg transition">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} fill={colors.primary} style={{ color: colors.primary }} />
                  ))}
                </div>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white font-bold">
                    {testimonial.author.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.author}</p>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6" style={{ color: colors.textPrimary }}>
            Comienza tu validación hoy
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Acceso gratuito a todas las características. Sin tarjeta de crédito requerida.
          </p>
          <button className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white transition transform hover:scale-105"
            style={{ backgroundColor: colors.primary }}
          >
            Empezar Ahora
            <ArrowRight size={20} />
          </button>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-green-50 border-t border-green-200">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="flex-1">
              <h3 className="text-xl font-semibold mb-2" style={{ color: colors.textPrimary }}>
                Mantente actualizado
              </h3>
              <p className="text-gray-600">
                Recibe tips de impuestos y actualizaciones de SAFI
              </p>
            </div>
            <div className="flex gap-2 w-full sm:w-auto">
              <input
                type="email"
                placeholder="Tu email"
                className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-green-500"
              />
              <button className="px-6 py-3 rounded-lg text-white transition"
                style={{ backgroundColor: colors.primary }}
              >
                <Send size={20} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white font-bold">
                  S
                </div>
                <span className="font-bold text-white">SAFI</span>
              </div>
              <p className="text-sm">Validación inteligente de IRPF</p>
            </div>

            {/* Product */}
            <div>
              <h4 className="font-semibold text-white mb-4">Producto</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Características</a></li>
                <li><a href="#" className="hover:text-white transition">Precios</a></li>
                <li><a href="#" className="hover:text-white transition">Documentación</a></li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-semibold text-white mb-4">Empresa</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Sobre nosotros</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
                <li><a href="#" className="hover:text-white transition">Contacto</a></li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="font-semibold text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Privacidad</a></li>
                <li><a href="#" className="hover:text-white transition">Términos</a></li>
                <li><a href="#" className="hover:text-white transition">Cookies</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8">
            <p className="text-center text-sm">
              © 2024 SAFI. Todos los derechos reservados. Desarrollado con ❤️ en España.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
