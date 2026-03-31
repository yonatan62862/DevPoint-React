import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { Award, Users, CheckCircle } from 'lucide-react';

export default function About() {
  const { t } = useLanguage();

  const stats = [
    { icon: Award, value: '10+', label: t('about.stat1') },
    { icon: CheckCircle, value: '50+', label: t('about.stat2') },
    { icon: Users, value: '100%', label: t('about.stat3') },
  ];

  return (
    <section id="about" className="py-24 bg-zinc-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-zinc-800/20 to-transparent pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-heading font-bold text-4xl md:text-5xl mb-6 text-white">
              {t('about.title')}
            </h2>
            <h3 className="font-sans text-xl text-[var(--color-accent)] mb-6 font-medium">
              {t('about.subtitle')}
            </h3>
            <div className="space-y-6 text-zinc-400 leading-relaxed">
              <p>{t('about.p1')}</p>
              <p>{t('about.p2')}</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-12 border-t border-white/10 pt-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center lg:text-right">
                  <stat.icon className="w-8 h-8 text-[var(--color-accent)] mb-3 mx-auto lg:mx-0" />
                  <div className="font-heading font-bold text-3xl text-white mb-1">{stat.value}</div>
                  <div className="text-sm text-zinc-500 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Image/Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square rounded-2xl overflow-hidden relative z-10 border border-white/10 shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop" 
                alt="Team working together" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -bottom-10 -right-10 w-2/3 h-2/3 bg-[var(--color-accent)]/20 rounded-full blur-3xl -z-10"></div>
            <div className="absolute -top-10 -left-10 w-1/2 h-1/2 bg-blue-500/20 rounded-full blur-3xl -z-10"></div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
