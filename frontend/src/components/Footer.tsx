import { motion } from 'motion/react';
import {
  Cpu,
  Phone,
  Mail,
  MapPin,
  Clock,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  ArrowUp,
} from 'lucide-react';
import { contactInfo, services } from '@/lib/data';
import { staggerContainer, fadeUp } from '@/lib/motion';

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-teal-300/20 bg-[#18323a] text-white">
      <div className="absolute inset-0 grid-bg opacity-10 mix-blend-screen" />

      <motion.div
        variants={staggerContainer(0.06)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-40px' }}
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand + contact */}
          <motion.div variants={fadeUp} className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center">
                <Cpu className="w-5 h-5 text-navy-950" strokeWidth={2.5} />
              </div>
              <span className="text-lg font-bold text-[#f5fffc] tracking-tight">
                TechFix<span className="text-teal-300">Pro</span>
              </span>
            </div>
            <p className="text-sm text-[#b8f3df] leading-relaxed mb-5">
              Professional computer and laptop repair you can trust. Same-day diagnosis,
              genuine parts, 90-day warranty.
            </p>
            <div className="flex items-center gap-2">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ y: -3 }}
                  aria-label={social.label}
                  className="w-9 h-9 rounded-lg bg-white/10 border border-teal-200/20 flex items-center justify-center text-[#b8f3df] hover:text-white hover:border-teal-200/50 transition-colors"
                >
                  <social.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Services */}
          <motion.div variants={fadeUp}>
            <h4 className="text-sm font-semibold text-[#f5fffc] uppercase tracking-wider mb-4">
              Services
            </h4>
            <ul className="space-y-2.5">
              {services.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-sm text-[#b8f3df] hover:text-white transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div variants={fadeUp}>
            <h4 className="text-sm font-semibold text-[#f5fffc] uppercase tracking-wider mb-4">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                <a
                  href={`tel:${contactInfo.phone}`}
                  className="text-sm text-[#b8f3df] hover:text-white transition-colors"
                >
                  {contactInfo.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="text-sm text-[#b8f3df] hover:text-white transition-colors"
                >
                  {contactInfo.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                <span className="text-sm text-[#b8f3df] leading-relaxed">
                  {contactInfo.address}
                </span>
              </li>
            </ul>
          </motion.div>

          {/* Hours */}
          <motion.div variants={fadeUp}>
            <h4 className="text-sm font-semibold text-[#f5fffc] uppercase tracking-wider mb-4">
              Opening Hours
            </h4>
            <ul className="space-y-3">
              {contactInfo.hours.map((entry) => (
                <li key={entry.day} className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                  <div>
                    <div className="text-sm font-medium text-[#b8f3df]">{entry.day}</div>
                    <div className="text-xs text-[#a9c8c0]">{entry.time}</div>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-cyan-400/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#a9c8c0]">
            &copy; {new Date().getFullYear()} TechFixPro. All rights reserved.
          </p>
          <motion.a
            href="#hero"
            whileHover={{ y: -3 }}
            className="flex items-center gap-2 text-xs text-[#b8f3df] hover:text-white transition-colors"
          >
            Back to top
            <div className="w-8 h-8 rounded-lg bg-white/10 border border-teal-200/20 flex items-center justify-center">
              <ArrowUp className="w-4 h-4" />
            </div>
          </motion.a>
        </div>
      </motion.div>
    </footer>
  );
}
