import { motion, useInView, useMotionValue, animate } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { Award, Quote } from 'lucide-react';
import { ABOUT_STATS } from '../data/content';

function Counter({ to, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const motionValue = useMotionValue(0);
  const [display, setDisplay] = useState('0');

  useEffect(() => {
    if (!inView) return;
    const controls = animate(motionValue, to, {
      duration: 2.2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v).toLocaleString()),
    });
    return () => controls.stop();
  }, [inView, motionValue, to]);

  return (
    <span ref={ref} className="font-display text-4xl text-cream-50 md:text-5xl">
      {display}
      <span className="text-gold-300">{suffix}</span>
    </span>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 },
  }),
};

export default function About() {
  return (
    <section id="about" className="relative isolate overflow-hidden py-24 md:py-32">
      <div className="absolute -left-32 top-1/4 h-72 w-72 rounded-full bg-radial-gold opacity-50 blur-3xl" />
      <div className="absolute -right-32 bottom-1/4 h-80 w-80 rounded-full bg-radial-ember opacity-50 blur-3xl" />

      <div className="container-luxe grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="relative"
        >
          <motion.div
            variants={fadeUp}
            custom={0}
            className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] border border-white/10"
          >
            <img
              src="https://images.unsplash.com/photo-1583394293214-28ded15ee548?auto=format&fit=crop&w=1100&q=80"
              alt="Chef Rehan plating a signature dish"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent" />
          </motion.div>

          <motion.div
            variants={fadeUp}
            custom={1}
            className="absolute -bottom-8 -right-4 hidden w-64 rounded-2xl border border-white/10 bg-ink-900/85 p-6 shadow-glass backdrop-blur-xl sm:block lg:-right-10"
          >
            <Quote size={26} className="text-gold-300" strokeWidth={1.2} />
            <p className="mt-3 font-accent text-base italic leading-snug text-cream-100">
              “Every plate is a small confession. We cook the way we’d want to be cared for.”
            </p>
            <div className="mt-4 flex items-center gap-3 border-t border-white/5 pt-3">
              <span className="grid h-9 w-9 place-items-center rounded-full border border-gold-500/40 bg-ink-950 font-display text-sm italic text-gold-300">R</span>
              <div className="leading-tight">
                <p className="text-sm text-cream-50">Chef Rehan Ali</p>
                <p className="text-[0.65rem] uppercase tracking-[0.3em] text-cream-200/50">Founder · Head Chef</p>
              </div>
            </div>
          </motion.div>

          <motion.span
            variants={fadeUp}
            custom={2}
            className="absolute -left-4 top-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-ink-900/80 px-4 py-2 text-[0.65rem] uppercase tracking-[0.32em] text-cream-100 shadow-glass backdrop-blur-md lg:-left-8"
          >
            <Award size={14} className="text-gold-300" strokeWidth={1.5} />
            Award-winning kitchen
          </motion.span>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="flex flex-col gap-7"
        >
          <motion.span variants={fadeUp} custom={0} className="eyebrow">Our Story</motion.span>
          <motion.h2 variants={fadeUp} custom={1} className="heading-display">
            Two decades of crafting{' '}
            <span className="heading-script">unforgettable</span> evenings.
          </motion.h2>
          <motion.p variants={fadeUp} custom={2} className="text-cream-200/70 md:text-lg">
            Rehan&apos;s Kitchen began as a six-seat counter in the Old Quarter, built around a single
            wood-fired oven and an obsession with sourcing. Today, it remains intentionally small —
            a candlelit room, an open pass, and a brigade who treats every guest like the only one.
          </motion.p>
          <motion.p variants={fadeUp} custom={3} className="text-cream-200/60">
            We work directly with the coast for our seafood, with five family farms for produce,
            and with a single butcher who hangs our beef for forty days. Restraint is our luxury;
            time is our finest ingredient.
          </motion.p>

          <motion.div
            variants={fadeUp}
            custom={4}
            className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4"
          >
            {ABOUT_STATS.map((stat) => (
              <div
                key={stat.label}
                className="group relative overflow-hidden rounded-2xl border border-white/5 bg-ink-900/40 p-5 transition-colors duration-500 hover:border-gold-500/40"
              >
                <div className="absolute inset-x-0 -top-12 h-24 bg-radial-gold opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-60" />
                <Counter to={stat.value} suffix={stat.suffix} />
                <p className="mt-2 text-[0.7rem] uppercase tracking-[0.28em] text-cream-200/55">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>

          <motion.div variants={fadeUp} custom={5} className="mt-2">
            <a href="#reservation" className="btn btn-primary">
              Reserve Your Evening
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
