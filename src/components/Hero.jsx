import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowDown, ChefHat, Sparkles, UtensilsCrossed } from 'lucide-react';

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2200&q=80';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 + i * 0.12 },
  }),
};

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const yBg = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const scaleBg = useTransform(scrollYProgress, [0, 1], [1.05, 1.2]);
  const yContent = useTransform(scrollYProgress, [0, 1], ['0%', '15%']);
  const fadeContent = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      id="home"
      ref={ref}
      className="relative grain isolate flex min-h-[100svh] w-full items-center overflow-hidden"
    >
      <motion.div
        style={{ y: yBg, scale: scaleBg }}
        className="absolute inset-0 -z-20"
        aria-hidden="true"
      >
        <img
          src={HERO_IMAGE}
          alt=""
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink-950/80 via-ink-950/60 to-ink-950" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-radial-gold opacity-60" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-radial-ember opacity-40" aria-hidden="true" />

      <motion.div
        style={{ y: yContent, opacity: fadeContent }}
        className="container-luxe relative z-10 flex flex-col items-start pt-32 md:pt-36"
      >
        <motion.div
          initial="hidden"
          animate="show"
          variants={fadeUp}
          custom={0}
          className="eyebrow"
        >
          <Sparkles size={14} className="text-gold-300" strokeWidth={1.6} />
          Est. 2007 · A culinary atelier
        </motion.div>

        <motion.h1
          initial="hidden"
          animate="show"
          variants={fadeUp}
          custom={1}
          className="mt-6 max-w-4xl font-display text-[2.6rem] leading-[1.02] text-cream-50 sm:text-6xl md:text-7xl lg:text-[5.2rem]"
        >
          Experience{' '}
          <span className="heading-script">fine dining</span>{' '}
          <span className="block">like never before.</span>
        </motion.h1>

        <motion.p
          initial="hidden"
          animate="show"
          variants={fadeUp}
          custom={2}
          className="mt-8 max-w-xl text-base leading-relaxed text-cream-200/80 md:text-lg"
        >
          A cinematic seven-course journey through authentic flavours, slow-cooked tradition,
          and modern technique — plated by candlelight, served with quiet confidence.
        </motion.p>

        <motion.div
          initial="hidden"
          animate="show"
          variants={fadeUp}
          custom={3}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a href="#reservation" className="btn btn-primary">
            Book a Table
          </a>
          <a href="#menu" className="btn btn-ghost">
            <UtensilsCrossed size={16} strokeWidth={1.6} />
            Explore Menu
          </a>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="show"
          variants={fadeUp}
          custom={4}
          className="mt-16 grid w-full max-w-2xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md md:grid-cols-3"
        >
          {[
            { label: 'Michelin', value: 'Recommended', icon: ChefHat },
            { label: 'Tripadvisor', value: 'Travelers’ Choice', icon: Sparkles },
            { label: 'Open since', value: '2007', icon: UtensilsCrossed },
          ].map(({ label, value, icon: Icon }) => (
            <div
              key={label}
              className="flex items-center gap-3 bg-ink-900/40 px-5 py-4 last:col-span-2 md:last:col-span-1"
            >
              <Icon size={18} className="text-gold-300" strokeWidth={1.4} />
              <div className="leading-tight">
                <p className="text-[0.6rem] uppercase tracking-[0.32em] text-cream-200/50">{label}</p>
                <p className="font-display text-sm text-cream-50">{value}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      <motion.a
        href="#menu"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="group absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-cream-200/70 md:flex"
        aria-label="Scroll to menu"
      >
        <span className="text-[0.6rem] uppercase tracking-[0.5em]">Scroll</span>
        <span className="relative flex h-12 w-7 justify-center rounded-full border border-cream-200/30">
          <motion.span
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="mt-2 h-2 w-1 rounded-full bg-gold-300"
          />
        </span>
        <ArrowDown size={14} className="transition-transform duration-500 group-hover:translate-y-1" />
      </motion.a>
    </section>
  );
}
