import { ArrowDown, ArrowRight, CheckCircle2, PhoneCall, ShieldCheck, Sparkles, Zap } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero" className="relative flex h-[90vh] items-start overflow-hidden bg-[#f3eadb] text-[#2b211b]">
      <div className="absolute inset-0 z-0 overflow-hidden bg-[#f3eadb]">
        <div className="brand-marquee absolute left-1/2 top-[30%] flex w-max -translate-y-1/2 items-center gap-10 whitespace-nowrap text-[#0891b2]/50 sm:gap-16">
          {[0, 1].map((row) => (
            <div key={row} className="flex items-center gap-10 sm:gap-16">
              <span className="font-serif text-7xl font-bold tracking-[-0.08em] sm:text-9xl">Apple</span>
              <span className="text-6xl font-black tracking-[-0.08em] sm:text-8xl">Lenovo</span>
              <span className="text-7xl font-black lowercase tracking-[-0.12em] sm:text-9xl">acer</span>
              <span className="text-6xl font-bold tracking-[-0.08em] sm:text-8xl">Dell</span>
              <span className="font-serif text-7xl font-bold tracking-[-0.08em] sm:text-9xl">hp</span>
              <span className="text-6xl font-black tracking-[-0.08em] sm:text-8xl">ASUS</span>
              <span className="text-6xl font-black tracking-[-0.08em] sm:text-8xl">MSI</span>
            </div>
          ))}
        </div>
        <div className="brand-marquee brand-marquee-reverse absolute left-1/2 top-[63%] flex w-max -translate-y-1/2 items-center gap-10 whitespace-nowrap text-[#0f172a]/30 sm:gap-16">
          {[0, 1].map((row) => (
            <div key={row} className="flex items-center gap-10 sm:gap-16">
              <span className="text-6xl font-black tracking-[-0.08em] sm:text-8xl">ThinkPad</span>
              <span className="font-serif text-7xl font-bold tracking-[-0.08em] sm:text-9xl">MacBook</span>
              <span className="text-6xl font-black tracking-[-0.08em] sm:text-8xl">VivoBook</span>
              <span className="text-7xl font-black tracking-[-0.12em] sm:text-9xl">Swift</span>
            </div>
          ))}
        </div>
        <div className="brand-marquee absolute left-1/2 top-[47%] flex w-max -translate-y-1/2 items-center gap-8 whitespace-nowrap sm:gap-12">
          {[0, 1].map((row) => (
            <div key={row} className="flex items-center gap-8 sm:gap-12">
              <img src="https://cdn.simpleicons.org/apple/6b21a8" alt="Apple" className="h-9 w-9 opacity-100 drop-shadow-[0_3px_5px_rgba(107,33,168,0.35)] sm:h-11 sm:w-11" />
              <img src="https://cdn.simpleicons.org/lenovo/e2231a" alt="Lenovo" className="h-9 w-9 opacity-100 drop-shadow-[0_3px_5px_rgba(226,35,26,0.35)] sm:h-11 sm:w-11" />
              <img src="https://cdn.simpleicons.org/acer/83b81a" alt="Acer" className="h-9 w-9 opacity-100 drop-shadow-[0_3px_5px_rgba(131,184,26,0.35)] sm:h-11 sm:w-11" />
              <img src="https://cdn.simpleicons.org/dell/007db8" alt="Dell" className="h-9 w-9 opacity-100 drop-shadow-[0_3px_5px_rgba(0,125,184,0.35)] sm:h-11 sm:w-11" />
              <img src="https://cdn.simpleicons.org/hp/0096d6" alt="HP" className="h-9 w-9 opacity-100 drop-shadow-[0_3px_5px_rgba(0,150,214,0.35)] sm:h-11 sm:w-11" />
              <img src="https://cdn.simpleicons.org/asus/00539b" alt="ASUS" className="h-9 w-9 opacity-100 drop-shadow-[0_3px_5px_rgba(0,83,155,0.35)] sm:h-11 sm:w-11" />
              <img src="https://cdn.simpleicons.org/msi/ff0000" alt="MSI" className="h-9 w-9 opacity-100 drop-shadow-[0_3px_5px_rgba(255,0,0,0.35)] sm:h-11 sm:w-11" />
            </div>
          ))}
        </div>
      </div>
      <div className="absolute inset-0 z-10 bg-[#f5ecdf]/35" />
      <div className="absolute inset-y-0 left-0 z-10 w-full bg-gradient-to-r from-[#f5ecdf]/90 via-[#f5ecdf]/70 to-[#f5ecdf]/20 lg:w-[72%]" />
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#2b211b]/25 via-transparent to-[#2b211b]/5" />
      <div className="pointer-events-none absolute inset-0 z-10 opacity-[0.12] [background-image:radial-gradient(#a34f2d_1px,transparent_1px)] [background-size:26px_26px]" />

      <div className="relative z-20 mx-auto w-full max-w-7xl px-5 pb-12 pt-28 sm:px-8 sm:pb-16 lg:-translate-x-8 lg:px-12 lg:pb-20">
        <div className="max-w-3xl bg-[#f5ecdf]/70 px-4 py-6 sm:px-8 sm:py-8 lg:px-10 lg:py-10">
          <div className="mb-6 inline-flex items-center gap-2.5 border-y border-cyan-600/35 py-2 text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-700">
            <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_0_5px_rgba(34,211,238,0.16)]" />
            Live repair workshop
          </div>

          <h1 className="max-w-3xl font-serif text-4xl font-semibold leading-[0.98] tracking-tight text-[#0f172a] drop-shadow-[0_1px_0_rgba(255,255,255,0.55)] sm:text-6xl lg:text-[5rem]">
            Your laptop deserves
            <span className="block italic text-cyan-600">a second life.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-7 text-[#493a30] sm:text-lg">
            Chip-level diagnosis, careful screen and hinge repair, and honest upgrades for the machines you rely on every day.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#book" className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3.5 text-sm font-bold text-[#0f172a] shadow-xl shadow-cyan-500/25 transition-transform hover:-translate-y-0.5">
              Book a free diagnosis
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a href="tel:+919876543210" className="inline-flex items-center gap-2 rounded-full border border-[#493a30]/35 bg-[#fffaf3]/70 px-5 py-3.5 text-sm font-bold text-[#493a30] backdrop-blur-sm transition-colors hover:bg-[#fffaf3]">
              <PhoneCall className="h-4 w-4 text-[#a34f2d]" />
              Talk to a technician
            </a>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-[#493a30]/25 pt-5 text-xs font-semibold uppercase tracking-[0.12em] text-[#493a30]">
            <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[#2f9e67]" /> 30-minute diagnosis</span>
            <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-[#a34f2d]" /> 90-day warranty</span>
            <span className="inline-flex items-center gap-2"><Zap className="h-4 w-4 text-[#bb812e]" /> No fix, no fee</span>
          </div>
        </div>

        <div className="absolute bottom-[90px] left-5 right-5 z-30 flex items-center justify-between text-xs font-bold uppercase tracking-[0.18em] text-[#493a30]/75 sm:bottom-[90px] sm:left-8 sm:right-8 lg:left-12 lg:right-12">
          <a href="#services" className="inline-flex items-center gap-2 rounded-full border-2 border-cyan-500 bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-2.5 text-[11px] font-bold tracking-[0.12em] text-[#0f172a] shadow-lg shadow-cyan-500/30 transition-transform hover:-translate-y-0.5">
            <Sparkles className="h-4 w-4" />
            All Laptop Brands
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
          <a href="#services" aria-label="Scroll to services" className="hidden items-center gap-2 sm:inline-flex"><span>Explore services</span><ArrowDown className="h-4 w-4" /></a>
        </div>
      </div>
    </section>
  );
}
