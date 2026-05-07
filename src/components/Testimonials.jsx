import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { TESTIMONIALS } from '../data/content';

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);

  const go = (next) => {
    setDirection(next > active || (next === 0 && active === TESTIMONIALS.length - 1) ? 1 : -1);
    setActive(next);
  };

  const prev = () => go((active - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => go((active + 1) % TESTIMONIALS.length);

  useEffect(() => {
    const id = setInterval(() => {
      setDirection(1);
      setActive((p) => (p + 1) % TESTIMONIALS.length);
    }, 7000);
    return () => clearInterval(id);
  }, []);

  const item = TESTIMONIALS[active];

  return (
    <section className="relative isolate overflow-hidden py-24 md:py-32">
      <div className="absolute inset-0 -z-10 opacity-25" aria-hidden="true">
        <img
          src="https://images.unsplash.com/photo-1559329007-40df8a9345d8?auto=format&fit=crop&w=1800&q=80"
          alt=""
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink-950 via-ink-950/95 to-ink-950" aria-hidden="true" />

      <div className="container-luxe">
        <SectionHeader
          eyebrow="Words From Our Guests"
          title="Reviews that warm"
          script="our hearts."
        />

        <div className="relative mx-auto mt-16 max-w-4xl">
          <Quote
            className="absolute -top-6 left-1/2 -translate-x-1/2 text-gold-300/30"
            size={64}
            strokeWidth={1}
            aria-hidden="true"
          />

          <div className="relative min-h-[280px] overflow-hidden rounded-3xl border border-white/5 bg-ink-900/60 p-8 shadow-glass backdrop-blur-xl md:p-14">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.figure
                key={active}
                initial={{ opacity: 0, x: direction * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -direction * 40 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center gap-6 text-center"
              >
                <div className="flex gap-1 text-gold-300">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} className="text-sm">★</span>
                  ))}
                </div>
                <blockquote className="font-accent text-xl italic leading-relaxed text-cream-100 md:text-2xl">
                  “{item.quote}”
                </blockquote>
                <figcaption className="flex flex-col items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="h-16 w-16 rounded-full border-2 border-gold-500/40 object-cover"
                  />
                  <div>
                    <p className="font-display text-lg text-cream-50">{item.name}</p>
                    <p className="mt-1 text-[0.65rem] uppercase tracking-[0.32em] text-cream-200/50">
                      {item.role}
                    </p>
                  </div>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center justify-center gap-5">
            <button
              type="button"
              onClick={prev}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-cream-100 transition-all duration-300 hover:scale-105 hover:border-gold-400/50 hover:text-gold-200"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} strokeWidth={1.5} />
            </button>

            <div className="flex items-center gap-2" role="tablist">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => go(i)}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    i === active ? 'w-8 bg-gold-300' : 'w-2 bg-cream-200/25 hover:bg-cream-200/50'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                  aria-selected={i === active}
                  role="tab"
                />
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-cream-100 transition-all duration-300 hover:scale-105 hover:border-gold-400/50 hover:text-gold-200"
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
