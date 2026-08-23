import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, Cpu } from 'lucide-react';
import { navLinks, contactInfo } from '@/lib/data';
import { MButton, MA, easeOut } from '@/lib/motion';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    navLinks.forEach((link) => {
      const element = document.querySelector(link.href);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: easeOut }}
      className="fixed left-0 right-0 top-0 z-50"
    >
      <div className={`transition-all duration-500 ${scrolled ? 'glass-strong shadow-lg shadow-black/30' : 'bg-transparent'}`}>
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between lg:h-20">
            <MA
              href="#hero"
              className="group flex items-center gap-2.5"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="relative">
                <div className="absolute inset-0 bg-cyan-400/30 blur-md transition-all group-hover:bg-cyan-400/50" />
                <div className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-blue-500">
                  <Cpu className="h-5 w-5 text-navy-950" strokeWidth={2.5} />
                </div>
              </div>
              <span className="text-lg font-bold tracking-tight text-white">
                TechFix<span className="text-cyan-400">Pro</span>
              </span>
            </MA>

            <div className="hidden items-center gap-1 lg:flex">
              {navLinks.map((link) => (
                <MA
                  key={link.href}
                  href={link.href}
                  className={`relative rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                    activeSection === link.href.slice(1) ? 'text-cyan-300' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {link.label}
                  {activeSection === link.href.slice(1) && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-0.5 left-3 right-3 h-0.5 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
                      transition={{ duration: 0.3, ease: easeOut }}
                    />
                  )}
                </MA>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <MA href={`tel:${contactInfo.phone}`} className="hidden items-center gap-2 text-sm text-slate-300 transition-colors hover:text-cyan-300 sm:flex">
                <Phone className="h-4 w-4" />
                <span className="font-medium">{contactInfo.phone}</span>
              </MA>
              <MButton whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="hidden sm:block">
                <a href="#book" className="group relative overflow-hidden rounded-lg bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-2.5 text-sm font-semibold text-navy-950">
                  <span className="relative z-10">Book a Repair</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-300 to-blue-400 opacity-0 transition-opacity group-hover:opacity-100" />
                </a>
              </MButton>
              <button onClick={() => setMenuOpen(!menuOpen)} className="p-2 text-slate-200 transition-colors hover:text-cyan-300 lg:hidden" aria-label="Toggle menu">
                {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: easeOut }} className="overflow-hidden border-t border-cyan-400/10 glass-strong lg:hidden">
              <div className="space-y-1 px-4 py-4">
                {navLinks.map((link, index) => (
                  <motion.a key={link.href} href={link.href} onClick={() => setMenuOpen(false)} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.05 }} className="block rounded-lg px-4 py-3 font-medium text-slate-300 transition-colors hover:bg-cyan-400/10 hover:text-cyan-300">
                    {link.label}
                  </motion.a>
                ))}
                <motion.a href="#book" onClick={() => setMenuOpen(false)} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: navLinks.length * 0.05 }} className="mt-3 block rounded-lg bg-gradient-to-r from-cyan-400 to-blue-500 px-4 py-3 text-center font-semibold text-navy-950">
                  Book a Repair
                </motion.a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
