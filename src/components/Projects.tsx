import { motion } from 'motion/react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Link } from 'react-router-dom';

const PROJECT_IMAGES = [
  '/projects/etl.png',
  '/projects/dekeltours.png',
  '/projects/plasgad.png',
  '/projects/fattalgifts.png',
];

export default function Projects() {
  const { t, dir } = useLanguage();
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  const projects = [
    {
      title: t('projects.p1.title'),
      category: t('projects.p1.cat'),
      image: PROJECT_IMAGES[0],
      description: t('projects.p1.desc'),
      tech: ['WordPress', 'WooCommerce', 'Responsive'],
    },
    {
      title: t('projects.p2.title'),
      category: t('projects.p2.cat'),
      image: PROJECT_IMAGES[1],
      description: t('projects.p2.desc'),
      tech: ['Web Design', 'CMS', 'SEO'],
    },
    {
      title: t('projects.p3.title'),
      category: t('projects.p3.cat'),
      image: PROJECT_IMAGES[2],
      description: t('projects.p3.desc'),
      tech: ['Corporate', 'Multilingual', 'Catalogue'],
    },
    {
      title: t('projects.p4.title'),
      category: t('projects.p4.cat'),
      image: PROJECT_IMAGES[3],
      description: t('projects.p4.desc'),
      tech: ['E‑commerce', 'UX', 'Mobile'],
    },
  ];

  return (
    <section id="work" className="py-24 bg-zinc-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div>
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="font-heading font-bold text-4xl md:text-5xl mb-2"
            >
              {t('projects.title')}
            </motion.h2>
            <p className="text-zinc-400">{t('projects.subtitle')}</p>
          </div>
          <Link 
            to="/projects"
            className="hidden md:flex items-center gap-2 text-[var(--color-accent)] font-medium text-sm mt-4 md:mt-0 hover:text-white transition-colors group"
          >
            {t('projects.viewAll')} <ArrowIcon size={16} className={`${dir === 'rtl' ? 'rotate-180' : ''} group-hover:translate-x-1 transition-transform`} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="relative overflow-hidden aspect-video mb-6 rounded-3xl border border-white/5 bg-zinc-900">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors z-10" aria-hidden />
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[var(--color-accent)] text-xs font-medium uppercase tracking-wider mb-2 block">
                    {project.category}
                  </span>
                  <h3 className="font-heading font-bold text-2xl mb-2 group-hover:text-[var(--color-accent)] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-zinc-400 text-sm max-w-md mb-4 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2 mt-2">
                {project.tech.map((t, i) => (
                  <span key={i} className="text-xs font-medium px-2.5 py-1 rounded-full bg-zinc-900 text-zinc-500 border border-white/5">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 md:hidden text-center">
          <Link to="/projects" className="inline-flex items-center gap-2 text-[var(--color-accent)] font-medium text-sm group">
            {t('projects.viewAll')} <ArrowIcon size={16} className={`${dir === 'rtl' ? 'rotate-180' : ''} group-hover:translate-x-1 transition-transform`} />
          </Link>
        </div>
      </div>
    </section>
  );
}
