import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import {
  Laptop,
  Cpu,
  HardDrive,
  Battery,
  Wifi,
  ShieldCheck,
  Activity,
  CheckCircle2,
  Phone,
  ArrowRight,
  Zap,
  BadgeDollarSign,
  Clock,
} from 'lucide-react';
import { MDiv, MButton, MA, fadeUp, staggerContainer, easeOut } from '@/lib/motion';
import { contactInfo } from '@/lib/data';

const trustBadges = [
  { icon: Zap, label: 'Same-Day Diagnosis' },
  { icon: BadgeDollarSign, label: 'Transparent Pricing' },
  { icon: ShieldCheck, label: '90-Day Warranty' },
];

const diagnosticCards = [
  { icon: Cpu, label: 'CPU', status: 'Optimal', value: 98, color: 'from-cyan-400 to-blue-500' },
  { icon: HardDrive, label: 'Storage', status: 'Healthy', value: 92, color: 'from-blue-400 to-cyan-300' },
  { icon: Battery, label: 'Battery', status: 'Good', value: 85, color: 'from-cyan-300 to-blue-400' },
  { icon: Wifi, label: 'Network', status: 'Connected', value: 100, color: 'from-blue-300 to-cyan-400' },
];

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const laptopY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <section
      id="hero"
      ref={ref}
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-[#f5f7f3]"
    >
      {/* Bright repair-lab banner treatment */}
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute inset-0 bg-gradient-to-br from-white via-[#f5f7f3]/80 to-[#d5eee7]" />
      <div className="absolute -top-24 right-[12%] h-80 w-80 rounded-full border-[40px] border-teal-300/45" />
      <div className="absolute top-24 right-0 h-24 w-2/5 rounded-l-full bg-gradient-to-l from-teal-200/60 to-transparent" />
      <div className="absolute bottom-0 left-0 h-48 w-full bg-gradient-to-t from-[#d9ebe5]/70 to-transparent" />

      <motion.div
        style={{ y, opacity }}
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full"
      >
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left: Content */}
          <MDiv
            variants={staggerContainer(0.12)}
            initial="hidden"
            animate="visible"
            className="text-center lg:text-left"
          >
            <motion.div
              variants={fadeUp}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-cyan-400/20 mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75 animate-ping" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
              </span>
              <span className="text-sm text-teal-800 font-medium">Open now — Same-day repairs available</span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-[#18323a] leading-[1.05] tracking-tight"
            >
              Your Device.
              <br />
              <span className="gradient-text">Our Expertise.</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-6 text-lg sm:text-xl text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              Professional computer and laptop repair for every brand and every problem.
              From cracked screens to dead motherboards — we diagnose, fix, and get you
              back up and running, fast.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <MButton whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <a
                  href="#book"
                  className="group relative px-7 py-3.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-navy-950 font-semibold flex items-center justify-center gap-2 overflow-hidden"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Book a Repair
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-300 to-blue-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </MButton>
              <MButton whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <a
                  href={`tel:${contactInfo.phone}`}
                  className="px-7 py-3.5 rounded-xl glass-strong border border-cyan-400/30 text-white font-semibold flex items-center justify-center gap-2 hover:border-cyan-400/60 transition-colors"
                >
                  <Phone className="w-4 h-4 text-cyan-400" />
                  Call Now
                </a>
              </MButton>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-10 flex flex-wrap gap-x-6 gap-y-3 justify-center lg:justify-start"
            >
              {trustBadges.map((badge) => (
                <div key={badge.label} className="flex items-center gap-2 text-sm text-slate-300">
                  <badge.icon className="w-4 h-4 text-cyan-400" />
                  <span className="font-medium">{badge.label}</span>
                </div>
              ))}
            </motion.div>
          </MDiv>

          {/* Right: Animated laptop visual */}
          <motion.div
            style={{ y: laptopY }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: easeOut }}
            className="relative flex items-center justify-center rounded-[2rem] border border-teal-200/70 bg-white/60 p-5 shadow-[0_24px_70px_rgba(15,118,110,0.14)] sm:p-8"
          >
            <div className="absolute -right-5 top-10 h-24 w-24 rounded-2xl bg-teal-100/80 rotate-12" />
            <div className="absolute -bottom-5 left-8 h-16 w-32 rounded-full bg-sky-100/90 -rotate-6" />
            <LaptopVisual diagnosticCards={diagnosticCards} />
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#f5f7f3] to-transparent pointer-events-none" />
    </section>
  );
}

type DiagnosticCard = (typeof diagnosticCards)[number];

function LaptopVisual({
  diagnosticCards,
}: {
  diagnosticCards: DiagnosticCard[];
}) {
  return (
    <div className="relative w-full max-w-lg">
      {/* Glow behind laptop */}
      <div className="absolute inset-0 bg-gradient-to-tr from-cyan-400/20 to-blue-500/20 blur-3xl rounded-full scale-110" />

      {/* Laptop */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="relative"
      >
        {/* Screen */}
        <div className="relative mx-auto w-full aspect-[16/10] rounded-t-xl rounded-b-sm border-2 border-cyan-400/30 bg-navy-900 overflow-hidden glass">
          {/* Screen content grid */}
          <div className="absolute inset-0 grid-bg-fine opacity-50" />

          {/* Scanline */}
          <div className="absolute inset-x-0 h-16 bg-gradient-to-b from-cyan-400/20 via-cyan-400/5 to-transparent scanline" />

          {/* Screen content */}
          <div className="relative h-full p-4 sm:p-6 flex flex-col gap-3">
            {/* Status bar */}
            <div className="flex items-center justify-between text-xs font-mono">
              <div className="flex items-center gap-2">
                <Activity className="w-3.5 h-3.5 text-cyan-400 pulse-dot" />
                <span className="text-cyan-300">Scanning...</span>
              </div>
              <div className="flex items-center gap-1.5 text-green-400">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Repair Complete</span>
              </div>
            </div>

            {/* Diagnostic cards */}
            <div className="grid grid-cols-2 gap-2.5 flex-1">
              {diagnosticCards.map((card, i) => (
                <motion.div
                  key={card.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + i * 0.15, ease: easeOut }}
                  className="relative rounded-lg bg-navy-800/80 border border-cyan-400/15 p-2.5 sm:p-3 overflow-hidden"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <card.icon className="w-3.5 h-3.5 text-cyan-400" />
                    <span className="text-[10px] text-slate-400 font-mono">{card.status}</span>
                  </div>
                  <div className="text-[10px] text-slate-300 font-medium mb-1.5">{card.label}</div>
                  <div className="h-1 rounded-full bg-navy-700 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${card.value}%` }}
                      transition={{ delay: 0.8 + i * 0.15, duration: 1, ease: easeOut }}
                      className={`h-full rounded-full bg-gradient-to-r ${card.color}`}
                    />
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Bottom status */}
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
              <span>DIAGNOSTIC v3.2</span>
              <span className="text-cyan-400">ALL SYSTEMS NOMINAL</span>
            </div>
          </div>
        </div>

        {/* Base */}
        <div className="relative h-2 bg-gradient-to-b from-navy-700 to-navy-800 rounded-b-lg mx-[-4%] border-x-2 border-b-2 border-cyan-400/20" />
        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1/3 h-1 bg-navy-700 rounded-b-lg" />

        {/* Floating status badges */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          className="absolute -top-4 -right-2 sm:-right-6 glass-strong rounded-xl px-3 py-2 border border-cyan-400/30 flex items-center gap-2"
        >
          <div className="w-2 h-2 rounded-full bg-green-400 pulse-dot" />
          <span className="text-xs font-medium text-white">Online</span>
        </motion.div>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute -bottom-2 -left-2 sm:-left-6 glass-strong rounded-xl px-3 py-2 border border-blue-400/30 flex items-center gap-2"
        >
          <Clock className="w-3.5 h-3.5 text-blue-400" />
          <span className="text-xs font-medium text-white">Same-Day</span>
        </motion.div>
      </motion.div>

      {/* Particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-cyan-400"
          style={{
            top: `${20 + i * 12}%`,
            left: `${10 + (i % 3) * 30}%`,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            duration: 3 + i * 0.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.3,
          }}
        />
      ))}
    </div>
  );
}
