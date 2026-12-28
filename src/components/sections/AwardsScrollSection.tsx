import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, Trophy } from 'lucide-react';
import { COMPETITIONS } from '../../data/portfolio';

export function AwardsScrollSection() {
  const [openId, setOpenId] = useState<string | null>(COMPETITIONS[0].id);

  return (
    <section id="awards" className="relative z-10 w-full px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10"
        >
          <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
            04
          </p>
          <h2 className="font-display text-4xl font-bold tracking-tight text-[#0A0A0A] sm:text-5xl">
            Competitions
          </h2>
        </motion.div>

        <div className="overflow-hidden rounded-none border border-[#0A0A0A] bg-white/90 shadow-soft backdrop-blur-md">
          {COMPETITIONS.map((comp, idx) => {
            const isOpen = openId === comp.id;
            return (
              <motion.div
                key={comp.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className={`relative ${idx !== 0 ? 'border-t border-zinc-200/80' : ''}`}
              >
                {isOpen && (
                  <motion.span
                    layoutId="award-bar"
                    className="absolute bottom-0 left-0 top-0 w-1 bg-[#0A0A0A]"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}

                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : comp.id)}
                  data-cursor="pointer"
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition hover:bg-zinc-50/70 sm:px-7"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <span className="font-mono text-xs text-zinc-400">{comp.index}</span>
                    <div className="min-w-0">
                      <h3 className="truncate font-display text-lg font-bold tracking-tight text-[#0A0A0A] sm:text-xl">
                        {comp.name}
                      </h3>
                      <p className="font-mono text-[11px] text-zinc-500">
                        {comp.year} · {comp.category === 'Hackathon' ? 'Hackathon' : 'CTF'}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-3">
                    <span className="hidden items-center gap-1 rounded-none border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-600 sm:inline-flex">
                      <Trophy className="h-2.5 w-2.5" />
                      {comp.role}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-none border transition ${
                        isOpen
                          ? 'border-[#0A0A0A] bg-[#0A0A0A] text-white'
                          : 'border-zinc-300 text-zinc-600'
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </motion.span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-3 pb-6 pl-12 pr-6 sm:pl-14 sm:pr-8">
                        <p className="font-mono text-xs text-zinc-500">
                          {comp.role} · {comp.organizer}
                        </p>
                        <p className="text-sm leading-relaxed text-zinc-700">
                          {comp.description}
                        </p>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {comp.focus.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-none border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 font-mono text-[10px] text-zinc-700"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
