import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import { MARQUEE_ROW_ONE, MARQUEE_ROW_TWO, SKILLS, SkillItem } from '../../data/portfolio';

type FilterCategory = 'All' | SkillItem['category'];

const FILTER_TABS: FilterCategory[] = ['All', 'Frontend', 'Backend', 'Tools'];

function VelocityMarquee({
  items,
  baseVelocity,
  outlined = false,
}: {
  items: string[];
  baseVelocity: number;
  outlined?: boolean;
}) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 350 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 4], { clamp: false });
  const isPausedRef = useRef(false);

  const x = useTransform(baseX, (v) => {
    const wrapped = (((v % 50) + 50) % 50) - 50;
    return `${wrapped}%`;
  });

  useAnimationFrame((_t, delta) => {
    if (isPausedRef.current) return;
    const capped = Math.min(delta, 50);
    const boost = Math.min(3.5, Math.abs(velocityFactor.get()));
    const dir = baseVelocity < 0 ? -1 : 1;
    baseX.set(baseX.get() + dir * (Math.abs(baseVelocity) + boost * 1.4) * (capped / 1000));
  });

  const repeated = [...items, ...items];

  return (
    <div
      className="relative flex w-full overflow-hidden py-2"
      onMouseEnter={() => {
        isPausedRef.current = true;
      }}
      onMouseLeave={() => {
        isPausedRef.current = false;
      }}
    >
      <motion.div style={{ x }} className="flex shrink-0 items-center gap-3 pr-3">
        {repeated.map((label, idx) => (
          <span
            key={`${label}-${idx}`}
            className={`inline-flex shrink-0 items-center gap-3 whitespace-nowrap rounded-none border px-5 py-2 font-display text-base font-medium tracking-tight transition sm:text-xl ${
              outlined
                ? 'border-zinc-300 bg-white/85 text-zinc-700 backdrop-blur-sm hover:border-[#0A0A0A] hover:text-[#0A0A0A]'
                : 'border-[#0A0A0A] bg-[#0A0A0A] text-white hover:bg-zinc-800'
            }`}
          >
            {label}
            <span
              className={`h-1.5 w-1.5 ${outlined ? 'bg-zinc-300' : 'bg-white/40'}`}
            />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export function SkillsScrollSection() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('All');

  const filtered =
    activeFilter === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeFilter);

  return (
    <section id="skills" className="relative z-10 w-full overflow-x-clip py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"
        >
          <div>
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
              03
            </p>
            <h2 className="font-display text-4xl font-bold tracking-tight text-[#0A0A0A] sm:text-5xl">
              Skills
            </h2>
          </div>

          <div className="inline-flex w-fit items-center gap-1 rounded-none border border-[#0A0A0A]/25 bg-white/90 p-1 backdrop-blur-md">
            {FILTER_TABS.map((tab) => {
              const active = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveFilter(tab)}
                  data-cursor="pointer"
                  className={`relative rounded-none px-3.5 py-1.5 text-xs font-medium transition-colors sm:px-4 ${
                    active ? 'text-white' : 'text-zinc-600 hover:text-[#0A0A0A]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skills-tab"
                      className="absolute inset-0 rounded-none bg-[#0A0A0A]"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Scroll-velocity opposing marquees */}
      <div className="mb-10 w-full border-y border-zinc-200/80 bg-white/50 py-3 backdrop-blur-[2px]">
        <VelocityMarquee items={MARQUEE_ROW_ONE} baseVelocity={-2.8} />
        <VelocityMarquee items={MARQUEE_ROW_TWO} baseVelocity={2.4} outlined />
      </div>

      {/* Sharp filterable skill grid */}
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <motion.div
          layout
          className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((skill) => (
              <motion.div
                layout
                key={skill.name}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                whileHover={{ y: -3 }}
                className="group flex items-center justify-between gap-2 rounded-none border border-zinc-200/90 bg-white/90 px-4 py-3.5 backdrop-blur-md transition-colors hover:border-[#0A0A0A] hover:shadow-soft"
              >
                <span className="font-display text-sm font-bold text-[#0A0A0A] sm:text-base">
                  {skill.name}
                </span>
                <span className="shrink-0 rounded-none border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-zinc-500 transition-colors group-hover:border-[#0A0A0A] group-hover:bg-[#0A0A0A] group-hover:text-white">
                  {skill.category}
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
