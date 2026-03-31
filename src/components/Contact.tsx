import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, MapPin, Phone, Send, ArrowRight, ArrowLeft, CheckCircle, AlertCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCampaignParams } from '../hooks/useCampaignParams';

export default function Contact() {
  const { t, dir } = useLanguage();
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;
  const campaign = useCampaignParams();
  const [formData, setFormData] = useState({ name: '', email: '', subject: 'new_site', message: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const subjectLabels: Record<string, string> = {
        new_site: t('contact.form.opt.new_site'),
        redesign: t('contact.form.opt.redesign'),
        wordpress: t('contact.form.opt.wordpress'),
        maintenance: t('contact.form.opt.maintenance'),
        other: t('contact.form.opt.other'),
      };
      const subjectLabel = subjectLabels[formData.subject] ?? t('contact.form.opt.new_site');
      const apiKey = import.meta.env.VITE_EMAIL_API_SECRET ?? '';
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-API-Key': apiKey,
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: subjectLabel,
          message: formData.message.trim(),
          campaign: Object.keys(campaign).length ? campaign : undefined,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.detail || data.error || 'Request failed');
      setSuccess(true);
      setFormData({ name: '', email: '', subject: 'new_site', message: '' });
    } catch (err) {
      setError(err instanceof Error ? err.message : t('contact.form.error'));
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" className="py-24 bg-zinc-900/30 relative overflow-hidden">
      {/* Soft gradient blob */}
      <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-[var(--color-accent)]/5 rounded-full blur-[100px]"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-heading font-bold text-4xl md:text-5xl mb-6"
            >
              {t('contact.title')}
            </motion.h2>
            
            <p className="text-zinc-400 text-lg mb-12 max-w-md leading-relaxed">
              {t('contact.subtitle')}
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/5 border border-white/10 rounded-xl text-[var(--color-accent)]" aria-hidden>
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="font-sans font-medium text-sm text-zinc-500 mb-1">{t('contact.email')}</h3>
                  <a href="mailto:davidhaiasor@gmail.com" className="text-lg hover:text-[var(--color-accent)] transition-colors">
                    davidhaiasor@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/5 border border-white/10 rounded-xl text-[var(--color-accent)]" aria-hidden>
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-sans font-medium text-sm text-zinc-500 mb-1">{t('contact.phone')}</h3>
                  <a href="tel:+972524256976" className="text-lg hover:text-[var(--color-accent)] transition-colors">
                    052-425-6976
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/5 border border-white/10 rounded-xl text-[var(--color-accent)]" aria-hidden>
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-sans font-medium text-sm text-zinc-500 mb-1">{t('contact.location')}</h3>
                  <p className="text-lg">
                    {t('contact.locationVal')}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-zinc-900/50 backdrop-blur-sm border border-white/5 p-8 md:p-12 rounded-3xl"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              {Object.entries(campaign).map(([key, value]) => (
                <input key={key} type="hidden" name={key} value={value} readOnly aria-hidden />
              ))}
              {success && (
                <div className="flex items-center gap-3 p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400">
                  <CheckCircle className="w-5 h-5 shrink-0" aria-hidden />
                  <p className="text-sm font-medium">{t('contact.form.success')}</p>
                </div>
              )}
              {error && (
                <div className="flex items-center gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400">
                  <AlertCircle className="w-5 h-5 shrink-0" aria-hidden />
                  <p className="text-sm font-medium">{error}</p>
                </div>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="font-sans font-medium text-sm text-zinc-400">{t('contact.form.name')}</label>
                  <input 
                    type="text" 
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-zinc-950/50 border border-white/10 rounded-xl focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)] px-4 py-3 outline-none transition-all"
                    placeholder={t('contact.form.placeholder.name')}
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="font-sans font-medium text-sm text-zinc-400">{t('contact.form.email')}</label>
                  <input 
                    type="email" 
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-zinc-950/50 border border-white/10 rounded-xl focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)] px-4 py-3 outline-none transition-all"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className="font-sans font-medium text-sm text-zinc-400">{t('contact.form.subject')}</label>
                <select 
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full bg-zinc-950/50 border border-white/10 rounded-xl focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)] px-4 py-3 outline-none transition-all appearance-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
                >
                  <option value="new_site">{t('contact.form.opt.new_site')}</option>
                  <option value="redesign">{t('contact.form.opt.redesign')}</option>
                  <option value="wordpress">{t('contact.form.opt.wordpress')}</option>
                  <option value="maintenance">{t('contact.form.opt.maintenance')}</option>
                  <option value="other">{t('contact.form.opt.other')}</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="font-sans font-medium text-sm text-zinc-400">{t('contact.form.message')}</label>
                <textarea 
                  id="message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-zinc-950/50 border border-white/10 rounded-xl focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)] px-4 py-3 outline-none transition-all resize-none"
                  placeholder={t('contact.form.placeholder.message')}
                />
              </div>

              <button 
                type="submit"
                disabled={loading}
                className="w-full bg-[var(--color-accent)] text-white font-medium rounded-xl py-4 hover:bg-[var(--color-accent)]/90 transition-colors flex items-center justify-center gap-2 group shadow-lg shadow-[var(--color-accent)]/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-900 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? t('contact.form.sending') : t('contact.form.send')}
                {!loading && <Send size={18} className={`group-hover:-translate-y-1 ${dir === 'rtl' ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'} transition-transform`} aria-hidden />}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
