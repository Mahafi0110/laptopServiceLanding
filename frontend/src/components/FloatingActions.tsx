import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CalendarDays, MessageCircle, Phone, Plus, X } from 'lucide-react';
import { contactInfo } from '@/lib/data';

const actions = [
  { label: 'Book a repair', href: '#book', icon: CalendarDays, className: 'bg-teal-600 text-[#ffffff]' },
  { label: 'Call TechFixPro', href: `tel:${contactInfo.phone}`, icon: Phone, className: 'bg-sky-600 text-[#ffffff]' },
  { label: 'Message on WhatsApp', href: `https://wa.me/${contactInfo.whatsapp}`, icon: MessageCircle, className: 'bg-emerald-600 text-[#ffffff]' },
];

export default function FloatingActions() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed right-5 bottom-5 z-50 flex flex-col items-end gap-3 sm:right-8 sm:bottom-8">
      <AnimatePresence>
        {open && actions.map((action, index) => {
          const Icon = action.icon;
          return (
            <motion.a
              key={action.label}
              href={action.href}
              target={action.href.startsWith('https://') ? '_blank' : undefined}
              rel={action.href.startsWith('https://') ? 'noreferrer' : undefined}
              aria-label={action.label}
              title={action.label}
              initial={{ opacity: 0, scale: 0.7, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.7, y: 16 }}
              transition={{ delay: (actions.length - index - 1) * 0.05 }}
              className={`flex h-12 w-12 items-center justify-center rounded-full shadow-lg shadow-slate-900/15 transition-transform hover:scale-105 ${action.className}`}
            >
              <Icon className="h-5 w-5" />
            </motion.a>
          );
        })}
      </AnimatePresence>
      <motion.button
        type="button"
        onClick={() => setOpen((current) => !current)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label={open ? 'Close quick actions' : 'Open quick actions'}
        aria-expanded={open}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#18323a] text-[#ffffff] shadow-xl shadow-slate-900/20"
      >
        {open ? <X className="h-6 w-6" /> : <Plus className="h-6 w-6" />}
      </motion.button>
    </div>
  );
}