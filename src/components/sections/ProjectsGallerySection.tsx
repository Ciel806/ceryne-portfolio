import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../../data/portfolio';
import { ProjectWireframePreview } from '../ProjectWireframePreview';

interface ProjectsGallerySectionProps {
  onOpenProject: (project: ProjectItem) => void;
}

function ProjectCard({
  project,
  active,
  onOpen,
}: {
  project: ProjectItem;
  active: boolean;
  onOpen: () => void;
}) {
  return (
    <article
      onClick={onOpen}
      data-cursor="view"
      className={`group flex w-[82vw] max-w-[330px] shrink-0 cursor-pointer flex-col justify-between rounded-none border bg-white/95 p-5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 sm:w-[360px] sm:max-w-none sm:p-6 lg:w-[390px] ${
        active
          ? 'border-[#0A0A0A] shadow-lift'
          : 'border-zinc-300 shadow-soft hover:border-[#0A0A0A]'
      }`}
    >
      <div>
        <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-zinc-500">
          <span>
            {project.index} · {project.year}
          </span>
          <span className="rounded-none border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-zinc-700">
            {project.metricBadge}
          </span>
        </div>

        <div className="mb-4 h-28 w-full overflow-hidden rounded-none border border-zinc-200/90 sm:h-36">
          <ProjectWireframePreview type={project.previewType} active={active} />
        </div>

        <h3 className="font-display text-xl font-bold tracking-tight text-[#0A0A0A] sm:text-2xl">
          {project.title}
        </h3>
        <p className="mt-0.5 text-xs text-zinc-500">{project.subtitle}</p>
        <p className="mt-2.5 text-xs leading-relaxed text-zinc-600 sm:text-sm">
          {project.summary}
        </p>
      </div>

      <div className="mt-4 space-y-3">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-none border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 font-mono text-[10px] text-zinc-700"
            >
              {tech}
            </span>
          ))}
          {project.stack.length > 4 && (
            <span className="rounded-none border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[10px] text-zinc-500">
              +{project.stack.length - 4}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-zinc-100 pt-3">
          <span className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[#0A0A0A] group-hover:underline">
            Details <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
          <div className="flex items-center gap-3 font-mono text-[11px] text-zinc-500">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-0.5 transition hover:text-[#0A0A0A]"
              >
                Live <ArrowUpRight className="h-3 w-3" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-0.5 transition hover:text-[#0A0A0A]"
              >
                GitHub <ArrowUpRight className="h-3 w-3" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export function ProjectsGallerySection({ onOpenProject }: ProjectsGallerySectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [maxTranslate, setMaxTranslate] = useState(1400);

  // Measure actual horizontal track overflow on every viewport size (mobile & desktop)
  useEffect(() => {
    const measure = () => {
      if (!trackRef.current) return;
      const trackWidth = trackRef.current.scrollWidth;
      const viewportWidth = window.innerWidth;
      setMaxTranslate(Math.max(0, trackWidth - viewportWidth));
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener('resize', measure);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.45,
  });

  // Subtle scroll-velocity momentum skew
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(velocity, { stiffness: 260, damping: 32 });
  const skewX = useTransform(smoothVelocity, [-1800, 0, 1800], [2.5, 0, -2.5]);

  const x = useTransform(smoothProgress, [0, 1], [0, -maxTranslate]);
  const barScaleX = useTransform(smoothProgress, [0, 1], [1 / PROJECTS.length, 1]);

  useMotionValueEvent(smoothProgress, 'change', (v) => {
    const idx = Math.min(
      PROJECTS.length - 1,
      Math.max(0, Math.round(v * (PROJECTS.length - 1)))
    );
    setActiveIdx(idx);
  });

  const scrollToIndex = (idx: number) => {
    if (!sectionRef.current) return;
    const clamped = Math.max(0, Math.min(PROJECTS.length - 1, idx));
    const rect = sectionRef.current.getBoundingClientRect();
    const top = window.scrollY + rect.top;
    const scrollable = sectionRef.current.offsetHeight - window.innerHeight;
    window.scrollTo({
      top: top + (clamped / (PROJECTS.length - 1)) * scrollable,
      behavior: 'smooth',
    });
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative z-10 h-[240vh] w-full sm:h-[260vh]"
    >
      <div className="sticky top-0 flex h-[100dvh] w-full flex-col justify-center overflow-hidden">
        {/* Header aligned cleanly above gallery */}
        <div className="mx-auto mb-5 flex w-full max-w-6xl items-end justify-between px-5 sm:mb-8 sm:px-8">
          <div>
            <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
              01
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#0A0A0A] sm:text-4xl lg:text-5xl">
              Projects
            </h2>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <span className="font-mono text-xs tabular-nums text-zinc-500">
              <strong className="text-[#0A0A0A]">
                {String(activeIdx + 1).padStart(2, '0')}
              </strong>{' '}
              / {String(PROJECTS.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => scrollToIndex(activeIdx - 1)}
              aria-label="Previous project"
              data-cursor="pointer"
              className="inline-flex h-8 w-8 items-center justify-center rounded-none border border-zinc-300 bg-white/90 text-[#0A0A0A] transition hover:border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white sm:h-9 sm:w-9"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollToIndex(activeIdx + 1)}
              aria-label="Next project"
              data-cursor="pointer"
              className="inline-flex h-8 w-8 items-center justify-center rounded-none border border-zinc-300 bg-white/90 text-[#0A0A0A] transition hover:border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white sm:h-9 sm:w-9"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Unified vertical-scroll-driven horizontal card rail (mobile & desktop) */}
        <div className="w-full overflow-hidden py-2 sm:py-3">
          <motion.div
            ref={trackRef}
            style={{ x, skewX }}
            className="flex w-max items-stretch gap-4 px-5 sm:gap-6 sm:px-8 lg:px-14"
          >
            {PROJECTS.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                active={idx === activeIdx}
                onOpen={() => onOpenProject(project)}
              />
            ))}
          </motion.div>
        </div>

        {/* Bottom progress hairline */}
        <div className="mx-auto mt-5 w-full max-w-6xl px-5 sm:mt-8 sm:px-8">
          <div className="h-[2px] w-full overflow-hidden bg-zinc-200">
            <motion.div
              style={{ scaleX: barScaleX }}
              className="h-full origin-left bg-[#0A0A0A]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
