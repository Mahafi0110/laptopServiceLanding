import { motion } from 'motion/react';
import { processSteps } from '@/lib/data';
import { fadeUp, staggerContainer, easeOut } from '@/lib/motion';
import SectionHeading from './SectionHeading';

export default function Process() {
  return (
    <section id="process" className="relative section-pad">
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="How It Works"
          title="Simple Process,"
          highlight="Real Results"
          description="Four straightforward steps from broken to working. No jargon, no runaround — just a clear path to getting your device back."
        />

        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-16 relative"
        >
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-16 left-0 right-0 h-px">
            <div className="h-full bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {processSteps.map((step, i) => (
              <motion.div
                key={step.id}
                variants={fadeUp}
                className="relative"
              >
                {/* Node */}
                <div className="relative flex flex-col items-center text-center">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-navy-800 to-navy-700 border border-cyan-400/30 flex items-center justify-center mb-5 z-10"
                  >
                    <div className="absolute inset-0 rounded-2xl bg-cyan-400/10 blur-md" />
                    <step.icon className="relative w-7 h-7 text-cyan-400" strokeWidth={1.5} />

                    {/* Step number */}
                    <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-[10px] font-bold text-navy-950 font-mono">
                      {step.step}
                    </div>
                  </motion.div>

                  <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{step.description}</p>
                </div>

                {/* Arrow between steps (desktop) */}
                {i < processSteps.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.12, ease: easeOut }}
                    className="hidden lg:block absolute top-8 -right-3 z-20"
                  >
                    <div className="w-2 h-2 rounded-full bg-cyan-400 pulse-dot" />
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
