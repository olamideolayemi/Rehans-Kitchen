import { motion, AnimatePresence } from 'framer-motion';
import { Calendar } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function FloatingReserve() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          key="float"
          href="#reservation"
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.96 }}
          className="group fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gradient-to-br from-ink-800 to-ink-900 px-5 py-3 text-xs font-medium uppercase tracking-[0.2em] text-cream-100 shadow-glow backdrop-blur-md md:bottom-10 md:right-10"
          aria-label="Reserve a table"
        >
          <span className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-gold-400/0 via-gold-400/15 to-gold-400/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <Calendar size={16} className="text-gold-300" strokeWidth={1.6} />
          <span className="hidden sm:inline">Reserve</span>
          <span className="sm:hidden">Book</span>
          <span className="relative ml-1 hidden h-1.5 w-1.5 rounded-full bg-gold-300 sm:block">
            <span className="absolute inset-0 animate-ping rounded-full bg-gold-300/70" />
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
