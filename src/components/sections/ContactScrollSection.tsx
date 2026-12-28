import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  RefreshCw,
} from 'lucide-react';
import { GithubProfileData, PROFILE } from '../../data/portfolio';

interface ContactScrollSectionProps {
  githubProfile: GithubProfileData;
  isGithubLoading: boolean;
  isGithubLive: boolean;
  onRefreshGithub: () => void;
  onOpenGithub: () => void;
}

function WipeLinkCard({
  href,
  label,
  value,
  icon,
}: {
  href: string;
  label: string;
  value: string;
  icon: React.ReactNode;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-cursor="pointer"
      className="relative flex flex-col justify-between overflow-hidden rounded-none border border-zinc-200 bg-white/90 p-6 backdrop-blur-md transition-colors hover:border-[#0A0A0A]"
    >
      <motion.span
        aria-hidden="true"
        initial={{ y: '102%' }}
        animate={{ y: hovered ? '0%' : '102%' }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0 bg-[#0A0A0A]"
      />

      <div className="relative z-10 flex items-center justify-between">
        <span className={`transition-colors duration-200 ${hovered ? 'text-white' : 'text-[#0A0A0A]'}`}>
          {icon}
        </span>
        <motion.span
          animate={{ x: hovered ? 3 : 0, y: hovered ? -3 : 0 }}
          transition={{ type: 'spring', stiffness: 360, damping: 22 }}
          className={`transition-colors duration-200 ${hovered ? 'text-white' : 'text-zinc-400'}`}
        >
          <ArrowUpRight className="h-4 w-4" />
        </motion.span>
      </div>

      <div className="relative z-10 mt-8">
        <h3
          className={`font-display text-xl font-bold tracking-tight transition-colors duration-200 ${
            hovered ? 'text-white' : 'text-[#0A0A0A]'
          }`}
        >
          {label}
        </h3>
        <p
          className={`mt-1 truncate font-mono text-xs transition-colors duration-200 ${
            hovered ? 'text-white/75' : 'text-zinc-500'
          }`}
        >
          {value}
        </p>
      </div>
    </a>
  );
}

export function ContactScrollSection({
  githubProfile,
  isGithubLoading,
  isGithubLive,
  onRefreshGithub,
  onOpenGithub,
}: ContactScrollSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      const input = document.createElement('input');
      input.value = PROFILE.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="relative z-10 w-full px-5 pb-14 pt-24 sm:px-8 sm:pt-32">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10"
        >
          <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
            05
          </p>
          <h2 className="font-display text-4xl font-bold tracking-tight text-[#0A0A0A] sm:text-5xl">
            Contact
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 gap-3.5 md:grid-cols-2"
        >
          {/* Email wide tile */}
          <div className="flex flex-col justify-between rounded-none border border-[#0A0A0A] bg-white/95 p-6 shadow-soft backdrop-blur-md sm:p-8 md:col-span-2">
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
              <span className="inline-flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-[#0A0A0A]" />
                Email
              </span>
              <span>Open to Internships</span>
            </div>

            <a
              href={`mailto:${PROFILE.email}`}
              data-cursor="pointer"
              className="group mt-5 inline-block w-fit font-display text-2xl font-bold tracking-tight text-[#0A0A0A] sm:text-4xl"
            >
              <span>{PROFILE.email}</span>
              <span className="block h-[2px] w-0 bg-[#0A0A0A] transition-all duration-300 ease-out group-hover:w-full" />
            </a>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={handleCopyEmail}
                data-cursor="pointer"
                className="inline-flex items-center gap-1.5 rounded-none bg-[#0A0A0A] px-4 py-2 font-mono text-xs text-white transition hover:bg-zinc-800"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy Email'}
              </button>
              <a
                href={`mailto:${PROFILE.email}`}
                data-cursor="pointer"
                className="inline-flex items-center gap-1 rounded-none border border-zinc-300 bg-white px-4 py-2 font-mono text-xs text-[#0A0A0A] transition hover:border-[#0A0A0A]"
              >
                Open Mail <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* GitHub live REST API tile */}
          <div className="flex flex-col justify-between rounded-none border border-zinc-200 bg-white/90 p-6 backdrop-blur-md transition hover:border-[#0A0A0A] md:col-span-2">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-none bg-[#0A0A0A] text-white">
                  <Github className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-display text-lg font-bold text-[#0A0A0A]">
                      @{githubProfile.login}
                    </h3>
                    <span
                      className={`rounded-none border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                        isGithubLive
                          ? 'border-[#0A0A0A] bg-[#0A0A0A] text-white'
                          : 'border-zinc-200 bg-zinc-50 text-zinc-600'
                      }`}
                    >
                      {isGithubLive ? 'Live' : 'Cached'}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-500">{githubProfile.bio}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 font-mono text-xs text-zinc-600">
                <span>
                  <strong className="text-[#0A0A0A]">{githubProfile.public_repos}</strong> repos
                </span>
                <span>
                  <strong className="text-[#0A0A0A]">{githubProfile.followers}</strong> followers
                </span>
                <button
                  type="button"
                  onClick={onRefreshGithub}
                  aria-label="Refresh GitHub data"
                  data-cursor="pointer"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-none border border-zinc-200 bg-white text-[#0A0A0A] transition hover:border-[#0A0A0A]"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${isGithubLoading ? 'animate-spin' : ''}`} />
                </button>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={onOpenGithub}
                data-cursor="view"
                className="inline-flex items-center gap-1.5 rounded-none bg-[#0A0A0A] px-4 py-2 font-mono text-xs text-white transition hover:bg-zinc-800"
              >
                View Repos <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
              <a
                href={githubProfile.html_url}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="pointer"
                className="inline-flex items-center gap-1 rounded-none border border-zinc-300 bg-white px-4 py-2 font-mono text-xs text-[#0A0A0A] transition hover:border-[#0A0A0A]"
              >
                GitHub Profile <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <WipeLinkCard
            href={PROFILE.links.linkedin}
            label="LinkedIn"
            value="in/ceryne-ceryne-570b602b5"
            icon={<Linkedin className="h-5 w-5" />}
          />

          <WipeLinkCard
            href={PROFILE.links.canvaPortfolio}
            label="Portfolio"
            value="canva.link/yhydm9tzkrk17zd"
            icon={<ArrowUpRight className="h-5 w-5" />}
          />
        </motion.div>

        <footer className="mt-14 flex flex-col items-center justify-between gap-2 border-t border-zinc-200/80 pt-6 font-mono text-[11px] text-zinc-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Ceryne · {PROFILE.location}</p>
          <a
            href="#home"
            data-cursor="pointer"
            className="transition hover:text-[#0A0A0A]"
          >
            Back to top ↑
          </a>
        </footer>
      </div>
    </section>
  );
}
