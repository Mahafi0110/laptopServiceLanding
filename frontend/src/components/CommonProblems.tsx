import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, CheckCircle2, Lightbulb } from 'lucide-react';
import { problems, solutions } from '@/lib/data';
import { fadeUp, staggerContainer, easeOut } from '@/lib/motion';
import SectionHeading from './SectionHeading';

export default function CommonProblems() {
  const [selectedId, setSelectedId] = useState(problems[0].id);
  const selectedProblem = problems.find((p) => p.id === selectedId)!;
  const solution = solutions.find((s) => s.id === selectedProblem.solutionId)!;

  return (
    <section id="problems" className="relative section-pad">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-blue-500/5 blur-[120px]" />
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-cyan-400/5 blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Common Problems"
          title="What's Wrong With"
          highlight="Your Device?"
          description="Select your issue and see exactly how we'll fix it. Every problem has a proven solution — tap one to explore."
        />

        <div className="mt-14 grid lg:grid-cols-2 gap-8">
          {/* Left: Problem list */}
          <motion.div
            variants={staggerContainer(0.06)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="space-y-3"
          >
            {problems.map((problem) => {
              const isActive = problem.id === selectedId;
              return (
                <motion.button
                  key={problem.id}
                  variants={fadeUp}
                  onClick={() => setSelectedId(problem.id)}
                  whileHover={{ x: 4 }}
                  className={`w-full text-left flex items-center gap-4 p-4 rounded-xl border transition-all duration-300 ${
                    isActive
                      ? 'glass-strong border-cyan-400/50 glow-cyan'
                      : 'glass border-cyan-400/10 hover:border-cyan-400/30'
                  }`}
                >
                  <div
                    className={`w-11 h-11 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                      isActive
                        ? 'bg-gradient-to-br from-cyan-400 to-blue-500'
                        : 'bg-navy-800 border border-cyan-400/15'
                    }`}
                  >
                    <problem.icon
                      className={`w-5 h-5 ${isActive ? 'text-navy-950' : 'text-cyan-400'}`}
                      strokeWidth={1.5}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3
                      className={`font-semibold transition-colors ${
                        isActive ? 'text-white' : 'text-slate-200'
                      }`}
                    >
                      {problem.title}
                    </h3>
                    <p className="text-sm text-slate-400 truncate">{problem.symptom}</p>
                  </div>
                  <ArrowRight
                    className={`w-5 h-5 shrink-0 transition-all ${
                      isActive
                        ? 'text-cyan-400 translate-x-0 opacity-100'
                        : 'text-slate-600 -translate-x-2 opacity-0'
                    }`}
                  />
                </motion.button>
              );
            })}
          </motion.div>

          {/* Right: Solution detail */}
          <div className="lg:sticky lg:top-24 h-fit">
            <AnimatePresence mode="wait">
              <motion.div
                key={solution.id}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.4, ease: easeOut }}
                className="relative rounded-2xl glass-strong border border-cyan-400/20 p-6 sm:p-8 overflow-hidden"
              >
                <div className="absolute -top-20 -right-20 w-40 h-40 bg-cyan-400/10 blur-3xl rounded-full" />

                <div className="relative">
                  <div className="flex items-center gap-2 mb-4">
                    <Lightbulb className="w-5 h-5 text-cyan-400" />
                    <span className="text-xs font-semibold text-cyan-300 uppercase tracking-wider">
                      Our Solution
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-3">{solution.title}</h3>
                  <p className="text-slate-300 leading-relaxed mb-6">{solution.description}</p>

                  <div className="space-y-3">
                    {solution.steps.map((step, i) => (
                      <motion.div
                        key={step}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 + i * 0.1, ease: easeOut }}
                        className="flex items-center gap-3"
                      >
                        <div className="flex items-center justify-center w-7 h-7 rounded-full bg-cyan-400/10 border border-cyan-400/30 shrink-0">
                          <span className="text-xs font-mono font-bold text-cyan-400">{i + 1}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-cyan-400/60" />
                          <span className="text-sm text-slate-200">{step}</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  <motion.a
                    href="#book"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="mt-7 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-cyan-400 to-blue-500 text-navy-950 text-sm font-semibold"
                  >
                    Get This Fixed
                    <ArrowRight className="w-4 h-4" />
                  </motion.a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
