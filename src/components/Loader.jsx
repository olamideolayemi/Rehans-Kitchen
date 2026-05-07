import { motion, AnimatePresence } from 'framer-motion';

export default function Loader({ visible }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink-950"
          aria-hidden="true"
        >
          <div className="absolute inset-0 bg-radial-gold opacity-40" />
          <div className="absolute inset-0 bg-radial-ember opacity-30" />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center gap-6"
          >
            <div className="relative h-20 w-20">
              <motion.div
                className="absolute inset-0 rounded-full border border-gold-500/30"
                animate={{ rotate: 360 }}
                transition={{ duration: 6, ease: 'linear', repeat: Infinity }}
              />
              <motion.div
                className="absolute inset-2 rounded-full border-t border-gold-300"
                animate={{ rotate: -360 }}
                transition={{ duration: 2.4, ease: 'linear', repeat: Infinity }}
              />
              <div className="absolute inset-0 grid place-items-center">
                <span className="font-display text-2xl italic text-gradient-gold">R</span>
              </div>
            </div>

            <div className="flex flex-col items-center">
              <span className="font-display text-lg tracking-[0.3em] text-cream-100">
                REHAN&apos;S KITCHEN
              </span>
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="mt-2 text-[0.65rem] uppercase tracking-[0.5em] text-gold-300/80"
              >
                Setting the table
              </motion.span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
