import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { FEATURED_DISHES } from '../data/content';

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 },
  }),
};

export default function FeaturedDishes() {
  return (
    <section id="menu" className="relative isolate py-24 md:py-32">
      <div className="absolute inset-0 -z-10 bg-radial-gold opacity-30" aria-hidden="true" />

      <div className="container-luxe">
        <SectionHeader
          eyebrow="Signature Plates"
          title="Featured dishes from"
          script="our pass."
          description="A curated tasting of our most requested courses — composed seasonally, plated daily, and best enjoyed slowly."
        />

        <div className="mt-16 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED_DISHES.map((dish, i) => (
            <motion.article
              key={dish.name}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={cardVariants}
              custom={i}
              className="group relative overflow-hidden rounded-3xl border border-white/5 bg-ink-900/60 shadow-soft transition-all duration-700 ease-silk hover:-translate-y-2 hover:border-gold-500/30 hover:shadow-glow"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-[1400ms] ease-silk group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink-950 to-transparent opacity-90" />

                <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[0.6rem] uppercase tracking-[0.32em] text-cream-100 backdrop-blur-md">
                  <span className="h-1 w-1 rounded-full bg-gold-300" />
                  {dish.tag}
                </span>

                <span className="absolute right-5 top-5 inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold-400/30 bg-ink-950/60 font-display text-base text-gold-200 backdrop-blur-md transition-all duration-500 ease-silk group-hover:rotate-90 group-hover:border-gold-300 group-hover:bg-gold-400/20">
                  <Plus size={18} strokeWidth={1.4} />
                </span>
              </div>

              <div className="relative z-10 -mt-24 flex flex-col gap-3 px-6 pb-7">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-2xl text-cream-50">{dish.name}</h3>
                  <span className="font-accent text-2xl italic text-gold-300">{dish.price}</span>
                </div>
                <p className="text-sm leading-relaxed text-cream-200/65">{dish.description}</p>

                <div className="mt-3 flex items-center justify-between">
                  <div className="flex -space-x-1 text-gold-300">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <span key={idx} className="text-[0.7rem]">★</span>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="inline-flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.32em] text-cream-200/70 transition-colors hover:text-gold-200"
                  >
                    Order
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 flex justify-center"
        >
          <a href="#reservation" className="btn btn-ghost">
            View Full Menu
          </a>
        </motion.div>
      </div>
    </section>
  );
}
