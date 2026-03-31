import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { CheckCircle, Clock, Zap, Gift, ShieldCheck, AlertCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCampaignParams } from '../hooks/useCampaignParams';

export default function SpecialOffer() {
  const { t, dir } = useLanguage();
  const campaign = useCampaignParams();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: ''
  });

  // 12 hours in seconds
  const INITIAL_TIME = 12 * 60 * 60;
  
  // Initialize timer from localStorage or default to 12 hours
  const [timeLeft, setTimeLeft] = useState(() => {
    const savedTime = localStorage.getItem('atarim_promo_timer');
    if (savedTime) {
      const parsedTime = parseInt(savedTime, 10);
      return parsedTime > 0 ? parsedTime : 0;
    }
    return INITIAL_TIME;
  });

  useEffect(() => {
    if (timeLeft <= 0) return;

    const timerId = setInterval(() => {
      setTimeLeft((prevTime) => {
        const newTime = prevTime - 1;
        localStorage.setItem('atarim_promo_timer', newTime.toString());
        return newTime;
      });
    }, 1000);

    return () => clearInterval(timerId);
  }, [timeLeft]);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const apiKey = import.meta.env.VITE_EMAIL_API_SECRET ?? '';
      const res = await fetch('/api/special-offer', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-API-Key': apiKey,
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          phone: formData.phone.trim(),
          email: formData.email.trim() || undefined,
          campaign: Object.keys(campaign).length ? campaign : undefined,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.detail || data.error || 'Request failed');
      const newLead = {
        ...formData,
        date: new Date().toISOString(),
        source: 'special-offer-landing-page',
      };
      const existingLeads = JSON.parse(localStorage.getItem('atarim_leads') || '[]');
      localStorage.setItem('atarim_leads', JSON.stringify([...existingLeads, newLead]));
      setIsSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <main className="min-h-screen bg-zinc-950 pt-12 md:pt-24 pb-16 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-[var(--color-accent)]/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-blue-900/20 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-8 lg:gap-y-12 items-start">
          
          {/* Left Side: Copy, Benefits & Timer */}
          <motion.div 
            initial={{ opacity: 0, x: dir === 'rtl' ? 50 : -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-start order-1 lg:col-start-1 lg:row-start-1"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-accent)]/10 text-[var(--color-accent)] border border-[var(--color-accent)]/20 mb-6 font-medium">
              <Gift className="w-5 h-5" />
              <span>הטבה בלעדית</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              {t('promo.title')}
            </h1>

            {/* Mobile scroll-to-form button */}
            <button 
              onClick={() => document.getElementById('lead-form')?.scrollIntoView({ behavior: 'smooth' })}
              className="lg:hidden w-full bg-[var(--color-accent)] hover:bg-indigo-500 text-white font-bold py-4 px-8 rounded-xl mb-8 transition-all shadow-lg shadow-indigo-500/25 flex items-center justify-center gap-2 text-lg"
            >
              להשארת פרטים
              <ArrowIcon dir={dir} />
            </button>
            
            <p className="text-xl text-zinc-300 mb-8 leading-relaxed">
              {t('promo.subtitle')}
            </p>

            <div className="space-y-4 mb-10 text-start">
              <div className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/10">
                <div className="bg-blue-500/20 p-3 rounded-full text-blue-400">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">מהירות שיא</h3>
                  <p className="text-zinc-400 text-sm">האתר שלך באוויר תוך 3 ימי עסקים בלבד.</p>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/10">
                <div className="bg-green-500/20 p-3 rounded-full text-green-400">
                  <Zap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">ביצועים מעולים</h3>
                  <p className="text-zinc-400 text-sm">אתר מהיר, מאובטח ומותאם למנועי חיפוש.</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center lg:items-start gap-3 mb-8">
              <div className="flex items-center gap-2 text-yellow-400 font-medium">
                <ShieldCheck className="w-5 h-5" />
                <span>{t('promo.urgency')}</span>
              </div>
              <div className="bg-zinc-900 border border-zinc-800 px-6 py-3 rounded-xl shadow-inner">
                <span className="font-mono text-3xl font-bold tracking-widest text-white">
                  {formatTime(timeLeft)}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Lead Form */}
          <motion.div 
            id="lead-form"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="order-2 lg:col-start-2 lg:row-start-1 lg:row-span-2 w-full scroll-mt-12"
          >
            <div className="bg-zinc-900/80 backdrop-blur-xl p-8 md:p-10 rounded-3xl border border-zinc-800 shadow-2xl relative">
              {isSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{t('promo.success.title')}</h3>
                  <p className="text-zinc-400">{t('promo.success.subtitle')}</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {Object.entries(campaign).map(([key, value]) => (
                    <input key={key} type="hidden" name={key} value={value} readOnly aria-hidden />
                  ))}
                  {error && (
                    <div className="flex items-center gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400">
                      <AlertCircle className="w-5 h-5 shrink-0" aria-hidden />
                      <p className="text-sm font-medium">{error}</p>
                    </div>
                  )}
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold mb-2">השאר פרטים עכשיו</h3>
                    <p className="text-zinc-400 text-sm">ונציג שלנו יחזור אליך בהקדם למימוש ההטבה.</p>
                  </div>

                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-zinc-400 mb-2">
                      {t('promo.form.name')} *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)] transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-zinc-400 mb-2">
                      {t('promo.form.phone')} *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)] transition-colors"
                      dir="ltr"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-zinc-400 mb-2">
                      {t('promo.form.email')}
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)] transition-colors"
                      dir="ltr"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[var(--color-accent)] hover:bg-indigo-500 text-white font-bold py-4 px-8 rounded-xl transition-all transform hover:scale-[1.02] shadow-lg shadow-indigo-500/25 flex items-center justify-center gap-2 text-lg disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
                  >
                    {loading ? t('promo.form.sending') : t('promo.form.submit')}
                    {!loading && <ArrowIcon dir={dir} />}
                  </button>
                  
                  <p className="text-xs text-center text-zinc-500 mt-4">
                    * הפרטים שלך מאובטחים ולא יועברו לצד שלישי.
                  </p>
                </form>
              )}
            </div>
          </motion.div>

          {/* Hero Image (Moved to be a sibling grid item) */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="order-3 lg:col-start-1 lg:row-start-2 w-full"
          >
            <div className="rounded-3xl overflow-hidden border border-zinc-800 shadow-2xl relative aspect-video">
              <img 
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop" 
                alt="Website Development" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4 text-center">
                <p className="text-white font-bold text-lg shadow-black drop-shadow-md">
                  הצעד הראשון לנוכחות דיגיטלית מנצחת
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </main>
  );
}

function ArrowIcon({ dir }: { dir: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={dir === 'rtl' ? 'rotate-180' : ''}
    >
      <path d="M5 12h14"></path>
      <path d="m12 5 7 7-7 7"></path>
    </svg>
  );
}
