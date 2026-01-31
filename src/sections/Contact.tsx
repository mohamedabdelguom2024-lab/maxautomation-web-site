import { motion } from 'framer-motion';
import { Send, MessageCircle, Phone, Mail, MapPin, CheckCircle, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { isRTL } from '@/i18n';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

const contactMethods = [
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: '+249 123 456 789',
    href: 'https://wa.me/249123456789',
    color: 'bg-green-500/20 text-green-400',
  },
  {
    icon: Phone,
    label: 'Telegram',
    value: '@maxautomation',
    href: 'https://t.me/maxautomation',
    color: 'bg-sky-500/20 text-sky-400',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'hello@maxautomation.dev',
    href: 'mailto:hello@maxautomation.dev',
    color: 'bg-blue-500/20 text-blue-400',
  },
];

export default function Contact() {
  const { t, i18n } = useTranslation();
  const rtl = isRTL(i18n.language);

  const businessTypes = t('contact.form.businessTypes', { returnObjects: true }) as string[];

  const [formData, setFormData] = useState({
    name: '',
    businessType: '',
    email: '',
    problem: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [selectedBusinessType, setSelectedBusinessType] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Reset after showing success
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', businessType: '', email: '', problem: '' });
      setSelectedBusinessType('');
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section id="contact" className="relative py-20 md:py-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-neon-blue/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-neon-cyan/5 rounded-full blur-[100px]" />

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
            {t('contact.badge')}
          </motion.span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4" dir={rtl ? 'rtl' : 'ltr'}>
            {t('contact.title')} <span className="text-gradient">{t('contact.titleHighlight')}</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg" dir={rtl ? 'rtl' : 'ltr'}>
            {t('contact.description')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 max-w-6xl mx-auto">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: rtl ? 30 : -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <div className="glass rounded-2xl p-6 md:p-8">
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                  dir={rtl ? 'rtl' : 'ltr'}
                >
                  <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mb-4">
                    <CheckCircle className="w-8 h-8 text-green-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{t('contact.form.success.title')}</h3>
                  <p className="text-white/60">{t('contact.form.success.message')}</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" dir={rtl ? 'rtl' : 'ltr'}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-white/80">
                        {t('contact.form.name')}
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        placeholder={t('contact.form.namePlaceholder')}
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-neon-cyan focus:ring-neon-cyan/20"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-white/80">
                        {t('contact.form.email')}
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder={t('contact.form.emailPlaceholder')}
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-neon-cyan focus:ring-neon-cyan/20"
                      />
                    </div>
                  </div>

                  {/* Business Type */}
                  <div className="space-y-2">
                    <Label className="text-white/80">{t('contact.form.businessType')}</Label>
                    <div className={`flex flex-wrap gap-2 ${rtl ? 'flex-row-reverse' : ''}`}>
                      {businessTypes.map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => {
                            setSelectedBusinessType(type);
                            setFormData((prev) => ({ ...prev, businessType: type }));
                          }}
                          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                            selectedBusinessType === type
                              ? 'bg-gradient-to-r from-neon-cyan to-neon-blue text-white'
                              : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Problem Description */}
                  <div className="space-y-2">
                    <Label htmlFor="problem" className="text-white/80">
                      {t('contact.form.problem')}
                    </Label>
                    <Textarea
                      id="problem"
                      name="problem"
                      placeholder={t('contact.form.problemPlaceholder')}
                      value={formData.problem}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-neon-cyan focus:ring-neon-cyan/20 resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full btn-primary flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        {t('contact.form.sending')}
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        {t('contact.form.submit')}
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: rtl ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Direct Contact Methods */}
            <div className="glass rounded-2xl p-6" dir={rtl ? 'rtl' : 'ltr'}>
              <h3 className="text-lg font-bold text-white mb-4">{t('contact.directContact')}</h3>
              <div className="space-y-4">
                {contactMethods.map((method) => (
                  <motion.a
                    key={method.label}
                    href={method.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors group ${rtl ? 'flex-row-reverse' : ''}`}
                    whileHover={{ x: rtl ? -5 : 5 }}
                  >
                    <div className={`w-10 h-10 rounded-lg ${method.color} flex items-center justify-center`}>
                      <method.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm text-white/50">{method.label}</div>
                      <div className="text-white font-medium group-hover:text-neon-cyan transition-colors">
                        {method.value}
                      </div>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Location */}
            <div className="glass rounded-2xl p-6" dir={rtl ? 'rtl' : 'ltr'}>
              <h3 className="text-lg font-bold text-white mb-4">{t('contact.location.title')}</h3>
              <div className={`flex items-start gap-4 ${rtl ? 'flex-row-reverse' : ''}`}>
                <div className="w-10 h-10 rounded-lg bg-neon-cyan/20 text-neon-cyan flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-white font-medium">{t('contact.location.value')}</div>
                  <div className="text-sm text-white/50 mt-1">
                    {t('contact.location.description')}
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Response Badge */}
            <div className="glass rounded-2xl p-6 text-center" dir={rtl ? 'rtl' : 'ltr'}>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/10 rounded-full mb-3">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-sm text-green-400">{t('contact.availability.status')}</span>
              </div>
              <p className="text-white/60 text-sm">
                {t('contact.availability.responseTime')}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
