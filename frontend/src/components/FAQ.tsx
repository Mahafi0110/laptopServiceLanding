import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, HelpCircle } from 'lucide-react';
import { faqs } from '@/lib/data';
import { fadeUp, staggerContainer, easeOut } from '@/lib/motion';
import SectionHeading from './SectionHeading';

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>(faqs[0].id);

  return (
    <section id="faq" className="relative section-pad">
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-cyan-400/5 blur-[120px]" />

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="FAQ"
          title="Frequently Asked"
          highlight="Questions"
          description="Everything you need to know before bringing your device in. Still have questions? Call us — we're happy to help."
        />

        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="mt-12 space-y-3"
        >
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <motion.div
                key={faq.id}
                variants={fadeUp}
                className={`rounded-xl border transition-colors overflow-hidden ${
                  isOpen
                    ? 'glass-strong border-cyan-400/30'
                    : 'glass border-cyan-400/10 hover:border-cyan-400/20'
                }`}
              >
                <button
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="w-full flex items-center gap-4 p-5 text-left"
                >
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? 'bg-gradient-to-br from-cyan-400 to-blue-500'
                        : 'bg-navy-800 border border-cyan-400/15'
                    }`}
                  >
                    <HelpCircle
                      className={`w-4 h-4 ${isOpen ? 'text-navy-950' : 'text-cyan-400'}`}
                      strokeWidth={1.5}
                    />
                  </div>
                  <span className="flex-1 text-sm sm:text-base font-semibold text-white">
                    {faq.question}
                  </span>
                  <div className="shrink-0">
                    {isOpen ? (
                      <Minus className="w-5 h-5 text-cyan-400" />
                    ) : (
                      <Plus className="w-5 h-5 text-slate-400" />
                    )}
                  </div>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: easeOut }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 pl-[4.5rem]">
                        <p className="text-sm text-slate-400 leading-relaxed">{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
