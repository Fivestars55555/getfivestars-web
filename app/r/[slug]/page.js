'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { createClient } from '@supabase/supabase-js';
import { Star, CheckCircle2, ExternalLink } from 'lucide-react';
import { pickReviewPlatform } from '../../../lib/reviewRouting';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabase = supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null;

export default function ReviewRoutingPage() {
  const params = useParams();
  const slug = params?.slug;

  const [business, setBusiness] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedStars, setSelectedStars] = useState(0);
  const [step, setStep] = useState('rate'); // 'rate' | 'choice' | 'private' | 'done'
  const [feedback, setFeedback] = useState('');
  const [contact, setContact] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function loadBusiness() {
      if (!supabase || !slug) {
        setLoading(false);
        return;
      }
      const { data } = await supabase
        .from('businesses')
        .select('*')
        .eq('slug', slug)
        .single();

      setBusiness(data || null);
      setLoading(false);
    }
    loadBusiness();
  }, [slug]);

  const activePlatforms = (business?.review_platforms || []).filter((p) => p.active && p.url);
  const threshold = business?.rating_threshold || 4;
  const routingMode = business?.routing_mode || 'single';

  const logEvent = async (payload) => {
    if (!supabase || !business?.id) return;
    await supabase.from('review_events').insert([
      {
        business_id: business.id,
        ...payload
      }
    ]);
  };

  const handleStarClick = async (stars) => {
    setSelectedStars(stars);

    if (stars >= threshold) {
      if (routingMode === 'choice' && activePlatforms.length > 1) {
        await logEvent({ stars, action: 'choice_shown' });
        setStep('choice');
        return;
      }

      const chosen = pickReviewPlatform(activePlatforms, routingMode);
      if (chosen) {
        await logEvent({
          stars,
          action: 'redirect_public',
          platform_key: chosen.key
        });
        window.location.href = chosen.url;
        return;
      }
    }

    setStep('private');
  };

  const handlePrivateSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    await logEvent({
      stars: selectedStars,
      action: 'private_feedback',
      feedback_text: feedback.trim(),
      customer_contact: contact.trim()
    });
    setSubmitting(false);
    setStep('done');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-300 flex items-center justify-center p-4">
        Cargando...
      </div>
    );
  }

  if (!business) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-4 text-center">
        <div>
          <h1 className="text-xl font-bold mb-2">Enlace no encontrado</h1>
          <p className="text-slate-400 text-sm">Comprueba que la dirección del negocio sea correcta.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl text-center">
        <h1 className="text-2xl font-bold mb-1">{business.name || business.business_name || 'Tu opinión importa'}</h1>

        {step === 'rate' && (
          <>
            <p className="text-slate-400 text-sm mb-8">¿Cómo valorarías tu experiencia con nosotros?</p>
            <div className="flex justify-center gap-2 mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => handleStarClick(star)}
                  className="p-2 transition transform hover:scale-110 cursor-pointer"
                  aria-label={`${star} estrellas`}
                >
                  <Star
                    className={`w-10 h-10 ${
                      selectedStars >= star ? 'text-amber-400 fill-amber-400' : 'text-slate-600'
                    }`}
                  />
                </button>
              ))}
            </div>
            <p className="text-xs text-slate-500">Pulsa una estrella para valorar en 10 segundos</p>
          </>
        )}

        {step === 'choice' && (
          <>
            <p className="text-slate-300 text-sm mb-6">
              ¡Muchas gracias por tus {selectedStars} estrellas! Elige dónde prefieres dejar tu opinión:
            </p>
            <div className="space-y-3">
              {activePlatforms.map((platform) => (
                <a
                  key={platform.key}
                  href={platform.url}
                  onClick={() => logEvent({ stars: selectedStars, action: 'redirect_public', platform_key: platform.key })}
                  className="w-full flex items-center justify-between bg-slate-950 hover:bg-slate-800 border border-slate-700 rounded-xl px-5 py-3.5 font-semibold text-sm transition"
                >
                  <span>Opinar en {platform.label}</span>
                  <ExternalLink className="w-4 h-4 text-amber-400" />
                </a>
              ))}
            </div>
          </>
        )}

        {step === 'private' && (
          <>
            <p className="text-slate-300 text-sm mb-6">
              Lamentamos no haber cumplido tus expectativas. Cuéntanos qué podemos mejorar para solucionarlo cuanto antes:
            </p>
            <form onSubmit={handlePrivateSubmit} className="space-y-3 text-left">
              <textarea
                required
                rows={4}
                placeholder="Escribe tu comentario aquí..."
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-400"
              />
              <input
                type="text"
                placeholder="Tu email o teléfono (opcional, para responderte)"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-400"
              />
              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-amber-400 hover:bg-amber-300 disabled:opacity-50 text-slate-950 font-bold py-3 rounded-xl transition cursor-pointer"
              >
                {submitting ? 'Enviando...' : 'Enviar comentario al responsable'}
              </button>
            </form>

            {activePlatforms.length > 0 && (
              <div className="mt-6 pt-4 border-t border-slate-800 text-xs text-slate-500">
                ¿Prefieres publicar tu opinión directamente?{' '}
                {activePlatforms.map((p, i) => (
                  <span key={p.key}>
                    <a
                      href={p.url}
                      className="underline hover:text-slate-300"
                      onClick={() => logEvent({ stars: selectedStars, action: 'redirect_public', platform_key: p.key })}
                    >
                      {p.label}
                    </a>
                    {i < activePlatforms.length - 1 ? ' · ' : ''}
                  </span>
                ))}
              </div>
            )}
          </>
        )}

        {step === 'done' && (
          <div className="py-4">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto mb-3" />
            <h2 className="text-lg font-bold mb-1">¡Gracias por tu comentario!</h2>
            <p className="text-slate-400 text-sm">
              Lo hemos enviado directamente al responsable del negocio para ayudarte a resolverlo.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
