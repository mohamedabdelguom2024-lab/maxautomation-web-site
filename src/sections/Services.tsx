import { motion } from 'framer-motion';
import { Bot, Workflow, LayoutDashboard, MessageSquare, Database, Code2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { isRTL } from '@/i18n';

const services = [
  {
    key: 'aiChatbots',
    icon: Bot,
    color: 'from-cyan-500 to-blue-500',
  },
  {
    key: 'workflowAutomation',
    icon: Workflow,
    color: 'from-blue-500 to-indigo-500',
  },
  {
    key: 'systemIntegration',
    icon: LayoutDashboard,
    color: 'from-indigo-500 to-purple-500',
  },
  {
    key: 'messengerBots',
    icon: MessageSquare,
    color: 'from-purple-500 to-pink-500',
  },
  {
    key: 'dataAutomation',
    icon: Database,
    color: 'from-pink-500 to-rose-500',
  },
  {
    key: 'customSolutions',
    icon: Code2,
    color: 'from-rose-500 to-orange-500',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  },
};

export default function Services() {
  const { t, i18n } = useTranslation();
  const rtl = isRTL(i18n.language);

  return (
    <section id="services" className="relative py-20 md:py-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute top-1/3 right-0 w-72 h-72 bg-neon-blue/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/3 left-0 w-64 h-64 bg-neon-cyan/5 rounded-full blur-[100px]" />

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
            {t('services.badge')}
          </motion.span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4" dir={rtl ? 'rtl' : 'ltr'}>
            {t('services.title')} <span className="text-gradient">{t('services.titleHighlight')}</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg" dir={rtl ? 'rtl' : 'ltr'}>
            {t('services.description')}
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.key}
              variants={itemVariants}
              className="group relative"
            >
              <div className="relative h-full glass rounded-2xl p-6 md:p-8 transition-all duration-500 hover-lift overflow-hidden">
                {/* Gradient Background on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                
                {/* Glow Effect */}
                <div className="absolute -inset-px bg-gradient-to-br from-white/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Content */}
                <div className="relative z-10" dir={rtl ? 'rtl' : 'ltr'}>
                  {/* Icon */}
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} p-0.5 mb-6`}>
                    <div className="w-full h-full rounded-xl bg-charcoal flex items-center justify-center">
                      <service.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-neon-cyan transition-colors">
                    {t(`services.items.${service.key}.title`)}
                  </h3>

                  {/* Description */}
                  <p className="text-white/60 mb-6 leading-relaxed">
                    {t(`services.items.${service.key}.description`)}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2">
                    {(t(`services.items.${service.key}.features`, { returnObjects: true }) as string[]).map((feature: string) => (
                      <li key={feature} className={`flex items-center gap-2 text-sm text-white/50 ${rtl ? 'flex-row-reverse' : ''}`}>
                        <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.color}`} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Corner Decoration */}
                <div className="absolute top-0 right-0 w-20 h-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className={`absolute top-4 right-4 w-2 h-2 rounded-full bg-gradient-to-r ${service.color}`} />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
