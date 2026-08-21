import { useRef, useEffect, useState } from 'react';
import { motion, useInView, useMotionValue, animate } from 'motion/react';
import { whyUs, counters } from '@/lib/data';
import { fadeUp, staggerContainer, easeOut } from '@/lib/motion';
import SectionHeading from './SectionHeading';

function Counter({
  value,
  suffix,
  label,
  icon: Icon,
}: {
  value: number;
  suffix: string;
  label: string;
  icon: typeof counters[0]['icon'];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  const count = useMotionValue(0);
  const [display, setDisplay] = useState('0');

  useEffect(() => {
    if (!inView) return;
    const controls = animate(count, value, {
      duration: 2,
      ease: easeOut,
      onUpdate: (latest) => {
        setDisplay(Math.round(latest).toLocaleString());
      },
    });
    return () => controls.stop();
  }, [inView, count, value]);

  return (
    <div ref={ref} className="text-center">
      <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-navy-800 border border-cyan-400/20 mb-3">
        <Icon className="w-6 h-6 text-cyan-400" strokeWidth={1.5} />
      </div>
      <div className="text-3xl sm:text-4xl font-bold text-white font-mono">
        {display}
        <span className="text-cyan-400">{suffix}</span>
      </div>
      <div className="text-sm text-slate-400 mt-1">{label}</div>
    </div>
  );
}

export default function WhyUs() {
  return (
    <section id="why-us" className="relative section-pad">
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Why Choose Us"
          title="The Trusted Choice for"
          highlight="Device Repair"
          description="We've earned the trust of thousands of customers by doing things right — every time, on time, with no surprises."
        />

        {/* Counters */}
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-6 p-6 sm:p-8 rounded-2xl glass border border-cyan-400/15"
        >
          {counters.map((counter) => (
            <motion.div key={counter.id} variants={fadeUp}>
              <Counter {...counter} />
            </motion.div>
          ))}
        </motion.div>

        {/* Why us cards */}
        <motion.div
          variants={staggerContainer(0.06)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {whyUs.map((item) => (
            <motion.div
              key={item.id}
              variants={fadeUp}
              whileHover={{ y: -4 }}
              className="group relative rounded-2xl glass border border-cyan-400/10 p-6 hover:border-cyan-400/30 transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="relative shrink-0">
                  <div className="absolute inset-0 bg-cyan-400/20 blur-lg opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-navy-800 to-navy-700 border border-cyan-400/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <item.icon className="w-6 h-6 text-cyan-400" strokeWidth={1.5} />
                  </div>
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white mb-1.5">{item.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{item.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
