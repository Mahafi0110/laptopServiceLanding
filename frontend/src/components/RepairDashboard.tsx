import { useState, useEffect, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'motion/react';
import {
  Cpu,
  HardDrive,
  Battery,
  Wifi,
  Thermometer,
  ShieldCheck,
  CheckCircle2,
  Loader2,
  Activity,
  Wrench,
  Gauge,
} from 'lucide-react';
import { fadeUp, staggerContainer, easeOut } from '@/lib/motion';
import SectionHeading from './SectionHeading';

interface Metric {
  icon: typeof Cpu;
  label: string;
  value: number;
  unit: string;
  status: 'good' | 'warning' | 'bad';
}

const metrics: Metric[] = [
  { icon: Cpu, label: 'CPU Temp', value: 42, unit: '°C', status: 'good' },
  { icon: HardDrive, label: 'Disk Health', value: 94, unit: '%', status: 'good' },
  { icon: Battery, label: 'Battery', value: 87, unit: '%', status: 'good' },
  { icon: Wifi, label: 'Signal', value: 100, unit: '%', status: 'good' },
  { icon: Thermometer, label: 'GPU Temp', value: 55, unit: '°C', status: 'good' },
  { icon: Gauge, label: 'Fan Speed', value: 2400, unit: 'RPM', status: 'good' },
];

const checklist = [
  { label: 'Hardware diagnostic scan', done: true },
  { label: 'Thermal stress test', done: true },
  { label: 'Drive integrity check', done: true },
  { label: 'Battery health report', done: true },
  { label: 'Screen calibration', done: false },
  { label: 'Final quality inspection', done: false },
];

const repairPhases = [
  { label: 'Diagnosing', icon: Activity },
  { label: 'Repairing', icon: Wrench },
  { label: 'Testing', icon: ShieldCheck },
  { label: 'Complete', icon: CheckCircle2 },
];

const statusColor = {
  good: 'text-green-400',
  warning: 'text-yellow-400',
  bad: 'text-red-400',
};

const barColor = {
  good: 'from-green-400 to-cyan-400',
  warning: 'from-yellow-400 to-orange-400',
  bad: 'from-red-400 to-pink-400',
};

export default function RepairDashboard() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return Math.min(prev + 1.5, 100);
      });
    }, 50);
    return () => clearInterval(interval);
  }, [inView]);

  useEffect(() => {
    if (progress < 25) setPhase(0);
    else if (progress < 65) setPhase(1);
    else if (progress < 100) setPhase(2);
    else setPhase(3);
  }, [progress]);

  return (
    <section id="dashboard" className="relative section-pad">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-cyan-400/5 blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Live Dashboard"
          title="See Your Repair"
          highlight="In Real Time"
          description="Track diagnostics, repair progress, and device health from drop-off to pickup — full transparency, zero guesswork."
        />

        <motion.div
          ref={ref}
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="mt-14 grid lg:grid-cols-3 gap-6"
        >
          {/* Main dashboard panel */}
          <motion.div
            variants={fadeUp}
            className="lg:col-span-2 relative rounded-2xl glass-strong border border-cyan-400/20 p-6 sm:p-8 overflow-hidden"
          >
            <div className="absolute inset-0 grid-bg-fine opacity-30" />
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-400/5 blur-3xl rounded-full" />

            <div className="relative">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 rounded-full bg-green-400 pulse-dot" />
                    <span className="text-xs font-mono text-green-400 uppercase tracking-wider">
                      Live
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white">Device Health Monitor</h3>
                  <p className="text-sm text-slate-400">MacBook Pro 14" — Service #TF-2847</p>
                </div>
                <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-navy-800/60 border border-cyan-400/15">
                  <Activity className="w-4 h-4 text-cyan-400" />
                  <span className="text-xs font-mono text-slate-300">Diagnostic v3.2</span>
                </div>
              </div>

              {/* Metrics grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
                {metrics.map((metric, i) => (
                  <motion.div
                    key={metric.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.08, ease: easeOut }}
                    className="rounded-xl bg-navy-800/60 border border-cyan-400/10 p-3"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <metric.icon className="w-4 h-4 text-cyan-400" strokeWidth={1.5} />
                      <span className={`text-xs font-mono font-semibold ${statusColor[metric.status]}`}>
                        {metric.value}{metric.unit}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-400 mb-1.5">{metric.label}</div>
                    <div className="h-1 rounded-full bg-navy-700 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${metric.value > 100 ? 100 : metric.value}%` }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + i * 0.08, duration: 1, ease: easeOut }}
                        className={`h-full rounded-full bg-gradient-to-r ${barColor[metric.status]}`}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Repair progress */}
              <div className="rounded-xl bg-navy-800/60 border border-cyan-400/10 p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-semibold text-white">Repair Progress</span>
                  <span className="text-sm font-mono text-cyan-400">{Math.round(progress)}%</span>
                </div>
                <div className="h-2.5 rounded-full bg-navy-700 overflow-hidden mb-4">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 relative"
                    style={{ width: `${progress}%` }}
                  >
                    <div className="absolute inset-0 shimmer" />
                  </motion.div>
                </div>

                {/* Phases */}
                <div className="flex items-center justify-between">
                  {repairPhases.map((p, i) => (
                    <div key={p.label} className="flex flex-col items-center gap-1.5 flex-1">
                      <motion.div
                        animate={{
                          scale: i === phase ? 1.15 : 1,
                          opacity: i <= phase ? 1 : 0.4,
                        }}
                        transition={{ duration: 0.3 }}
                        className={`w-8 h-8 rounded-full flex items-center justify-center border ${
                          i < phase
                            ? 'bg-cyan-400/20 border-cyan-400'
                            : i === phase
                            ? 'bg-cyan-400/10 border-cyan-400/50'
                            : 'bg-navy-700 border-slate-600'
                        }`}
                      >
                        {i < phase ? (
                          <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                        ) : i === phase ? (
                          <Loader2 className="w-4 h-4 text-cyan-400 animate-spin" />
                        ) : (
                          <p.icon className="w-4 h-4 text-slate-500" />
                        )}
                      </motion.div>
                      <span
                        className={`text-[10px] font-medium ${
                          i <= phase ? 'text-cyan-300' : 'text-slate-500'
                        }`}
                      >
                        {p.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Checklist sidebar */}
          <motion.div
            variants={fadeUp}
            className="rounded-2xl glass border border-cyan-400/15 p-6"
          >
            <div className="flex items-center gap-2 mb-5">
              <ShieldCheck className="w-5 h-5 text-cyan-400" />
              <h3 className="text-lg font-semibold text-white">Repair Checklist</h3>
            </div>

            <div className="space-y-3">
              {checklist.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1, ease: easeOut }}
                  className="flex items-center gap-3"
                >
                  <AnimatePresence>
                    {item.done ? (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-5 h-5 rounded-full bg-cyan-400/20 border border-cyan-400 flex items-center justify-center"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                      </motion.div>
                    ) : (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-5 h-5 rounded-full bg-navy-700 border border-slate-600 flex items-center justify-center"
                      >
                        {progress > 80 && i === 4 ? (
                          <Loader2 className="w-3 h-3 text-cyan-400 animate-spin" />
                        ) : (
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-600" />
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <span
                    className={`text-sm ${
                      item.done ? 'text-slate-200' : 'text-slate-500'
                    }`}
                  >
                    {item.label}
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="mt-6 pt-5 border-t border-cyan-400/10">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Estimated pickup</span>
                <span className="text-cyan-300 font-semibold font-mono">Today, 4:30 PM</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
