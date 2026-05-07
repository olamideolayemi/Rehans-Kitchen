import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 },
  }),
};

export default function SectionHeader({
  eyebrow,
  title,
  script,
  description,
  align = 'center',
}) {
  const alignmentText = align === 'center' ? 'text-center' : 'text-left';
  const alignmentItems = align === 'center' ? 'items-center' : 'items-start';
  const eyebrowClass = align === 'center' ? 'eyebrow eyebrow-center' : 'eyebrow';

  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      className={`flex flex-col gap-5 ${alignmentItems} ${alignmentText}`}
    >
      {eyebrow && (
        <motion.span variants={fadeUp} custom={0} className={eyebrowClass}>
          {eyebrow}
        </motion.span>
      )}
      <motion.h2 variants={fadeUp} custom={1} className="heading-display max-w-3xl">
        {title}
        {script && (
          <>
            {' '}
            <span className="heading-script">{script}</span>
          </>
        )}
      </motion.h2>
      {description && (
        <motion.p
          variants={fadeUp}
          custom={2}
          className="max-w-2xl text-base leading-relaxed text-cream-200/70 md:text-lg"
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}
