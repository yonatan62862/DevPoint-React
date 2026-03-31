import { motion } from 'motion/react';
import { Code2, Server, Smartphone, Cloud, Database, Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function TechStack() {
  const { t } = useLanguage();

  const categories = [
    {
      title: t('tech.frontend'),
      icon: <Globe className="w-6 h-6" />,
      skills: ["React", "Next.js", "WordPress", "Elementor", "TypeScript", "Tailwind CSS"]
    },
    {
      title: t('tech.backend'),
      icon: <Server className="w-6 h-6" />,
      skills: ["Node.js", "Python", "Go", "GraphQL", "REST API", "NestJS"]
    },
    {
      title: t('tech.mobile'),
      icon: <Smartphone className="w-6 h-6" />,
      skills: ["React Native", "Expo", "Swift", "Kotlin", "Flutter"]
    },
    {
      title: t('tech.devops'),
      icon: <Cloud className="w-6 h-6" />,
      skills: ["AWS", "Docker", "Kubernetes", "CI/CD", "PostgreSQL", "Redis"]
    }
  ];

  return (
    <section id="tech" className="py-24 bg-zinc-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading font-bold text-4xl md:text-5xl mb-4"
          >
            {t('tech.title')}
          </motion.h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            {t('tech.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-zinc-900/50 backdrop-blur-sm border border-white/5 p-6 rounded-3xl hover:bg-zinc-800/50 transition-colors"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-[var(--color-accent)]/10 text-[var(--color-accent)] rounded-lg">
                  {category.icon}
                </div>
                <h3 className="font-heading font-semibold text-lg">{category.title}</h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <span 
                    key={i} 
                    className="px-3 py-1.5 bg-zinc-950 border border-white/5 rounded-lg text-sm text-zinc-400 hover:text-white hover:border-white/10 transition-colors cursor-default"
                  >
                    {skill}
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
