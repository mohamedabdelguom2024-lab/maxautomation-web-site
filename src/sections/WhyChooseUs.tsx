import { motion } from 'framer-motion';
import { Target, MapPin, Wallet, Clock, Shield, Headphones } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { isRTL } from '@/i18n';

const benefits = [
  {
    key: 'tailored',
    icon: Target,
    color: 'from-cyan-500 to-blue-500',
  },
  {
    key: 'local',
    icon: MapPin,
    color: 'from-blue-500 to-indigo-500',
  },
  {
    key: 'costEffective',
    icon: Wallet,
    color: 'from-indigo-500 to-purple-500',
  },
  {
    key: 'fastDelivery',
    icon: Clock,
    color: 'from-purple-500 to-pink-500',
  },
  {
    key: 'reliable',
    icon: Shield,
    color: 'from-pink-500 to-rose-500',
  },
  {
    key: 'support',
    icon: Headphones,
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
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  },
};

export default function WhyChooseUs() {
  const { t, i18n } = useTranslation();
  const rtl = isRTL(i18n.language);

  return (
    <section id="about" className="relative py-20 md:py-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-neon-blue/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-neon-cyan/5 rounded-full blur-[100px]" />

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
            {t('whyChooseUs.badge')}
          </motion.span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4" dir={rtl ? 'rtl' : 'ltr'}>
            {t('whyChooseUs.title')} <span className="text-gradient">{t('whyChooseUs.titleHighlight')}</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg" dir={rtl ? 'rtl' : 'ltr'}>
            {t('whyChooseUs.description')}
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.key}
              variants={itemVariants}
              className="group relative"
            >
              <div className="relative h-full glass rounded-2xl p-6 md:p-8 transition-all duration-500 hover-lift overflow-hidden">
                {/* Gradient Background on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${benefit.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                
                {/* Border Glow */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/10 to-transparent" />
                </div>

                {/* Content */}
                <div className="relative z-10" dir={rtl ? 'rtl' : 'ltr'}>
                  {/* Icon */}
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${benefit.color} p-0.5 mb-5`}>
                    <div className="w-full h-full rounded-xl bg-charcoal flex items-center justify-center">
                      <benefit.icon className="w-5 h-5 text-white" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-white mb-3 group-hover:text-neon-cyan transition-colors">
                    {t(`whyChooseUs.benefits.${benefit.key}.title`)}
                  </h3>

                  {/* Description */}
                  <p className="text-white/60 leading-relaxed text-sm">
                    {t(`whyChooseUs.benefits.${benefit.key}.description`)}
                  </p>
                </div>

                {/* Number Badge */}
                <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">
                  <span className="text-xs font-medium text-white/30">0{index + 1}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 glass rounded-2xl p-8"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '50+', label: t('whyChooseUs.stats.projects') },
              { value: '30+', label: t('whyChooseUs.stats.clients') },
              { value: '2+', label: t('whyChooseUs.stats.experience') },
              { value: '100%', label: t('whyChooseUs.stats.satisfaction') },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-gradient mb-2">{stat.value}</div>
                <div className="text-sm text-white/50">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
