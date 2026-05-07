import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Calendar } from 'lucide-react';
import { NAV_LINKS } from '../data/content';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ease-silk ${
          scrolled
            ? 'bg-ink-950/75 backdrop-blur-xl border-b border-white/5 shadow-glass'
            : 'bg-transparent'
        }`}
      >
        <nav className="container-luxe flex items-center justify-between py-4 md:py-5" aria-label="Primary">
          <a href="#home" className="group flex items-center gap-3" aria-label="Rehan's Kitchen home">
            <span className="grid h-10 w-10 place-items-center rounded-full border border-gold-500/40 bg-ink-900/60 font-display text-xl italic text-gradient-gold transition-transform duration-500 ease-silk group-hover:rotate-[-6deg]">
              R
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-lg tracking-[0.18em] text-cream-50">REHAN&apos;S</span>
              <span className="font-accent text-[0.65rem] tracking-[0.5em] text-gold-300/80">KITCHEN</span>
            </span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="group relative rounded-full px-4 py-2 text-[0.78rem] font-medium uppercase tracking-[0.22em] text-cream-100/80 transition-colors duration-300 hover:text-gold-200"
                >
                  {link.label}
                  <span className="pointer-events-none absolute inset-x-4 -bottom-px h-px origin-center scale-x-0 bg-gradient-to-r from-transparent via-gold-400 to-transparent transition-transform duration-500 ease-silk group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden lg:block">
            <a
              href="#reservation"
              className="btn btn-primary px-5 py-2.5 text-[0.7rem]"
            >
              <Calendar size={14} strokeWidth={1.8} />
              Reserve
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-cream-100 transition-colors hover:text-gold-300 lg:hidden"
            aria-label="Open menu"
          >
            <Menu size={20} strokeWidth={1.5} />
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-50 lg:hidden"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-ink-950/80 backdrop-blur-md"
              onClick={() => setOpen(false)}
            />

            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-y-0 right-0 flex w-[85%] max-w-sm flex-col overflow-hidden border-l border-white/10 bg-ink-900/95 backdrop-blur-2xl"
            >
              <div className="absolute -top-32 -right-32 h-72 w-72 rounded-full bg-radial-gold blur-3xl" />
              <div className="absolute -bottom-32 -left-32 h-72 w-72 rounded-full bg-radial-ember blur-3xl" />

              <div className="relative flex items-center justify-between p-6">
                <span className="font-display text-base tracking-[0.22em] text-cream-50">REHAN&apos;S KITCHEN</span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-cream-100 transition-colors hover:text-gold-300"
                  aria-label="Close menu"
                >
                  <X size={18} strokeWidth={1.5} />
                </button>
              </div>

              <ul className="relative mt-6 flex flex-col gap-1 px-6">
                {NAV_LINKS.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.15 + i * 0.07,
                      duration: 0.6,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="group flex items-center justify-between border-b border-white/5 py-4 font-display text-2xl text-cream-50 transition-colors hover:text-gold-200"
                    >
                      <span>{link.label}</span>
                      <span className="font-body text-[0.65rem] uppercase tracking-[0.4em] text-gold-300/70">
                        0{i + 1}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>

              <div className="relative mt-auto p-6">
                <a
                  href="#reservation"
                  onClick={() => setOpen(false)}
                  className="btn btn-primary w-full"
                >
                  <Calendar size={16} strokeWidth={1.8} />
                  Reserve a Table
                </a>
                <p className="mt-4 text-center text-[0.65rem] uppercase tracking-[0.4em] text-cream-200/40">
                  est. 2007 · london
                </p>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
