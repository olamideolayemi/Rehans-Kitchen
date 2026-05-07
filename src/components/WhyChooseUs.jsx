import { motion } from 'framer-motion';
import { Sprout, ChefHat, Timer, Flame } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { WHY_CHOOSE_US } from '../data/content';

const ICONS = { Sprout, ChefHat, Timer, Flame };

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 },
  }),
};

export default function WhyChooseUs() {
  return (
    <section className="relative isolate py-24 md:py-32">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent"
      />

      <div className="container-luxe">
        <SectionHeader
          eyebrow="Why Choose Us"
          title="A space designed to"
          script="indulge."
          description="Every detail of the room — from glassware to lighting temperature — is tuned to slow your evening down."
        />

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_US.map((item, i) => {
            const Icon = ICONS[item.icon];
            return (
              <motion.div
                key={item.title}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                variants={cardVariants}
                custom={i}
                className="group relative h-full overflow-hidden rounded-3xl border border-white/5 bg-ink-900/50 p-7 transition-all duration-700 ease-silk hover:-translate-y-1.5 hover:border-gold-500/30 hover:bg-ink-900/80"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 -top-24 h-48 bg-radial-gold opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-60"
                />

                <div className="relative">
                  <div className="relative inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-gold-500/30 bg-gradient-to-br from-ink-700 to-ink-900 text-gold-300 transition-all duration-500 ease-silk group-hover:rotate-[-6deg] group-hover:border-gold-300 group-hover:text-gold-200">
                    <Icon size={22} strokeWidth={1.4} />
                    <span className="absolute inset-0 rounded-2xl bg-gold-400/0 transition-colors duration-500 group-hover:bg-gold-400/10" />
                  </div>

                  <h3 className="mt-6 font-display text-xl text-cream-50">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-cream-200/65">{item.description}</p>

                  <div className="mt-7 flex items-center gap-3">
                    <span className="font-accent text-xs italic tracking-wider text-gold-300/80">0{i + 1}</span>
                    <span className="h-px flex-1 bg-gradient-to-r from-gold-500/40 to-transparent" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
