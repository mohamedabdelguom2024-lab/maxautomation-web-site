import { motion } from 'framer-motion';
import { Zap, Github, Linkedin, Twitter, MessageCircle, Heart } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { isRTL } from '@/i18n';

const socialLinks = [
  { name: 'GitHub', icon: Github, href: '#' },
  { name: 'LinkedIn', icon: Linkedin, href: '#' },
  { name: 'Twitter', icon: Twitter, href: '#' },
  { name: 'Telegram', icon: MessageCircle, href: '#' },
];

export default function Footer() {
  const { t, i18n } = useTranslation();
  const rtl = isRTL(i18n.language);

  const scrollToSection = (href: string) => {
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const serviceLinks = [
    { name: t('footer.services'), href: '#services' },
    { name: t('services.items.aiChatbots.title'), href: '#services' },
    { name: t('services.items.workflowAutomation.title'), href: '#services' },
    { name: t('services.items.systemIntegration.title'), href: '#services' },
  ];

  const companyLinks = [
    { name: t('header.nav.about'), href: '#about' },
    { name: t('header.nav.projects'), href: '#projects' },
    { name: t('header.nav.contact'), href: '#contact' },
  ];

  return (
    <footer className="relative pt-20 pb-8 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-neon-cyan/20 to-transparent" />

      <div className="section-padding relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
            dir={rtl ? 'rtl' : 'ltr'}
          >
            <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('#home'); }} className="flex items-center gap-2 mb-4">
              <div className="relative">
                <Zap className="w-6 h-6 text-neon-cyan" />
                <div className="absolute inset-0 bg-neon-cyan/30 blur-lg rounded-full" />
              </div>
              <span className="text-lg font-bold text-white">
                {t('header.logo')}<span className="text-neon-cyan">{t('header.logoSuffix')}</span>
              </span>
            </a>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              {t('footer.description')}
            </p>
            {/* Social Links */}
            <div className={`flex gap-3 ${rtl ? 'flex-row-reverse' : ''}`}>
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-white/50 hover:text-neon-cyan hover:bg-white/10 transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  title={social.name}
                >
                  <social.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            dir={rtl ? 'rtl' : 'ltr'}
          >
            <h4 className="text-white font-semibold mb-4">{t('footer.services')}</h4>
            <ul className="space-y-3">
              {serviceLinks.slice(1).map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                    className="text-white/50 hover:text-neon-cyan transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Company */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            dir={rtl ? 'rtl' : 'ltr'}
          >
            <h4 className="text-white font-semibold mb-4">{t('footer.company')}</h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                    className="text-white/50 hover:text-neon-cyan transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            dir={rtl ? 'rtl' : 'ltr'}
          >
            <h4 className="text-white font-semibold mb-4">{t('footer.newsletter.title')}</h4>
            <p className="text-white/50 text-sm mb-4">
              {t('footer.newsletter.description')}
            </p>
            <form className={`flex gap-2 ${rtl ? 'flex-row-reverse' : ''}`} onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder={t('footer.newsletter.placeholder')}
                className="flex-1 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-neon-cyan transition-colors"
              />
              <motion.button
                type="submit"
                className="px-4 py-2 bg-gradient-to-r from-neon-cyan to-neon-blue text-white text-sm font-medium rounded-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {t('footer.newsletter.button')}
              </motion.button>
            </form>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="pt-8 border-t border-white/5"
        >
          <div className={`flex flex-col sm:flex-row items-center justify-between gap-4 ${rtl ? 'sm:flex-row-reverse' : ''}`} dir={rtl ? 'rtl' : 'ltr'}>
            <p className="text-white/40 text-sm text-center sm:text-left">
              &copy; {new Date().getFullYear()} {t('header.logo')}{t('header.logoSuffix')}. {t('footer.copyright')}
            </p>
            <p className="text-white/40 text-sm flex items-center gap-1">
              {t('footer.builtWith')} <Heart className="w-4 h-4 text-red-400 fill-red-400" /> {t('footer.in')}
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
