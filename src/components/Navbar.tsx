import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Languages } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Link, useLocation } from 'react-router-dom';

const MOBILE_MENU_ID = 'mobile-nav-menu';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuPanelRef = useRef<HTMLDivElement>(null);
  const { t, language, setLanguage, dir } = useLanguage();
  const location = useLocation();
  const isHome = location.pathname === '/';

  if (location.pathname === '/special-offer') {
    return null;
  }

  const navItems = [
    { name: t('nav.services'), href: '#services' },
    { name: t('nav.tech'), href: '#tech' },
    { name: t('nav.work'), href: '#work' },
    { name: t('nav.about'), href: '#about' },
    { name: t('nav.contact'), href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle hash scrolling when navigating from another page
  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.substring(1));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else if (!isHome) {
      window.scrollTo(0, 0);
    }
  }, [location]);

  // Focus management for mobile menu
  useEffect(() => {
    if (isOpen && menuPanelRef.current) {
      const focusable = menuPanelRef.current.querySelector<HTMLElement>('a[href]');
      focusable?.focus();
    } else if (!isOpen) {
      menuButtonRef.current?.focus();
    }
  }, [isOpen]);

  const toggleLanguage = () => {
    setLanguage(language === 'he' ? 'en' : 'he');
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'pt-4' : 'pt-6'}`}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`
          flex items-center justify-between px-6 py-3 
          bg-zinc-900/80 backdrop-blur-xl border border-white/5 
          rounded-full shadow-lg shadow-black/20 transition-all duration-300
          ${scrolled ? 'py-3' : 'py-4'}
        `}>
          <div className="flex-shrink-0 flex items-center gap-4">
            <Link to="/" className="font-heading font-bold text-xl tracking-tight text-white hover:text-[var(--color-accent)] transition-colors flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-[var(--color-accent)] flex items-center justify-center text-white font-bold">D</span>
              DevPoint
            </Link>
            
            <button 
              onClick={toggleLanguage}
              className="hidden md:flex items-center gap-1 text-xs font-medium text-zinc-400 hover:text-white transition-colors bg-white/5 px-2 py-1 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-900"
              aria-label={language === 'he' ? t('nav.aria.switchToEn') : t('nav.aria.switchToHe')}
            >
              <Languages size={14} aria-hidden />
              {language === 'he' ? 'EN' : 'עב'}
            </button>
          </div>
          
          <div className="hidden md:block">
            <div className="flex items-center gap-8">
              {navItems.map((item) => (
                isHome ? (
                  <a
                    key={item.name}
                    href={item.href}
                    className="font-sans text-sm font-medium text-zinc-400 hover:text-white transition-colors"
                  >
                    {item.name}
                  </a>
                ) : (
                  <Link
                    key={item.name}
                    to={`/${item.href}`}
                    className="font-sans text-sm font-medium text-zinc-400 hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                )
              ))}
              {isHome ? (
                <a 
                  href="#contact"
                  className="px-6 py-2.5 bg-white text-black rounded-full text-sm font-medium hover:bg-zinc-200 transition-colors shadow-lg shadow-white/10"
                >
                  {t('nav.letsTalk')}
                </a>
              ) : (
                <Link 
                  to="/#contact"
                  className="px-6 py-2.5 bg-white text-black rounded-full text-sm font-medium hover:bg-zinc-200 transition-colors shadow-lg shadow-white/10"
                >
                  {t('nav.letsTalk')}
                </Link>
              )}
            </div>
          </div>
          
          <div className="md:hidden flex items-center gap-4">
            <button 
              onClick={toggleLanguage}
              className="flex items-center gap-1 text-xs font-medium text-zinc-400 hover:text-white transition-colors bg-white/5 px-2 py-1 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-900"
              aria-label={language === 'he' ? t('nav.aria.switchToEn') : t('nav.aria.switchToHe')}
            >
              <Languages size={14} aria-hidden />
              {language === 'he' ? 'EN' : 'עב'}
            </button>
            <button
              ref={menuButtonRef}
              onClick={() => setIsOpen(!isOpen)}
              className="text-zinc-400 hover:text-white p-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-900 rounded"
              aria-label={isOpen ? t('nav.aria.closeMenu') : t('nav.aria.openMenu')}
              aria-expanded={isOpen}
              aria-controls={MOBILE_MENU_ID}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id={MOBILE_MENU_ID}
            ref={menuPanelRef}
            aria-label="Navigation menu"
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="absolute top-20 left-4 right-4 md:hidden"
          >
            <div className="bg-zinc-900/95 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl">
              <div className="space-y-2">
                {navItems.map((item) => (
                  isHome ? (
                    <a
                      key={item.name}
                      href={item.href}
                      className="block px-4 py-3 rounded-xl font-sans text-base font-medium text-zinc-300 hover:text-white hover:bg-white/5 transition-colors"
                      onClick={() => setIsOpen(false)}
                    >
                      {item.name}
                    </a>
                  ) : (
                    <Link
                      key={item.name}
                      to={`/${item.href}`}
                      className="block px-4 py-3 rounded-xl font-sans text-base font-medium text-zinc-300 hover:text-white hover:bg-white/5 transition-colors"
                      onClick={() => setIsOpen(false)}
                    >
                      {item.name}
                    </Link>
                  )
                ))}
                {isHome ? (
                  <a 
                    href="#contact"
                    className="block px-4 py-3 mt-4 text-center bg-[var(--color-accent)] text-white rounded-xl font-medium"
                    onClick={() => setIsOpen(false)}
                  >
                    {t('nav.getInTouch')}
                  </a>
                ) : (
                  <Link 
                    to="/#contact"
                    className="block px-4 py-3 mt-4 text-center bg-[var(--color-accent)] text-white rounded-xl font-medium"
                    onClick={() => setIsOpen(false)}
                  >
                    {t('nav.getInTouch')}
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
