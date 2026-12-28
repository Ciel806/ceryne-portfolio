import { useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Layers, MapPin, Shield, Terminal } from 'lucide-react';
import { EXPERIENCES, ExperienceItem } from '../../data/portfolio';

function ExpIcon({ type }: { type: ExperienceItem['type'] }) {
  switch (type) {
    case 'Leadership':
      return <Shield className="h-3.5 w-3.5" />;
    case 'Development':
      return <Terminal className="h-3.5 w-3.5" />;
    case 'Organization':
      return <Layers className="h-3.5 w-3.5" />;
    case 'Education':
      return <GraduationCap className="h-3.5 w-3.5" />;
  }
}

export function ExperienceTimelineSection() {
  const [activeId, setActiveId] = useState(EXPERIENCES[0].id);

  const jumpToCard = (id: string) => {
    const el = document.getElementById(`exp-${id}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setActiveId(id);
  };

  return (
    <section id="experience" className="relative z-10 w-full px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto grid max-w-5xl items-start gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left sticky architectural index */}
        <div className="lg:sticky lg:top-28 lg:col-span-4">
          <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
            02
          </p>
          <h2 className="font-display text-4xl font-bold tracking-tight text-[#0A0A0A] sm:text-5xl">
            Experience
          </h2>

          <div className="mt-8 hidden space-y-2 lg:block">
            {EXPERIENCES.map((exp) => {
              const isActive = activeId === exp.id;
              return (
                <button
                  key={exp.id}
                  type="button"
                  onClick={() => jumpToCard(exp.id)}
                  data-cursor="pointer"
                  className={`relative flex w-full flex-col border px-4 py-3 text-left transition ${
                    isActive
                      ? 'border-[#0A0A0A] bg-white text-[#0A0A0A]'
                      : 'border-zinc-200 bg-white/75 text-zinc-500 backdrop-blur-sm hover:border-zinc-400 hover:text-[#0A0A0A]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="exp-rail-bar"
                      className="absolute bottom-0 left-0 top-0 w-1 bg-[#0A0A0A]"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="pl-1 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                    {exp.index} · {exp.period}
                  </span>
                  <span className="pl-1 font-display text-sm font-bold">
                    {exp.organization}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right clean vertical cards with scroll-triggered reveals */}
        <div className="space-y-5 lg:col-span-8">
          {EXPERIENCES.map((exp, idx) => (
            <motion.article
              key={exp.id}
              id={`exp-${exp.id}`}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              onViewportEnter={() => setActiveId(exp.id)}
              transition={{
                duration: 0.5,
                delay: idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -3 }}
              className="rounded-none border border-zinc-200 bg-white/95 p-6 shadow-soft backdrop-blur-md transition-colors duration-200 hover:border-[#0A0A0A] sm:p-7"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-none border border-zinc-200 bg-zinc-50 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-700">
                  <ExpIcon type={exp.type} />
                  {exp.type}
                </span>
                <span className="font-mono text-xs text-zinc-500">{exp.period}</span>
              </div>

              <h3 className="font-display text-2xl font-bold tracking-tight text-[#0A0A0A]">
                {exp.organization}
              </h3>
              <p className="mt-1 text-sm font-medium text-zinc-700">{exp.role}</p>

              <div className="mt-1.5 inline-flex items-center gap-1 text-xs text-zinc-500">
                <MapPin className="h-3.5 w-3.5" />
                <span>{exp.location}</span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-zinc-600">{exp.summary}</p>

              <ul className="mt-4 space-y-2">
                {exp.highlights.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-700"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#0A0A0A]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-zinc-100 pt-3.5">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-none border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 font-mono text-[10px] text-zinc-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
