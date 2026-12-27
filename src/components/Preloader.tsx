import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export function Preloader() {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 740;
    let raf = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.round(eased * 100));
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setDone(true), 120);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#111410] text-[#E8E9DF] px-6 py-7 sm:px-10 sm:py-8"
        >
          <div className="flex items-center justify-between font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.2em] text-[#858B7D]">
            <span>BR — AI ENG.</span>
            <span>NEW DELHI</span>
          </div>

          <div className="flex flex-col items-start">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="font-[family-name:var(--font-serif)] italic text-2xl sm:text-3xl text-[#C5F467]"
            >
              Bhavya Rattan
            </motion.p>
            <div className="mt-3 w-full h-[1px] bg-white/15 overflow-hidden">
              <motion.div
                style={{ scaleX: count / 100 }}
                className="h-full origin-left bg-[#C5F467]"
              />
            </div>
          </div>

          <div className="flex items-end justify-between">
            <span className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.18em] text-[#858B7D]">
              Loading neural lab...
            </span>
            <span className="font-[family-name:var(--font-display)] text-6xl sm:text-8xl font-bold tracking-[-0.05em] tabular-nums leading-none text-[#E8E9DF]">
              {String(count).padStart(2, '0')}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
