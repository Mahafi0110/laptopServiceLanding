import { motion } from 'motion/react';
import { Phone, MessageCircle, Wrench, ArrowRight } from 'lucide-react';
import { fadeUp, staggerContainer, easeOut } from '@/lib/motion';
import { contactInfo } from '@/lib/data';

export default function FinalCTA() {
  return (
    <section id="book" className="relative section-pad">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-cyan-400/10 blur-[120px] rounded-full" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="relative rounded-3xl glass-strong border border-cyan-400/20 p-8 sm:p-12 lg:p-16 text-center overflow-hidden"
        >
          {/* Glow accents */}
          <div className="absolute -top-20 -left-20 w-40 h-40 bg-cyan-400/10 blur-3xl rounded-full" />
          <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-blue-500/10 blur-3xl rounded-full" />

          <div className="relative">
            <motion.div
              variants={fadeUp}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-cyan-400/20 mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75 animate-ping" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
              </span>
              <span className="text-sm text-cyan-200 font-medium">Ready when you are</span>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight"
            >
              Let's Get Your Device
              <br />
              <span className="gradient-text">Working Again.</span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-5 text-base sm:text-lg text-slate-300 max-w-xl mx-auto leading-relaxed"
            >
              Book your repair online in under two minutes, or reach us directly by phone
              or WhatsApp. Same-day diagnosis available.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-8 flex flex-col sm:flex-row gap-4 justify-center"
            >
              <motion.a
                href="#book"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group relative px-7 py-3.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-navy-950 font-semibold flex items-center justify-center gap-2 overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <Wrench className="w-4 h-4" />
                  Book a Repair
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-300 to-blue-400 opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.a>

              <motion.a
                href={`tel:${contactInfo.phone}`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-7 py-3.5 rounded-xl glass-strong border border-cyan-400/30 text-white font-semibold flex items-center justify-center gap-2 hover:border-cyan-400/60 transition-colors"
              >
                <Phone className="w-4 h-4 text-cyan-400" />
                Call {contactInfo.phone}
              </motion.a>

              <motion.a
                href={`https://wa.me/${contactInfo.whatsapp}`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-7 py-3.5 rounded-xl glass-strong border border-green-400/30 text-white font-semibold flex items-center justify-center gap-2 hover:border-green-400/60 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-green-400" />
                WhatsApp
              </motion.a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
