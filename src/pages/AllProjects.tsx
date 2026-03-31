import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Link } from 'react-router-dom';

const PROJECT_IMAGES = [
  '/projects/etl.png',
  '/projects/dekeltours.png',
  '/projects/plasgad.png',
  '/projects/fattalgifts.png',
];

export default function AllProjects() {
  const { t, dir } = useLanguage();
  const ArrowIcon = dir === 'rtl' ? ArrowRight : ArrowLeft;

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
    <main className="min-h-screen bg-zinc-950 pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors mb-8 group"
          >
            <ArrowIcon size={20} className="group-hover:-translate-x-1 transition-transform" />
            {t('nav.home') || 'Back to Home'}
          </Link>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading font-bold text-4xl md:text-6xl mb-4 text-white"
          >
            {t('projects.allProjects') || 'All Projects'}
          </motion.h1>
          <p className="text-zinc-400 max-w-2xl text-lg">
            {t('projects.subtitle') || 'A collection of our best work across web, mobile, and design.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="group flex flex-col h-full"
            >
              <div className="relative overflow-hidden aspect-video mb-6 rounded-3xl border border-white/5 bg-zinc-900">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors z-10"></div>
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                
              </div>

              <div className="flex flex-col flex-grow">
                <span className="text-[var(--color-accent)] text-xs font-medium uppercase tracking-wider mb-2 block">
                  {project.category}
                </span>
                <h3 className="font-heading font-bold text-2xl mb-2 group-hover:text-[var(--color-accent)] transition-colors text-white">
                  {project.title}
                </h3>
                <p className="text-zinc-400 text-sm mb-4 leading-relaxed flex-grow">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tech.map((t, i) => (
                    <span key={i} className="text-xs font-medium px-2.5 py-1 rounded-full bg-zinc-900 text-zinc-500 border border-white/5">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
