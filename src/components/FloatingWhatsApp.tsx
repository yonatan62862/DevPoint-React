import { motion } from 'motion/react';
import WhatsAppIcon from './WhatsAppIcon';
import { useLanguage } from '../context/LanguageContext';

export default function FloatingWhatsApp() {
  const { t } = useLanguage();

  return (
    <motion.a
      href={`https://wa.me/972524256976?text=${encodeURIComponent(t('hero.whatsappDefaultMessage'))}`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring" }}
      className="fixed bottom-20 left-4 z-30 p-3 bg-[#25D366] text-white rounded-full shadow-lg hover:bg-[#128C7E] transition-colors hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
      aria-label={t('hero.whatsapp')}
    >
      <WhatsAppIcon className="w-6 h-6 fill-current" />
    </motion.a>
  );
}
