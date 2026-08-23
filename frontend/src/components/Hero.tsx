import {
  ArrowRight,
  Award,
  CheckCircle2,
  Cpu,
  Laptop,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero" className="relative mt-3 flex min-h-[92vh] items-center overflow-hidden border-b border-slate-200 bg-[#F8FAFC] text-[#0f172a]">
      <div className="pointer-events-none absolute right-10 top-10 h-96 w-96 rounded-full bg-orange-100/50 blur-3xl" />
      <div className="pointer-events-none absolute bottom-10 right-1/4 h-80 w-80 rounded-full bg-blue-100/40 blur-3xl" />

      <div className="relative mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-6 text-left lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-100 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wide text-[#0f172a] shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-orange-600" />
              Advanced Laptop &amp; PC Workshop
            </div>

            <h1 className="text-4xl font-black leading-[1.12] tracking-tight text-[#0f172a] sm:text-5xl lg:text-6xl">
              Dead Machine or Slow PC? <br />
              <span className="text-[#0f172a]">
                Precision Repair in 60 Mins.
              </span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#0f172a] sm:text-lg">
              We specialize in chip-level BGA soldering, liquid damage recovery, broken hinge fabrication, and instant Gen4 SSD speed boosts with OEM genuine parts.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a href="#book" className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-7 py-3.5 text-sm font-bold text-[#0f172a] shadow-lg shadow-cyan-500/25 transition-all hover:-translate-y-0.5 sm:text-base">
                <span className="relative z-10">Book Free Diagnosis</span>
                <ArrowRight className="relative z-10 h-4 w-4" />
                <span className="absolute inset-0 bg-gradient-to-r from-cyan-300 to-blue-400 opacity-0 transition-opacity group-hover:opacity-100" />
              </a>
              <a href="tel:+919876543210" className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-slate-800 shadow-sm transition-all hover:bg-slate-50 sm:text-base">
                <PhoneCall className="h-4 w-4 text-orange-600" />
                Call Technician
              </a>
            </div>

            <div className="grid grid-cols-2 gap-3 border-t border-slate-200 pt-4 text-xs font-semibold text-[#0f172a] sm:grid-cols-3">
              <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" /><span>30-Min Fast Check</span></div>
              <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 shrink-0 text-orange-600" /><span>90-Day Warranty</span></div>
              <div className="flex items-center gap-2"><Zap className="h-4 w-4 shrink-0 text-blue-600" /><span>No Fix, No Fee</span></div>
            </div>
          </div>

          <div className="relative flex min-h-[500px] items-center justify-center sm:min-h-[560px] lg:col-span-6">
            <div className="relative h-[460px] w-full max-w-lg sm:h-[500px]">
              <div className="animate-bloom-center absolute inset-x-6 top-12 z-10 h-[290px] overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-2.5 shadow-2xl sm:inset-x-10 sm:top-14 sm:h-[310px]">
                <div className="relative h-full w-full overflow-hidden rounded-2xl bg-slate-100">
                  <img src="https://images.unsplash.com/photo-1588508065123-287b28e013da?auto=format&fit=crop&w=1000&q=80" alt="Laptop motherboard diagnostics under microscope" className="h-full w-full object-cover object-center" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[#ffffff]">
                    <div><span className="block text-[10px] font-bold uppercase tracking-wider text-orange-400">Primary Facility</span><p className="text-xs font-bold sm:text-sm">Chip-Level Logic Board Soldering</p></div>
                    <span className="rounded-md bg-white/20 px-2.5 py-1 text-[10px] font-bold backdrop-blur-md">BGA Rework</span>
                  </div>
                </div>
              </div>

              <div className="animate-bloom-top-right absolute -right-2 -top-3 z-20 h-36 w-48 overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-2 shadow-xl sm:-right-4 sm:h-40 sm:w-56">
                <div className="relative h-full w-full overflow-hidden rounded-xl bg-slate-100">
                  <img src="https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=600&q=80" alt="PC thermal paste repasting and performance tuning" className="h-full w-full object-cover" />
                  <div className="absolute left-2 top-2 flex items-center gap-1 rounded-md bg-blue-600/90 px-2 py-0.5 text-[10px] font-bold text-[#ffffff] shadow-sm"><Zap className="h-3 w-3" /><span>Speed Boost</span></div>
                </div>
              </div>

              <div className="animate-bloom-bottom-corner absolute -bottom-4 left-2 z-30 h-36 w-52 overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-2 shadow-2xl sm:left-4 sm:h-40 sm:w-60">
                <div className="relative h-full w-full overflow-hidden rounded-xl bg-slate-100">
                  <img src="https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=600&q=80" alt="Laptop screen and hinge replacement" className="h-full w-full object-cover" />
                  <div className="absolute bottom-2 left-2 flex items-center gap-1.5 rounded-lg bg-slate-900/90 px-2.5 py-1 text-[#ffffff] shadow-sm backdrop-blur-md"><Laptop className="h-3 w-3 text-orange-400" /><span className="text-[10px] font-bold">OEM Screen &amp; Hinges</span></div>
                </div>
              </div>

              <div className="animate-bounce-gentle absolute -bottom-4 left-6 z-40 flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white/95 p-2.5 shadow-lg backdrop-blur-md">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-100 text-orange-600"><Award className="h-4 w-4" /></div>
                <div className="text-left"><p className="text-[10px] font-bold uppercase text-slate-400">Quality Guarantee</p><p className="text-xs font-extrabold text-slate-900">100% Genuine Parts</p></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
