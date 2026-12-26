import { AnimatePresence, motion } from 'motion/react';

/** The answer under a form. It moves in, so that it is noticed. */
export function Reply({ reply }) {
  return (
    <div role="status" aria-live="polite">
      <AnimatePresence mode="wait">
        {reply && (
          <motion.p key={reply.text} className={`reply is-${reply.kind}`} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ type: 'spring', bounce: 0.3, duration: 0.5 }}>
            {reply.text}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
