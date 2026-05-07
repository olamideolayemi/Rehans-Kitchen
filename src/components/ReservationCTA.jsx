import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Calendar, Clock, Users, ArrowUpRight } from 'lucide-react';

const BG =
  'https://images.unsplash.com/photo-1592861956120-e524fc739696?auto=format&fit=crop&w=2200&q=80';

export default function ReservationCTA() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['-15%', '15%']);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.15, 1.05, 1.15]);

  return (
    <section id="reservation" ref={ref} className="relative isolate overflow-hidden py-12 md:py-16">
      <div className="container-luxe">
        <div className="relative isolate overflow-hidden rounded-[2.5rem] border border-white/10">
          <motion.div
            style={{ y, scale }}
            aria-hidden="true"
            className="absolute inset-0 -z-20"
          >
            <img
              src={BG}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </motion.div>

          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-ink-950/95 via-ink-950/85 to-ink-900/70" aria-hidden="true" />
          <div className="absolute inset-0 -z-10 bg-radial-gold opacity-50" aria-hidden="true" />

          <div className="relative grid grid-cols-1 items-center gap-12 px-7 py-16 md:grid-cols-5 md:px-14 md:py-20 lg:py-24">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="md:col-span-3"
            >
              <span className="eyebrow">An evening with us</span>
              <h2 className="mt-5 font-display text-4xl leading-[1.05] text-cream-50 md:text-5xl lg:text-6xl">
                Reserve your table{' '}
                <span className="heading-script">today.</span>
              </h2>
              <p className="mt-5 max-w-xl text-cream-200/75 md:text-lg">
                Tables release thirty days in advance. Private dining and tasting menus available
                with seven days&apos; notice — we&apos;ll tailor the evening to you.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#contact" className="btn btn-primary">
                  <Calendar size={16} strokeWidth={1.8} />
                  Book a Table
                  <ArrowUpRight size={16} strokeWidth={1.8} />
                </a>
                <a href="tel:+442079460214" className="btn btn-ghost">
                  Call +44 20 7946 0214
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
              className="md:col-span-2"
            >
              <div className="glass space-y-5 p-6 md:p-7">
                <p className="text-[0.65rem] uppercase tracking-[0.4em] text-gold-300/80">Tonight at a glance</p>

                <ul className="divide-y divide-white/5">
                  {[
                    { icon: Clock, label: 'First seating', value: '5:30 pm' },
                    { icon: Clock, label: 'Last seating', value: '10:30 pm' },
                    { icon: Users, label: 'Average dwell', value: '2h 20m' },
                  ].map(({ icon: Icon, label, value }) => (
                    <li key={label} className="flex items-center justify-between py-3 text-sm">
                      <span className="flex items-center gap-3 text-cream-200/70">
                        <Icon size={15} className="text-gold-300" strokeWidth={1.5} />
                        {label}
                      </span>
                      <span className="font-display text-base text-cream-50">{value}</span>
                    </li>
                  ))}
                </ul>

                <div className="rounded-xl border border-gold-500/20 bg-gold-500/5 px-4 py-3 text-xs text-cream-100/80">
                  <span className="text-gold-300">●</span> 4 tables remaining for this Saturday.
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
