import { motion } from 'framer-motion';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Instagram,
  Facebook,
  Twitter,
  Youtube,
  ArrowUpRight,
  Send,
} from 'lucide-react';
import { CONTACT, NAV_LINKS } from '../data/content';

const SOCIAL_ICONS = { Instagram, Facebook, Twitter, Youtube };

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 },
  }),
};

export default function Footer() {
  return (
    <footer id="contact" className="relative isolate overflow-hidden border-t border-white/5 bg-ink-950 pt-24">
      <div className="absolute -top-40 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-radial-gold opacity-30 blur-3xl" />

      <div className="container-luxe">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 gap-14 pb-16 lg:grid-cols-12 lg:gap-10"
        >
          <motion.div variants={fadeUp} custom={0} className="lg:col-span-4">
            <a href="#home" className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-full border border-gold-500/40 bg-ink-900/60 font-display text-2xl italic text-gradient-gold">
                R
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-xl tracking-[0.18em] text-cream-50">REHAN&apos;S</span>
                <span className="font-accent text-[0.7rem] tracking-[0.5em] text-gold-300/80">KITCHEN</span>
              </span>
            </a>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-cream-200/65">
              A candlelit fine-dining destination in the heart of London&apos;s Old Quarter — small,
              quiet, and intentionally extraordinary.
            </p>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-7 flex max-w-sm items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] p-1.5 pl-5 backdrop-blur-md focus-within:border-gold-400/50"
              aria-label="Subscribe to our newsletter"
            >
              <input
                type="email"
                required
                placeholder="Receive seasonal menus"
                className="w-full bg-transparent text-sm text-cream-100 placeholder:text-cream-200/40 focus:outline-none"
              />
              <button
                type="submit"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-gold-300 to-gold-500 text-ink-950 transition-transform hover:scale-105"
                aria-label="Subscribe"
              >
                <Send size={14} strokeWidth={1.8} />
              </button>
            </form>
          </motion.div>

          <motion.div variants={fadeUp} custom={1} className="lg:col-span-2">
            <h4 className="text-[0.65rem] uppercase tracking-[0.4em] text-gold-300/80">Visit</h4>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-cream-100/80 transition-colors hover:text-gold-200"
                  >
                    {link.label}
                    <ArrowUpRight
                      size={12}
                      strokeWidth={1.6}
                      className="opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={fadeUp} custom={2} className="lg:col-span-3">
            <h4 className="text-[0.65rem] uppercase tracking-[0.4em] text-gold-300/80">Reach Us</h4>
            <ul className="mt-5 space-y-4 text-sm text-cream-100/80">
              <li className="flex gap-3">
                <MapPin size={15} className="mt-0.5 shrink-0 text-gold-300" strokeWidth={1.5} />
                <span>{CONTACT.address}</span>
              </li>
              <li className="flex gap-3">
                <Phone size={15} className="mt-0.5 shrink-0 text-gold-300" strokeWidth={1.5} />
                <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`} className="transition-colors hover:text-gold-200">
                  {CONTACT.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail size={15} className="mt-0.5 shrink-0 text-gold-300" strokeWidth={1.5} />
                <a href={`mailto:${CONTACT.email}`} className="transition-colors hover:text-gold-200">
                  {CONTACT.email}
                </a>
              </li>
            </ul>
          </motion.div>

          <motion.div variants={fadeUp} custom={3} className="lg:col-span-3">
            <h4 className="text-[0.65rem] uppercase tracking-[0.4em] text-gold-300/80">Hours</h4>
            <ul className="mt-5 space-y-3">
              {CONTACT.hours.map((row) => (
                <li key={row.day} className="flex items-center justify-between gap-3 text-sm">
                  <span className="flex items-center gap-2 text-cream-200/70">
                    <Clock size={13} className="text-gold-300/80" strokeWidth={1.5} />
                    {row.day}
                  </span>
                  <span className="font-accent italic text-cream-100">{row.time}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-72 overflow-hidden rounded-3xl border border-white/10"
        >
          <iframe
            title="Map of Rehan's Kitchen"
            src="https://www.openstreetmap.org/export/embed.html?bbox=-0.142%2C51.510%2C-0.130%2C51.518&layer=mapnik"
            className="h-full w-full grayscale-[60%] contrast-[1.05] saturate-[0.7] [filter:invert(0.92)_hue-rotate(180deg)]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-ink-950/60 via-transparent to-ink-950/20 mix-blend-multiply" />
          <div className="pointer-events-none absolute left-6 top-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-ink-950/80 px-4 py-2 text-[0.65rem] uppercase tracking-[0.3em] text-cream-100 backdrop-blur-md">
            <MapPin size={12} className="text-gold-300" strokeWidth={1.5} />
            Old Quarter · London
          </div>
        </motion.div>

        <div className="mt-14 flex flex-col items-center gap-5 border-t border-white/5 py-8 sm:flex-row sm:justify-between">
          <p className="text-xs text-cream-200/45">
            © {new Date().getFullYear()} Rehan&apos;s Kitchen. All rights reserved.
          </p>

          <ul className="flex items-center gap-2">
            {CONTACT.socials.map((s) => {
              const Icon = SOCIAL_ICONS[s.icon];
              return (
                <li key={s.label}>
                  <a
                    href={s.href}
                    aria-label={s.label}
                    className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/[0.02] text-cream-200/70 transition-all duration-300 hover:scale-105 hover:border-gold-400/50 hover:text-gold-200"
                  >
                    <Icon size={14} strokeWidth={1.5} />
                  </a>
                </li>
              );
            })}
          </ul>

          <p className="text-[0.65rem] uppercase tracking-[0.4em] text-cream-200/35">
            Crafted with care
          </p>
        </div>
      </div>
    </footer>
  );
}
