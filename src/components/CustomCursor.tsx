import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [hoverLabel, setHoverLabel] = useState<string | null>(null);
  const [isLink, setIsLink] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springX = useSpring(cursorX, { stiffness: 460, damping: 32, mass: 0.4 });
  const springY = useSpring(cursorY, { stiffness: 460, damping: 32, mass: 0.4 });

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    const move = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorZone = target?.closest('[data-cursor]') as HTMLElement | null;
      const interactive = target?.closest('a, button, input, textarea');

      if (cursorZone) {
        setHoverLabel(cursorZone.dataset.cursor || null);
        setIsLink(true);
      } else if (interactive) {
        setHoverLabel(null);
        setIsLink(true);
      } else {
        setHoverLabel(null);
        setIsLink(false);
      }
    };

    const leave = () => setVisible(false);

    window.addEventListener('mousemove', move);
    document.addEventListener('mouseleave', leave);
    return () => {
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseleave', leave);
    };
  }, [cursorX, cursorY, visible]);

  if (!visible) return null;

  return (
    <motion.div
      style={{
        x: springX,
        y: springY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        width: hoverLabel ? 76 : isLink ? 34 : 11,
        height: hoverLabel ? 76 : isLink ? 34 : 11,
        backgroundColor: hoverLabel
          ? 'var(--accent)'
          : isLink
          ? 'var(--accent-soft)'
          : 'var(--accent)',
        borderColor: isLink && !hoverLabel ? 'var(--accent)' : 'transparent',
      }}
      transition={{ type: 'spring', stiffness: 360, damping: 26 }}
      className="pointer-events-none fixed top-0 left-0 z-[90] hidden lg:flex items-center justify-center rounded-full border"
    >
      {hoverLabel && (
        <span className="font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--accent-ink)]">
          {hoverLabel}
        </span>
      )}
    </motion.div>
  );
}
