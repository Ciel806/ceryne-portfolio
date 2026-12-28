import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import { DEFAULT_DOT_CONFIG, DotGridConfig } from '../data/portfolio';

interface TopHoverNavProps {
  dotConfig: DotGridConfig;
  onDotConfigChange: (next: DotGridConfig) => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'awards', label: 'Awards' },
  { id: 'contact', label: 'Contact' },
];

export function TopHoverNav({ dotConfig, onDotConfigChange }: TopHoverNavProps) {
  const [navVisible, setNavVisible] = useState(false);
  const [navHovered, setNavHovered] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [settingsOpen, setSettingsOpen] = useState(false);

  const touchStartYRef = useRef<number | null>(null);
  const pointerNearTopRef = useRef(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  // Scroll-spy for active nav pill
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.05, 0.25, 0.5],
      }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Desktop: reveal pill nav when cursor approaches top edge
  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const nearTop = e.clientY <= 92;
      pointerNearTopRef.current = nearTop;
      if (nearTop) {
        setNavVisible(true);
      } else if (!navHovered) {
        setNavVisible(false);
      }
    };

    const handleMouseLeave = () => {
      pointerNearTopRef.current = false;
      if (!navHovered) setNavVisible(false);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [navHovered]);

  // Mobile: reveal pill nav when sliding down near the top, hide on upward swipe
  useEffect(() => {
    const onTouchStart = (e: TouchEvent) => {
      touchStartYRef.current = e.touches[0]?.clientY ?? null;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (touchStartYRef.current === null) return;
      const currentY = e.touches[0]?.clientY ?? 0;
      const dy = currentY - touchStartYRef.current;

      if (touchStartYRef.current <= 150 && dy > 24) {
        setNavVisible(true);
      } else if (dy < -24 && navVisible) {
        setNavVisible(false);
      }
    };

    const onTouchEnd = () => {
      touchStartYRef.current = null;
    };

    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [navVisible]);

  const handleJump = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setActiveId(id);
    setNavVisible(false);
    setNavHovered(false);
  };

  const updateField = <K extends keyof DotGridConfig>(key: K, value: DotGridConfig[K]) => {
    onDotConfigChange({ ...dotConfig, [key]: value });
  };

  return (
    <>
      {/* Top thin scroll-progress hairline */}
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-[#0A0A0A]"
        aria-hidden="true"
      />

      {/* Minimal fixed corner anchors: Ceryne (left) & Background (right) */}
      <header className="pointer-events-none fixed left-0 right-0 top-0 z-40 flex items-center justify-between px-4 py-4 sm:px-7 sm:py-5">
        <button
          type="button"
          onClick={() => handleJump('home')}
          data-cursor="pointer"
          className="pointer-events-auto inline-flex items-center gap-2 bg-white/75 px-2 py-1 font-display text-base font-bold tracking-tight text-[#0A0A0A] backdrop-blur-sm transition-opacity hover:opacity-70 sm:text-lg"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-[#0A0A0A]" />
          Ceryne
        </button>

        {/* Mobile subtle top-center pull handle */}
        <button
          type="button"
          onClick={() => setNavVisible((v) => !v)}
          aria-label="Toggle navigation"
          className="pointer-events-auto flex h-6 w-14 items-center justify-center md:hidden"
        >
          <span className="block h-1 w-10 rounded-full bg-[#0A0A0A]/25" />
        </button>

        {/* Right sharp BACKGROUND button + settings popover */}
        <div className="pointer-events-auto relative">
          <button
            type="button"
            onClick={() => setSettingsOpen((prev) => !prev)}
            aria-label="Background settings"
            data-cursor="pointer"
            className={`inline-flex items-center gap-1.5 rounded-none border px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider backdrop-blur-md transition ${
              settingsOpen
                ? 'border-[#0A0A0A] bg-[#0A0A0A] text-white'
                : 'border-zinc-300 bg-white/85 text-zinc-700 hover:border-[#0A0A0A] hover:text-[#0A0A0A]'
            }`}
          >
            {settingsOpen ? (
              <X className="h-3.5 w-3.5" />
            ) : (
              <SlidersHorizontal className="h-3.5 w-3.5" />
            )}
            <span className="hidden sm:inline">Background</span>
          </button>

          <AnimatePresence>
            {settingsOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.96 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="absolute right-0 top-[calc(100%+10px)] z-50 w-64 rounded-none border border-[#0A0A0A] bg-white/95 p-4 shadow-lift backdrop-blur-md"
              >
                <div className="mb-3 flex items-center justify-between">
                  <div>
                    <p className="font-display text-xs font-semibold uppercase tracking-wider text-[#0A0A0A]">
                      Background
                    </p>
                    <p className="text-[11px] text-zinc-500">Dot grid settings</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDotConfigChange(DEFAULT_DOT_CONFIG)}
                    data-cursor="pointer"
                    className="inline-flex items-center gap-1 rounded-none border border-zinc-200 px-2 py-1 font-mono text-[10px] text-zinc-600 transition hover:border-[#0A0A0A] hover:text-[#0A0A0A]"
                  >
                    <RotateCcw className="h-2.5 w-2.5" />
                    Reset
                  </button>
                </div>

                <div className="space-y-3">
                  <label className="block">
                    <div className="mb-1 flex justify-between font-mono text-[10px] text-zinc-600">
                      <span>SPACING</span>
                      <span>{dotConfig.gap}px</span>
                    </div>
                    <input
                      type="range"
                      min={18}
                      max={44}
                      step={2}
                      value={dotConfig.gap}
                      onChange={(e) => updateField('gap', Number(e.target.value))}
                      className="dot-slider"
                    />
                  </label>

                  <label className="block">
                    <div className="mb-1 flex justify-between font-mono text-[10px] text-zinc-600">
                      <span>RADIUS</span>
                      <span>{dotConfig.lensRadius}px</span>
                    </div>
                    <input
                      type="range"
                      min={90}
                      max={280}
                      step={5}
                      value={dotConfig.lensRadius}
                      onChange={(e) => updateField('lensRadius', Number(e.target.value))}
                      className="dot-slider"
                    />
                  </label>

                  <label className="block">
                    <div className="mb-1 flex justify-between font-mono text-[10px] text-zinc-600">
                      <span>SPREAD</span>
                      <span>{dotConfig.pushStrength}px</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={34}
                      step={1}
                      value={dotConfig.pushStrength}
                      onChange={(e) => updateField('pushStrength', Number(e.target.value))}
                      className="dot-slider"
                    />
                  </label>

                  <label className="block">
                    <div className="mb-1 flex justify-between font-mono text-[10px] text-zinc-600">
                      <span>DOT SIZE</span>
                      <span>{dotConfig.maxRadius.toFixed(1)}px</span>
                    </div>
                    <input
                      type="range"
                      min={2}
                      max={7}
                      step={0.2}
                      value={dotConfig.maxRadius}
                      onChange={(e) => updateField('maxRadius', Number(e.target.value))}
                      className="dot-slider"
                    />
                  </label>

                  <div className="flex items-center justify-between border-t border-zinc-100 pt-2.5">
                    <span className="font-mono text-[10px] uppercase text-zinc-600">
                      Click Ripple
                    </span>
                    <button
                      type="button"
                      onClick={() => updateField('ripplesEnabled', !dotConfig.ripplesEnabled)}
                      aria-pressed={dotConfig.ripplesEnabled}
                      data-cursor="pointer"
                      className={`relative h-5 w-9 rounded-none border transition-colors ${
                        dotConfig.ripplesEnabled
                          ? 'border-[#0A0A0A] bg-[#0A0A0A]'
                          : 'border-zinc-300 bg-zinc-200'
                      }`}
                    >
                      <motion.span
                        className="absolute left-0.5 top-0.5 h-3.5 w-3.5 rounded-none bg-white shadow-sm"
                        animate={{ x: dotConfig.ripplesEnabled ? 16 : 0 }}
                        transition={{ type: 'spring', stiffness: 500, damping: 32 }}
                      />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Flexbox-centered wrapper so Framer Motion y-animation never overrides horizontal centering */}
      <div className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-3">
        <motion.nav
          aria-label="Primary navigation"
          onMouseEnter={() => {
            setNavHovered(true);
            setNavVisible(true);
          }}
          onMouseLeave={() => {
            setNavHovered(false);
            if (!pointerNearTopRef.current) {
              setNavVisible(false);
            }
          }}
          initial={{ y: -96, opacity: 0 }}
          animate={{
            y: navVisible ? 0 : -96,
            opacity: navVisible ? 1 : 0,
          }}
          transition={{ type: 'spring', stiffness: 320, damping: 30 }}
          className={`no-scrollbar flex max-w-full items-center gap-0.5 overflow-x-auto rounded-full border border-[#0A0A0A] bg-white/95 p-1.5 shadow-soft backdrop-blur-md ${
            navVisible ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleJump(item.id)}
                data-cursor="pointer"
                className={`relative shrink-0 rounded-full px-3.5 py-2 text-xs font-medium transition-colors sm:px-5 ${
                  isActive ? 'text-white' : 'text-[#0A0A0A] hover:text-zinc-600'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="top-nav-pill"
                    className="absolute inset-0 rounded-full bg-[#0A0A0A]"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </motion.nav>
      </div>
    </>
  );
}
