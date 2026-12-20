'use client';

import React, { useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import { Star, ShieldCheck, MessageSquare, Sparkles, CheckCircle2, ArrowRight, Calculator, Globe2 } from 'lucide-react';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabase = supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null;

export default function LandingPage() {
  const [currentReviews, setCurrentReviews] = useState(45);
  const [currentRating, setCurrentRating] = useState(4.2);
  const targetRating = 4.8;

  const neededReviews = currentRating >= targetRating
    ? 0
    : Math.ceil((currentReviews * (targetRating - currentRating)) / (5 - targetRating));

  const [formData, setFormData] = useState({
    email: '',
    business_name: '',
    sector: 'Clínica Dental / Médica',
    whatsapp: ''
  });
  const [status, setStatus] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    if (!supabase) {
      setStatus('error');
      setErrorMsg('Error de configuración del servidor. Revisa las variables de entorno.');
      return;
    }

    const { error } = await supabase.from('waitlist').insert([
      {
        email: formData.email.trim().toLowerCase(),
        business_name: formData.business_name.trim(),
        sector: formData.sector,
        whatsapp: formData.whatsapp.trim()
      }
    ]);

    if (error) {
      if (error.code === '23505') {
        setStatus('success');
      } else {
        setStatus('error');
        setErrorMsg('Hubo un problema al guardar tus datos. Inténtalo de nuevo.');
      }
    } else {
      setStatus('success');
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-amber-400 text-slate-950 p-1.5 rounded-lg">
              <Star className="w-5 h-5 fill-current" />
            </div>
            <span className="font-bold text-xl tracking-tight">Get<span className="text-amber-400">FiveStars</span></span>
          </div>
          <a
            href="#acceso-anticipado"
            className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-semibold text-sm px-4 py-2 rounded-full transition"
          >
            Solicitar Acceso Beta
          </a>
        </div>
      </header>

      <main className="flex-1">
        <section className="pt-20 pb-16 px-4 max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-300 text-xs font-medium mb-6">
            <Globe2 className="w-3.5 h-3.5" />
            <span>Gestión Multiplataforma · Google · Trustpilot · Doctoralia · TripAdvisor</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight mb-6">
            Multiplica tus <span className="text-amber-400">5 estrellas</span> en Google, Trustpilot y todas tus plataformas.
          </h1>

          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10">
            El sistema automático para negocios locales y empresas digitales. Reparte tus mejores reseñas entre Google, Trustpilot, Doctoralia o TripAdvisor por WhatsApp o enlace, y atiende cualquier queja en privado.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#acceso-anticipado"
              className="w-full sm:w-auto bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold px-8 py-4 rounded-xl text-lg flex items-center justify-center gap-2 transition shadow-lg shadow-amber-400/10"
            >
              Probar 14 días gratis <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="#calculadora"
              className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-medium px-8 py-4 rounded-xl text-lg transition"
            >
              Calcular mis reseñas
            </a>
          </div>

          <div className="mt-12 pt-8 border-t border-slate-800/60">
            <p className="text-xs uppercase tracking-widest text-slate-500 mb-4 font-semibold">
              Compatible con las plataformas donde te buscan tus clientes
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-slate-300 font-semibold text-sm md:text-base">
              <span>Google Maps</span>
              <span className="text-slate-700">•</span>
              <span>Trustpilot</span>
              <span className="text-slate-700">•</span>
              <span>Doctoralia</span>
              <span className="text-slate-700">•</span>
              <span>TripAdvisor</span>
              <span className="text-slate-700">•</span>
              <span>Booking</span>
            </div>
          </div>
        </section>

        <section className="py-16 px-4 bg-slate-900/50 border-y border-slate-800/60">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-3">Tu escudo de reputación en 3 pasos automáticos</h2>
              <p className="text-slate-400">Un solo enlace inteligente que distribuye reseñas donde más lo necesita tu negocio.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-slate-950 border border-slate-800 p-6 rounded-2xl">
                <div className="w-12 h-12 bg-emerald-500/10 text-emerald-400 rounded-xl flex items-center justify-center mb-4">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">1. Invitación Automática</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Al terminar la cita o compra, tu cliente recibe un WhatsApp o enlace amable con hasta un 98% de apertura para valorar su experiencia en 10 segundos.
                </p>
              </div>

              <div className="bg-slate-950 border border-slate-800 p-6 rounded-2xl">
                <div className="w-12 h-12 bg-amber-400/10 text-amber-400 rounded-xl flex items-center justify-center mb-4">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">2. Enrutamiento Multiplataforma</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Reparte automáticamente los clientes satisfechos entre Google, Trustpilot, Doctoralia o TripAdvisor según tus porcentajes. Si algo falla, recibes un aviso privado para solucionarlo al instante.
                </p>
              </div>

              <div className="bg-slate-950 border border-slate-800 p-6 rounded-2xl">
                <div className="w-12 h-12 bg-indigo-500/10 text-indigo-400 rounded-xl flex items-center justify-center mb-4">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">3. Respuestas SEO con IA</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Nuestra IA redacta respuestas personalizadas incluyendo palabras clave de tu sector y ciudad para posicionarte por delante de tu competencia.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="calculadora" className="py-20 px-4 max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-8 md:p-10 shadow-2xl">
            <div className="flex items-center gap-3 text-amber-400 font-semibold mb-2">
              <Calculator className="w-5 h-5" />
              <span>DIAGNÓSTICO GRATUITO</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold mb-6">
              ¿Cuántas reseñas te faltan para llegar al <span className="text-amber-400">4.8 ★</span> en tu plataforma principal?
            </h2>

            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-300">Tus reseñas actuales:</span>
                    <span className="font-bold text-white">{currentReviews} reseñas</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="500"
                    value={currentReviews}
                    onChange={(e) => setCurrentReviews(Number(e.target.value))}
                    className="w-full accent-amber-400 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-300">Tu puntuación media actual:</span>
                    <span className="font-bold text-amber-400">{currentRating.toFixed(1)} ★</span>
                  </div>
                  <input
                    type="range"
                    min="3.0"
                    max="4.7"
                    step="0.1"
                    value={currentRating}
                    onChange={(e) => setCurrentRating(Number(e.target.value))}
                    className="w-full accent-amber-400 cursor-pointer"
                  />
                </div>
              </div>

              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 text-center">
                <p className="text-slate-400 text-sm mb-1">Necesitas exactamente</p>
                <div className="text-5xl font-extrabold text-amber-400 my-2">
                  {neededReviews}
                </div>
                <p className="text-slate-200 font-medium mb-3">reseñas seguidas de 5 estrellas</p>
                <p className="text-xs text-slate-400">
                  Con GetFiveStars, un negocio medio consigue entre <strong>25 y 45 reseñas al mes</strong> repartidas entre sus plataformas clave.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="acceso-anticipado" className="py-16 px-4 max-w-xl mx-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
            <h2 className="text-2xl font-bold text-center mb-2">Reserva tu plaza en el lanzamiento</h2>
            <p className="text-slate-400 text-sm text-center mb-6">
              Estamos activando las primeras 30 cuentas en España y Latinoamérica con <strong>14 días gratis + 40% de descuento vitalicio</strong> (39 €/mes).
            </p>

            {status === 'success' ? (
              <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-6 text-center">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto mb-3" />
                <h3 className="text-lg font-bold text-white mb-1">¡Plaza reservada!</h3>
                <p className="text-sm text-slate-300">
                  Hemos registrado tu negocio. Te contactaremos en las próximas 24-48 horas para activar tu prueba gratuita.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Nombre de tu negocio *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Clínica Dental Barcelona / Auto Vidalet"
                    value={formData.business_name}
                    onChange={(e) => setFormData({...formData, business_name: e.target.value})}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Sector *</label>
                  <select
                    value={formData.sector}
                    onChange={(e) => setFormData({...formData, sector: e.target.value})}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-400"
                  >
                    <option>Clínica Dental / Médica</option>
                    <option>Taller Mecánico / Automoción</option>
                    <option>Clínica Estética / Centro de Uñas</option>
                    <option>E-commerce / SaaS / Agencia Online</option>
                    <option>Otro Negocio Local</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Correo electrónico profesional *</label>
                  <input
                    type="email"
                    required
                    placeholder="tu@negocio.com"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">WhatsApp (opcional, para enviarte una demo en vivo)</label>
                  <input
                    type="tel"
                    placeholder="+34 600 000 000"
                    value={formData.whatsapp}
                    onChange={(e) => setFormData({...formData, whatsapp: e.target.value})}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-400"
                  />
                </div>

                {status === 'error' && (
                  <p className="text-red-400 text-xs">{errorMsg}</p>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full bg-amber-400 hover:bg-amber-300 disabled:opacity-50 text-slate-950 font-bold py-3.5 rounded-xl transition cursor-pointer"
                >
                  {status === 'loading' ? 'Guardando plaza...' : 'Reservar mi prueba gratuita'}
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800/80 py-8 px-4 text-center text-slate-500 text-xs">
        <p>© {new Date().getFullYear()} GetFiveStars.global — Todos los derechos reservados. Cumplimiento RGPD.</p>
      </footer>
    </div>
  );
}
