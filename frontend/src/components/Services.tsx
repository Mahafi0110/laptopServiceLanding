import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { services } from '@/lib/data';
import { fadeUp, staggerContainer, easeOut } from '@/lib/motion';
import SectionHeading from './SectionHeading';

export default function Services() {
  return (
    <section id="services" className="relative section-pad">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-cyan-400/5 blur-[100px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="What We Do"
          title="Expert Services for"
          highlight="Every Problem"
          description="From cracked screens to dead motherboards, our certified technicians handle it all — with genuine parts and a 90-day warranty on every repair."
        />

        <motion.div
          variants={staggerContainer(0.06)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {services.map((service) => (
            <motion.article
              key={service.id}
              variants={fadeUp}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3, ease: easeOut }}
              className="group relative rounded-2xl glass border border-cyan-400/10 p-6 overflow-hidden cursor-pointer hover:border-cyan-400/40 transition-colors"
            >
              {/* Hover glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/0 to-blue-500/0 group-hover:from-cyan-400/5 group-hover:to-blue-500/10 transition-all duration-500" />
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-cyan-400/0 group-hover:bg-cyan-400/10 blur-3xl transition-all duration-500" />

              <div className="relative">
                <div className="relative -mx-6 -mt-6 mb-5 h-44 overflow-hidden rounded-t-2xl">
                  <img
                    src={service.image}
                    alt={`${service.title} service`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/10 to-transparent" />
                </div>

                {/* Icon */}
                <div className="relative w-14 h-14 rounded-xl bg-navy-800 border border-cyan-400/20 flex items-center justify-center mb-5 group-hover:border-cyan-400/50 transition-colors">
                  <div className="absolute inset-0 rounded-xl bg-cyan-400/0 group-hover:bg-cyan-400/10 transition-all duration-300" />
                  <service.icon
                    className="w-7 h-7 text-cyan-400 group-hover:scale-110 transition-transform duration-300"
                    strokeWidth={1.5}
                  />
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-cyan-200 transition-colors">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-slate-400 leading-relaxed mb-4">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="flex flex-wrap gap-1.5 mb-5">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="text-[11px] px-2 py-1 rounded-md bg-navy-800/60 border border-cyan-400/10 text-slate-400 font-medium"
                    >
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Arrow link */}
                <div className="flex items-center gap-1.5 text-sm font-medium text-cyan-400 opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-2 group-hover:translate-x-0">
                  <span>Learn more</span>
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
