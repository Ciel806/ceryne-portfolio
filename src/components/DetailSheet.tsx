import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, GitFork, Github, RefreshCw, Star, X } from 'lucide-react';
import { GithubProfileData, GithubRepoData, ProjectItem } from '../data/portfolio';
import { ProjectWireframePreview } from './ProjectWireframePreview';

export type SheetState =
  | { type: 'project'; project: ProjectItem }
  | { type: 'github' }
  | null;

interface DetailSheetProps {
  sheet: SheetState;
  onClose: () => void;
  githubProfile: GithubProfileData;
  githubRepos: GithubRepoData[];
  isGithubLoading: boolean;
  isGithubLive: boolean;
  lastSynced: string | null;
  onRefreshGithub: () => void;
}

function formatShortDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString('en-US', {
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return '';
  }
}

export function DetailSheet({
  sheet,
  onClose,
  githubProfile,
  githubRepos,
  isGithubLoading,
  isGithubLive,
  lastSynced,
  onRefreshGithub,
}: DetailSheetProps) {
  useEffect(() => {
    if (!sheet) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [sheet, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {sheet && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-end bg-white/25 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={sheet.type === 'project' ? sheet.project.title : 'GitHub repositories'}
        >
          <motion.div
            initial={{ x: '100%', opacity: 0.7 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0.7 }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-lg flex-col overflow-y-auto border border-[#0A0A0A] bg-white p-6 shadow-lift sm:p-8"
          >
            {sheet.type === 'project' ? (
              <>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                      {sheet.project.index} · {sheet.project.category} · {sheet.project.year}
                    </p>
                    <h3 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#0A0A0A]">
                      {sheet.project.title}
                    </h3>
                    <p className="text-sm text-zinc-500">{sheet.project.subtitle}</p>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close details"
                    data-cursor="pointer"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-zinc-300 text-zinc-600 transition hover:border-[#0A0A0A] hover:text-[#0A0A0A]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-5 h-44 w-full shrink-0 overflow-hidden border border-zinc-200">
                  <ProjectWireframePreview type={sheet.project.previewType} active />
                </div>

                <p className="mt-5 text-sm leading-relaxed text-zinc-600">
                  {sheet.project.summary}
                </p>

                <div className="mt-5">
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                    Highlights
                  </h4>
                  <ul className="mt-2.5 space-y-2">
                    {sheet.project.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-700"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#0A0A0A]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5">
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                    Stack
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {sheet.project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-800"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap gap-2.5 border-t border-zinc-100 pt-5">
                  {sheet.project.liveUrl && (
                    <a
                      href={sheet.project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="pointer"
                      className="inline-flex items-center gap-1.5 border border-[#0A0A0A] bg-[#0A0A0A] px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-800"
                    >
                      Live Site
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                  {sheet.project.repoUrl && (
                    <a
                      href={sheet.project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="pointer"
                      className="inline-flex items-center gap-1.5 border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-[#0A0A0A] transition hover:border-[#0A0A0A]"
                    >
                      <Github className="h-4 w-4" />
                      GitHub
                    </a>
                  )}
                </div>
              </>
            ) : (
              <>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#0A0A0A] text-white">
                      <Github className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-display text-2xl font-bold tracking-tight text-[#0A0A0A]">
                          @{githubProfile.login}
                        </h3>
                        <span
                          className={`border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                            isGithubLive
                              ? 'border-[#0A0A0A] bg-[#0A0A0A] text-white'
                              : 'border-zinc-200 bg-zinc-50 text-zinc-600'
                          }`}
                        >
                          {isGithubLive ? `Live${lastSynced ? ` · ${lastSynced}` : ''}` : 'Cached'}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-zinc-500">{githubProfile.bio}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close GitHub panel"
                    data-cursor="pointer"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-zinc-300 text-zinc-600 transition hover:border-[#0A0A0A] hover:text-[#0A0A0A]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-5 flex items-center justify-between border-y border-zinc-200 py-3">
                  <div className="flex items-center gap-5 font-mono text-xs text-zinc-600">
                    <span>
                      <strong className="text-[#0A0A0A]">{githubProfile.public_repos}</strong> repos
                    </span>
                    <span>
                      <strong className="text-[#0A0A0A]">{githubProfile.followers}</strong> followers
                    </span>
                    <span>
                      <strong className="text-[#0A0A0A]">{githubProfile.following}</strong> following
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={onRefreshGithub}
                    aria-label="Refresh GitHub data"
                    data-cursor="pointer"
                    className="inline-flex h-8 w-8 items-center justify-center border border-zinc-300 text-[#0A0A0A] transition hover:border-[#0A0A0A]"
                  >
                    <RefreshCw className={`h-3.5 w-3.5 ${isGithubLoading ? 'animate-spin' : ''}`} />
                  </button>
                </div>

                <div className="mt-5 space-y-2.5">
                  {githubRepos.map((repo) => (
                    <a
                      key={repo.id}
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="pointer"
                      className="group block border border-zinc-200 bg-white p-4 transition hover:border-[#0A0A0A]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate font-display text-sm font-bold text-[#0A0A0A]">
                          {repo.name}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-zinc-400 transition group-hover:text-[#0A0A0A]" />
                      </div>
                      <p className="mt-1 line-clamp-2 text-xs text-zinc-600">
                        {repo.description || 'No description provided.'}
                      </p>
                      <div className="mt-3 flex items-center justify-between font-mono text-[10px] text-zinc-500">
                        <span>{repo.language || 'Code'}</span>
                        <div className="flex items-center gap-3">
                          <span className="inline-flex items-center gap-1">
                            <Star className="h-3 w-3" />
                            {repo.stargazers_count}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <GitFork className="h-3 w-3" />
                            {repo.forks_count}
                          </span>
                          <span>{formatShortDate(repo.updated_at)}</span>
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
