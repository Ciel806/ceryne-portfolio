import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';

const SEGMENTS = [
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'awards', label: 'Awards' },
  { id: 'contact', label: 'Contact' },
];

const CX = 160;
const CY = 160;
const INNER_R = 88;
const OUTER_R = 126;
const GAP_DEG = 8;

function polar(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function arcSector(
  cx: number,
  cy: number,
  innerR: number,
  outerR: number,
  startDeg: number,
  endDeg: number
) {
  const os = polar(cx, cy, outerR, startDeg);
  const oe = polar(cx, cy, outerR, endDeg);
  const ie = polar(cx, cy, innerR, endDeg);
  const is = polar(cx, cy, innerR, startDeg);
  const la = endDeg - startDeg > 180 ? 1 : 0;
  return `M ${os.x.toFixed(2)} ${os.y.toFixed(2)} A ${outerR} ${outerR} 0 ${la} 1 ${oe.x.toFixed(2)} ${oe.y.toFixed(2)} L ${ie.x.toFixed(2)} ${ie.y.toFixed(2)} A ${innerR} ${innerR} 0 ${la} 0 ${is.x.toFixed(2)} ${is.y.toFixed(2)} Z`;
}

export function HomeSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hoveredSeg, setHoveredSeg] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -48]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const stepDeg = 360 / SEGMENTS.length;

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative z-10 flex min-h-[100dvh] w-full flex-col items-center justify-center px-5 py-20 text-center"
    >
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="flex flex-col items-center"
      >
        {/* Interactive 5-segment circlet */}
        <div className="relative flex h-[235px] w-[235px] items-center justify-center sm:h-[290px] sm:w-[290px]">
          <motion.svg
            viewBox="0 0 320 320"
            className="pointer-events-none absolute inset-0 h-full w-full"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 52, ease: 'linear' }}
            aria-hidden="true"
          >
            <circle
              cx={CX}
              cy={CY}
              r={150}
              fill="none"
              stroke="#D4D4D8"
              strokeWidth="1"
              strokeDasharray="3 6"
            />
          </motion.svg>

          <motion.svg
            viewBox="0 0 320 320"
            style={{ rotate: ringRotate }}
            className="pointer-events-none relative h-full w-full overflow-visible"
            aria-hidden="true"
          >
            {SEGMENTS.map((seg, idx) => {
              const startDeg = idx * stepDeg + GAP_DEG / 2;
              const endDeg = (idx + 1) * stepDeg - GAP_DEG / 2;
              const midDeg = idx * stepDeg + stepDeg / 2;
              const rad = ((midDeg - 90) * Math.PI) / 180;
              const push = hoveredSeg === idx ? 10 : 0;
              const tx = Math.cos(rad) * push;
              const ty = Math.sin(rad) * push;

              const isPrimary = idx === 0;
              const fill =
                hoveredSeg === idx
                  ? '#0A0A0A'
                  : isPrimary
                    ? '#0A0A0A'
                    : '#E4E4E7';

              return (
                <motion.path
                  key={seg.id}
                  d={arcSector(CX, CY, INNER_R, OUTER_R, startDeg, endDeg)}
                  fill={fill}
                  animate={{ x: tx, y: ty }}
                  transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                  onMouseEnter={() => setHoveredSeg(idx)}
                  onMouseLeave={() => setHoveredSeg(null)}
                  onClick={() => scrollToId(seg.id)}
                  className="pointer-events-auto cursor-pointer transition-colors duration-200"
                  data-cursor="pointer"
                />
              );
            })}
          </motion.svg>

          <button
            type="button"
            onClick={() => scrollToId('projects')}
            data-cursor="view"
            className="absolute flex h-[128px] w-[128px] flex-col items-center justify-center rounded-full border border-zinc-200 bg-white/95 shadow-soft backdrop-blur-sm transition-transform duration-200 hover:scale-105 sm:h-[152px] sm:w-[152px]"
          >
            <span className="font-display text-2xl font-bold tracking-tight text-[#0A0A0A] sm:text-3xl">
              Ceryne
            </span>
            <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
              {hoveredSeg !== null ? SEGMENTS[hoveredSeg].label : 'Open'}
            </span>
          </button>
        </div>

        <p className="mt-8 max-w-md bg-white/80 px-3 py-1.5 text-sm leading-relaxed text-zinc-600 backdrop-blur-[2px]">
          Third-year Informatics student at {PROFILE.university} · GPA {PROFILE.gpa}. Building web interfaces with React, TypeScript, and Tailwind CSS.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-4 font-mono text-[11px] text-zinc-500">
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="pointer"
            className="inline-flex items-center gap-0.5 transition hover:text-[#0A0A0A]"
          >
            GitHub <ArrowUpRight className="h-3 w-3" />
          </a>
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="pointer"
            className="inline-flex items-center gap-0.5 transition hover:text-[#0A0A0A]"
          >
            LinkedIn <ArrowUpRight className="h-3 w-3" />
          </a>
          <a
            href={PROFILE.links.canvaPortfolio}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="pointer"
            className="inline-flex items-center gap-0.5 transition hover:text-[#0A0A0A]"
          >
            Portfolio <ArrowUpRight className="h-3 w-3" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            data-cursor="pointer"
            className="inline-flex items-center gap-0.5 transition hover:text-[#0A0A0A]"
          >
            Email <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>

        <motion.button
          type="button"
          onClick={() => scrollToId('projects')}
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          data-cursor="pointer"
          className="mt-10 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-400 transition hover:text-[#0A0A0A]"
        >
          Scroll <ArrowDown className="h-3 w-3" />
        </motion.button>
      </motion.div>
    </section>
  );
}
