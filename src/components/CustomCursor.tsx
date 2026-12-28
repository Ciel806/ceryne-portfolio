import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

type CursorVariant = 'default' | 'pointer' | 'drag' | 'view';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>('default');

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const ringX = useSpring(rawX, { stiffness: 360, damping: 28, mass: 0.4 });
  const ringY = useSpring(rawY, { stiffness: 360, damping: 28, mass: 0.4 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    const handleMove = (e: PointerEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest('[data-cursor]') as HTMLElement | null;
      const interactiveEl = target?.closest('a, button, input, textarea, [role="button"]');

      if (cursorEl) {
        const mode = cursorEl.getAttribute('data-cursor') as CursorVariant;
        setVariant(mode || 'pointer');
      } else if (interactiveEl) {
        setVariant('pointer');
      } else {
        setVariant('default');
      }
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerleave', handleLeave);
    document.addEventListener('pointerenter', handleEnter);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerleave', handleLeave);
      document.removeEventListener('pointerenter', handleEnter);
    };
  }, [rawX, rawY]);

  if (!enabled) return null;

  const isLabeled = variant === 'drag' || variant === 'view';
  const ringSize = isLabeled ? 64 : variant === 'pointer' ? 40 : 20;

  return (
    <div className="pointer-events-none fixed inset-0 z-[100]" aria-hidden="true">
      {/* Center pinpoint dot */}
      <motion.div
        className="fixed left-0 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0A0A0A]"
        style={{ x: rawX, y: rawY }}
        animate={{
          opacity: visible && !isLabeled ? 1 : 0,
          scale: variant === 'pointer' ? 0.6 : 1,
        }}
        transition={{ duration: 0.15 }}
      />

      {/* Spring follower ring / pill */}
      <motion.div
        className="fixed left-0 top-0 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border text-[10px] font-mono uppercase tracking-widest"
        style={{ x: ringX, y: ringY }}
        animate={{
          width: ringSize,
          height: ringSize,
          opacity: visible ? 1 : 0,
          backgroundColor: isLabeled
            ? 'rgba(10, 10, 10, 0.92)'
            : variant === 'pointer'
              ? 'rgba(10, 10, 10, 0.06)'
              : 'rgba(255, 255, 255, 0.0)',
          borderColor: isLabeled
            ? 'rgba(10, 10, 10, 0.92)'
            : variant === 'pointer'
              ? 'rgba(10, 10, 10, 0.35)'
              : 'rgba(10, 10, 10, 0.45)',
          color: '#FFFFFF',
        }}
        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
      >
        {variant === 'drag' && 'DRAG'}
        {variant === 'view' && 'VIEW'}
      </motion.div>
    </div>
  );
}
