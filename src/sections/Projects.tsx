import { motion } from 'framer-motion';
import { ExternalLink, Play, Github, MessageCircle, Bot, Workflow, Database, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { isRTL } from '@/i18n';

const projects = [
  {
    id: 1,
    key: 'facebookBot',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
    tags: [
      { name: 'n8n', icon: Workflow, color: 'bg-orange-500/20 text-orange-400' },
      { name: 'Facebook API', icon: MessageCircle, color: 'bg-blue-500/20 text-blue-400' },
      { name: 'Gemini AI', icon: Sparkles, color: 'bg-purple-500/20 text-purple-400' },
    ],
    demoUrl: '#',
    caseStudyUrl: '#',
    stats: { users: '10K+', responseTime: '<2s', satisfaction: '95%' },
  },
  {
    id: 2,
    key: 'leadQualification',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    tags: [
      { name: 'n8n', icon: Workflow, color: 'bg-orange-500/20 text-orange-400' },
      { name: 'WhatsApp API', icon: MessageCircle, color: 'bg-green-500/20 text-green-400' },
      { name: 'OpenAI', icon: Bot, color: 'bg-emerald-500/20 text-emerald-400' },
    ],
    demoUrl: '#',
    caseStudyUrl: '#',
    stats: { users: '5K+', responseTime: '<3s', satisfaction: '92%' },
  },
  {
    id: 3,
    key: 'ecommerce',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80',
    tags: [
      { name: 'n8n', icon: Workflow, color: 'bg-orange-500/20 text-orange-400' },
      { name: 'Shopify', icon: Database, color: 'bg-green-500/20 text-green-400' },
      { name: 'Google Sheets', icon: Database, color: 'bg-blue-500/20 text-blue-400' },
    ],
    demoUrl: '#',
    caseStudyUrl: '#',
    stats: { users: '15K+', responseTime: '<1s', satisfaction: '98%' },
  },
  {
    id: 4,
    key: 'telegramBot',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80',
    tags: [
      { name: 'n8n', icon: Workflow, color: 'bg-orange-500/20 text-orange-400' },
      { name: 'Telegram API', icon: MessageCircle, color: 'bg-sky-500/20 text-sky-400' },
      { name: 'Gemini AI', icon: Sparkles, color: 'bg-purple-500/20 text-purple-400' },
    ],
    demoUrl: '#',
    caseStudyUrl: '#',
    stats: { users: '8K+', responseTime: '<2s', satisfaction: '94%' },
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  },
};

export default function Projects() {
  const { t, i18n } = useTranslation();
  const rtl = isRTL(i18n.language);
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  return (
    <section id="projects" className="relative py-20 md:py-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-neon-cyan/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-neon-blue/5 rounded-full blur-[100px]" />

      <div className="section-padding relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 mb-4 text-sm font-medium text-neon-cyan bg-neon-cyan/10 rounded-full border border-neon-cyan/20"
          >
            {t('projects.badge')}
          </motion.span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4" dir={rtl ? 'rtl' : 'ltr'}>
            {t('projects.title')} <span className="text-gradient">{t('projects.titleHighlight')}</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg" dir={rtl ? 'rtl' : 'ltr'}>
            {t('projects.description')}
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              className="group relative"
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <div className="relative h-full glass rounded-2xl overflow-hidden transition-all duration-500 hover-lift">
                {/* Image */}
                <div className="relative h-48 sm:h-56 overflow-hidden">
                  <motion.img
                    src={project.image}
                    alt={t(`projects.items.${project.key}.title`)}
                    className="w-full h-full object-cover"
                    animate={{
                      scale: hoveredProject === project.id ? 1.05 : 1,
                    }}
                    transition={{ duration: 0.5 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/50 to-transparent" />
                  
                  {/* Stats Overlay */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: hoveredProject === project.id ? 1 : 0, y: hoveredProject === project.id ? 0 : 20 }}
                    transition={{ duration: 0.3 }}
                    className="absolute bottom-4 left-4 right-4 flex justify-between"
                  >
                    <div className="text-center">
                      <div className="text-lg font-bold text-white">{project.stats.users}</div>
                      <div className="text-xs text-white/50">{t('projects.stats.users')}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-white">{project.stats.responseTime}</div>
                      <div className="text-xs text-white/50">{t('projects.stats.responseTime')}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-white">{project.stats.satisfaction}</div>
                      <div className="text-xs text-white/50">{t('projects.stats.satisfaction')}</div>
                    </div>
                  </motion.div>
                </div>

                {/* Content */}
                <div className="p-6" dir={rtl ? 'rtl' : 'ltr'}>
                  {/* Tags */}
                  <div className={`flex flex-wrap gap-2 mb-4 ${rtl ? 'flex-row-reverse' : ''}`}>
                    {project.tags.map((tag) => (
                      <span
                        key={tag.name}
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${tag.color}`}
                      >
                        <tag.icon className="w-3 h-3" />
                        {tag.name}
                      </span>
                    ))}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-neon-cyan transition-colors">
                    {t(`projects.items.${project.key}.title`)}
                  </h3>

                  {/* Description */}
                  <p className="text-white/60 mb-4 leading-relaxed text-sm">
                    {t(`projects.items.${project.key}.description`)}
                  </p>

                  {/* Features */}
                  <ul className="space-y-1.5 mb-6">
                    {(t(`projects.items.${project.key}.features`, { returnObjects: true }) as string[]).map((feature: string) => (
                      <li key={feature} className={`flex items-center gap-2 text-sm text-white/50 ${rtl ? 'flex-row-reverse' : ''}`}>
                        <div className="w-1 h-1 rounded-full bg-neon-cyan" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Actions */}
                  <div className={`flex gap-3 ${rtl ? 'flex-row-reverse' : ''}`}>
                    <motion.button
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-neon-cyan to-neon-blue text-white text-sm font-medium rounded-lg"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Play className="w-4 h-4" />
                      {t('projects.actions.demo')}
                    </motion.button>
                    <motion.button
                      className="flex items-center justify-center gap-2 px-4 py-2.5 border border-white/20 text-white text-sm font-medium rounded-lg hover:bg-white/5 transition-colors"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <ExternalLink className="w-4 h-4" />
                      {t('projects.actions.caseStudy')}
                    </motion.button>
                  </div>
                </div>

                {/* Glow Effect */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/5 to-neon-blue/5 rounded-2xl" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <motion.button
            className="inline-flex items-center gap-2 px-6 py-3 border border-white/20 text-white font-medium rounded-lg hover:bg-white/5 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Github className="w-5 h-5" />
            {t('projects.viewAll')}
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
