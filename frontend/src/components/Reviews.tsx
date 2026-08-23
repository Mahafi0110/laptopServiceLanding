import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { reviews } from '@/lib/data';
import { fadeUp, staggerContainer, easeOut } from '@/lib/motion';
import SectionHeading from './SectionHeading';

export default function Reviews() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const paginate = (dir: number) => {
    setDirection(dir);
    setIndex((prev) => (prev + dir + reviews.length) % reviews.length);
  };

  const visibleReviews = [
    reviews[index],
    reviews[(index + 1) % reviews.length],
    reviews[(index + 2) % reviews.length],
  ];

  return (
    <section id="reviews" className="relative section-pad bg-[#18323a]">
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Customer Reviews"
          title="What Our"
          highlight="Customers Say"
          description="Real stories from real people who trusted us with their devices. 4.9-star average across 2,000+ verified reviews."
          dark
        />

        {/* Rating summary */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-10 flex items-center justify-center gap-8"
        >
          <div className="text-center">
            <div className="font-mono text-5xl font-bold text-[#f5fffc]">4.9</div>
            <div className="flex items-center justify-center gap-0.5 mt-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-cyan-400 text-cyan-400" />
              ))}
            </div>
            <div className="mt-1 text-xs text-[#a9c8c0]">2,000+ reviews</div>
          </div>
        </motion.div>

        {/* Carousel */}
        <div className="mt-12 relative">
          <motion.div
            variants={staggerContainer(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="grid md:grid-cols-3 gap-5"
          >
            <AnimatePresence mode="popLayout" custom={direction}>
              {visibleReviews.map((review) => (
                <motion.article
                  key={review.id}
                  custom={direction}
                  initial={{ opacity: 0, x: direction > 0 ? 40 : -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction > 0 ? -40 : 40 }}
                  transition={{ duration: 0.4, ease: easeOut }}
                  className="group relative rounded-2xl glass border border-cyan-400/10 p-6 hover:border-cyan-400/30 transition-colors"
                >
                  <Quote className="w-8 h-8 text-cyan-400/20 mb-4" />
                  <div className="flex items-center gap-0.5 mb-3">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-cyan-400 text-cyan-400" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed mb-5">
                    "{review.text}"
                  </p>
                  <div className="flex items-center gap-3 pt-4 border-t border-cyan-400/10">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-navy-950 font-bold text-sm">
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white">{review.name}</div>
                      <div className="text-xs text-slate-400">{review.role}</div>
                    </div>
                    <div className="ml-auto text-[10px] px-2 py-1 rounded-md bg-navy-800/60 border border-cyan-400/10 text-[#ffffff] font-mono">
                      {review.device}
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-3 mt-8">
            <button
              onClick={() => paginate(-1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-cyan-400/20 text-[#b8f3df] transition-colors hover:border-cyan-400/50 hover:text-cyan-300 glass"
              aria-label="Previous reviews"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-1.5">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > index ? 1 : -1);
                    setIndex(i);
                  }}
                  className={`h-1.5 rounded-full transition-all ${
                    i === index ? 'w-6 bg-cyan-400' : 'w-1.5 bg-slate-600'
                  }`}
                  aria-label={`Go to review group ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={() => paginate(1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-cyan-400/20 text-[#b8f3df] transition-colors hover:border-cyan-400/50 hover:text-cyan-300 glass"
              aria-label="Next reviews"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
