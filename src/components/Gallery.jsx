import { motion } from 'framer-motion';
import { Maximize2 } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { GALLERY } from '../data/content';

const SPAN_CLASS = {
  tall: 'sm:row-span-2',
  wide: 'sm:col-span-2',
  square: '',
};

const tileVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.98 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 },
  }),
};

export default function Gallery() {
  return (
    <section className="relative isolate py-24 md:py-32">
      <div className="container-luxe">
        <SectionHeader
          eyebrow="The Atelier"
          title="A taste of the"
          script="room."
          description="Slow service, low light, and a kitchen you can hear from anywhere in the dining room."
        />

        <div className="mt-14 grid auto-rows-[200px] grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:auto-rows-[230px]">
          {GALLERY.map((item, i) => (
            <motion.figure
              key={item.src}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.15 }}
              variants={tileVariants}
              custom={i}
              className={`group relative overflow-hidden rounded-2xl border border-white/5 ${SPAN_CLASS[item.span]}`}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-[1400ms] ease-silk group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/30 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-90" />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/0 transition-all duration-500 group-hover:ring-gold-400/40" />

              <div className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-ink-950/60 text-cream-100 opacity-0 backdrop-blur-md transition-all duration-500 group-hover:opacity-100">
                <Maximize2 size={14} strokeWidth={1.5} />
              </div>

              <figcaption className="absolute inset-x-4 bottom-4 translate-y-2 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <p className="font-accent text-base italic text-cream-50">{item.alt}</p>
                <span className="text-[0.6rem] uppercase tracking-[0.32em] text-gold-300/80">
                  · view detail
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
