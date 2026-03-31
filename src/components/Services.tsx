import { motion } from 'motion/react';
import { Code, Smartphone, Globe, Database, Layout, Terminal } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Services() {
  const { t } = useLanguage();

  const services = [
    {
      icon: <Globe className="w-6 h-6" />,
      title: t('services.webDev'),
      description: t('services.webDevDesc'),
      tech: ["React", "Next.js", "Vite"]
    },
    {
      icon: <Smartphone className="w-6 h-6" />,
      title: t('services.appDev'),
      description: t('services.appDevDesc'),
      tech: ["React Native", "Expo", "Swift"]
    },
    {
      icon: <Layout className="w-6 h-6" />,
      title: t('services.uiux'),
      description: t('services.uiuxDesc'),
      tech: ["Figma", "Adobe XD", "Motion"]
    },
    {
      icon: <Database className="w-6 h-6" />,
      title: t('services.backend'),
      description: t('services.backendDesc'),
      tech: ["Node.js", "PostgreSQL", "Redis"]
    },
    {
      icon: <Terminal className="w-6 h-6" />,
      title: t('services.devops'),
      description: t('services.devopsDesc'),
      tech: ["AWS", "Docker", "GitHub Actions"]
    },
    {
      icon: <Code className="w-6 h-6" />,
      title: t('services.consulting'),
      description: t('services.consultingDesc'),
      tech: ["Architecture", "Strategy", "Audits"]
    }
  ];

  return (
    <section id="services" className="py-24 bg-zinc-900/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading font-bold text-4xl md:text-5xl mb-4"
          >
            {t('services.title')}
          </motion.h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            {t('services.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-zinc-900/50 backdrop-blur-sm border border-white/5 p-8 rounded-3xl hover:bg-zinc-800/50 hover:border-white/10 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="mb-6 w-12 h-12 rounded-2xl bg-zinc-800 flex items-center justify-center text-[var(--color-accent)] group-hover:bg-[var(--color-accent)] group-hover:text-white transition-colors duration-300">
                {service.icon}
              </div>
              
              <h3 className="font-heading font-semibold text-xl mb-3 group-hover:text-white transition-colors">
                {service.title}
              </h3>
              
              <p className="text-zinc-400 mb-6 leading-relaxed text-sm">
                {service.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {service.tech.map((t, i) => (
                  <span key={i} className="text-xs font-medium px-3 py-1 rounded-full bg-white/5 text-zinc-400 border border-white/5">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
