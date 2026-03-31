import { Github, Twitter, Linkedin, Instagram } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="bg-black border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3 className="font-display text-2xl tracking-wider mb-2">ATARIM DIGITAL</h3>
            <p className="font-mono text-xs text-gray-500 uppercase tracking-widest mb-4">
              © {new Date().getFullYear()} {t('footer.rights')}
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4 text-xs text-gray-500">
              <a href="/accessibility" className="hover:text-[var(--color-neon-green)] transition-colors">{t('footer.accessibility')}</a>
              <a href="/privacy" className="hover:text-[var(--color-neon-green)] transition-colors">{t('footer.privacy')}</a>
              <a href="/cookies" className="hover:text-[var(--color-neon-green)] transition-colors">{t('footer.cookies')}</a>
            </div>
          </div>

          <div className="flex gap-6" role="list">
            <a href="#" className="text-gray-400 hover:text-[var(--color-neon-green)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-neon-green)] focus-visible:ring-offset-2 focus-visible:ring-offset-black rounded" aria-label={t('footer.aria.github')}>
              <Github size={20} aria-hidden />
            </a>
            <a href="#" className="text-gray-400 hover:text-[var(--color-neon-green)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-neon-green)] focus-visible:ring-offset-2 focus-visible:ring-offset-black rounded" aria-label={t('footer.aria.twitter')}>
              <Twitter size={20} aria-hidden />
            </a>
            <a href="#" className="text-gray-400 hover:text-[var(--color-neon-green)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-neon-green)] focus-visible:ring-offset-2 focus-visible:ring-offset-black rounded" aria-label={t('footer.aria.linkedin')}>
              <Linkedin size={20} aria-hidden />
            </a>
            <a href="#" className="text-gray-400 hover:text-[var(--color-neon-green)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-neon-green)] focus-visible:ring-offset-2 focus-visible:ring-offset-black rounded" aria-label={t('footer.aria.instagram')}>
              <Instagram size={20} aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
