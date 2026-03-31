import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { Accessibility, Type, Eye, Sun, Underline, RotateCcw, X } from 'lucide-react';

export default function AccessibilityToolbar() {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [settings, setSettings] = useState({
    textSize: 0, // 0 = normal, 1 = large, 2 = extra large
    grayscale: false,
    highContrast: false,
    underlineLinks: false,
    readableFont: false,
  });

  useEffect(() => {
    // Load settings
    const saved = localStorage.getItem('a11y-settings');
    if (saved) {
      setSettings(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    // Apply settings
    const root = document.documentElement;
    
    // Text Size
    root.classList.remove('text-size-lg', 'text-size-xl');
    if (settings.textSize === 1) root.classList.add('text-size-lg');
    if (settings.textSize === 2) root.classList.add('text-size-xl');

    // Grayscale
    if (settings.grayscale) root.classList.add('grayscale-mode');
    else root.classList.remove('grayscale-mode');

    // High Contrast
    if (settings.highContrast) root.classList.add('contrast-high');
    else root.classList.remove('contrast-high');

    // Readable Font
    if (settings.readableFont) root.classList.add('font-readable');
    else root.classList.remove('font-readable');

    // Underline Links
    if (settings.underlineLinks) root.classList.add('underline-links');
    else root.classList.remove('underline-links');

    localStorage.setItem('a11y-settings', JSON.stringify(settings));
  }, [settings]);

  const resetSettings = () => {
    setSettings({
      textSize: 0,
      grayscale: false,
      highContrast: false,
      underlineLinks: false,
      readableFont: false,
    });
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-4 left-4 z-40 p-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full shadow-lg transition-transform hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-zinc-950"
        aria-label={t('a11y.title')}
      >
        <Accessibility className="w-6 h-6" aria-hidden />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-20 left-4 z-50 w-72 bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden"
          >
            <div className="p-4 border-b border-zinc-100 dark:border-zinc-800 flex justify-between items-center bg-zinc-50 dark:bg-zinc-800/50">
              <h3 className="font-semibold text-zinc-900 dark:text-white flex items-center gap-2">
                <Accessibility className="w-5 h-5 text-indigo-600" />
                {t('a11y.title')}
              </h3>
              <button
                onClick={() => setIsOpen(false)}
                className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 rounded"
                aria-label={t('a11y.close')}
              >
                <X className="w-5 h-5" aria-hidden />
              </button>
            </div>

            <div className="p-4 space-y-4">
              {/* Text Size */}
              <div className="flex items-center justify-between">
                <span className="text-sm text-zinc-600 dark:text-zinc-300 flex items-center gap-2">
                  <Type className="w-4 h-4" />
                  {t('a11y.increaseText')}
                </span>
                <div className="flex bg-zinc-100 dark:bg-zinc-800 rounded-lg p-1" role="group" aria-label={t('a11y.increaseText')}>
                  <button
                    onClick={() => setSettings(s => ({ ...s, textSize: 0 }))}
                    className={`px-3 py-1 text-xs rounded-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${settings.textSize === 0 ? 'bg-white dark:bg-zinc-700 shadow-sm' : ''}`}
                    aria-pressed={settings.textSize === 0}
                    aria-label="Normal text size"
                  >
                    A
                  </button>
                  <button
                    onClick={() => setSettings(s => ({ ...s, textSize: 1 }))}
                    className={`px-3 py-1 text-sm rounded-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${settings.textSize === 1 ? 'bg-white dark:bg-zinc-700 shadow-sm' : ''}`}
                    aria-pressed={settings.textSize === 1}
                    aria-label="Large text size"
                  >
                    A+
                  </button>
                  <button
                    onClick={() => setSettings(s => ({ ...s, textSize: 2 }))}
                    className={`px-3 py-1 text-base rounded-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${settings.textSize === 2 ? 'bg-white dark:bg-zinc-700 shadow-sm' : ''}`}
                    aria-pressed={settings.textSize === 2}
                    aria-label="Extra large text size"
                  >
                    A++
                  </button>
                </div>
              </div>

              {/* Toggles */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setSettings(s => ({ ...s, grayscale: !s.grayscale }))}
                  className={`p-3 rounded-xl flex flex-col items-center gap-2 text-xs font-medium transition-colors border focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 ${
                    settings.grayscale 
                      ? 'bg-indigo-50 border-indigo-200 text-indigo-700 dark:bg-indigo-900/20 dark:border-indigo-800 dark:text-indigo-300' 
                      : 'bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400 hover:border-indigo-300'
                  }`}
                  aria-pressed={settings.grayscale}
                >
                  <Eye className="w-5 h-5" aria-hidden />
                  {t('a11y.grayscale')}
                </button>

                <button
                  onClick={() => setSettings(s => ({ ...s, highContrast: !s.highContrast }))}
                  className={`p-3 rounded-xl flex flex-col items-center gap-2 text-xs font-medium transition-colors border focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 ${
                    settings.highContrast
                      ? 'bg-indigo-50 border-indigo-200 text-indigo-700 dark:bg-indigo-900/20 dark:border-indigo-800 dark:text-indigo-300' 
                      : 'bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400 hover:border-indigo-300'
                  }`}
                  aria-pressed={settings.highContrast}
                >
                  <Sun className="w-5 h-5" aria-hidden />
                  {t('a11y.highContrast')}
                </button>

                <button
                  onClick={() => setSettings(s => ({ ...s, underlineLinks: !s.underlineLinks }))}
                  className={`p-3 rounded-xl flex flex-col items-center gap-2 text-xs font-medium transition-colors border focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 ${
                    settings.underlineLinks
                      ? 'bg-indigo-50 border-indigo-200 text-indigo-700 dark:bg-indigo-900/20 dark:border-indigo-800 dark:text-indigo-300' 
                      : 'bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400 hover:border-indigo-300'
                  }`}
                  aria-pressed={settings.underlineLinks}
                >
                  <Underline className="w-5 h-5" aria-hidden />
                  {t('a11y.underlineLinks')}
                </button>

                <button
                  onClick={() => setSettings(s => ({ ...s, readableFont: !s.readableFont }))}
                  className={`p-3 rounded-xl flex flex-col items-center gap-2 text-xs font-medium transition-colors border focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 ${
                    settings.readableFont
                      ? 'bg-indigo-50 border-indigo-200 text-indigo-700 dark:bg-indigo-900/20 dark:border-indigo-800 dark:text-indigo-300' 
                      : 'bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400 hover:border-indigo-300'
                  }`}
                  aria-pressed={settings.readableFont}
                >
                  <Type className="w-5 h-5" aria-hidden />
                  {t('a11y.readableFont')}
                </button>
              </div>

              <button
                onClick={resetSettings}
                className="w-full py-2 flex items-center justify-center gap-2 text-sm text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 rounded"
              >
                <RotateCcw className="w-4 h-4" aria-hidden />
                {t('a11y.reset')}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
