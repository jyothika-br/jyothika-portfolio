import { Cloud, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/80 bg-[#040812]">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5 text-center sm:text-left">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
              <Cloud className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-medium text-slate-200">
                Designed and built by {PERSONAL_INFO.name}
              </p>
              <p className="text-xs text-slate-500">
                © {year} · {PERSONAL_INFO.location}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3.5 py-2 text-xs font-medium text-slate-300 hover:border-cyan-400/40 hover:text-cyan-200 transition-colors"
              aria-label="GitHub profile"
            >
              <GithubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>

            {PERSONAL_INFO.linkedin ? (
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3.5 py-2 text-xs font-medium text-slate-300 hover:border-cyan-400/40 hover:text-cyan-200 transition-colors"
                aria-label="LinkedIn profile"
              >
                <LinkedinIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
            ) : (
              <span
                className="inline-flex items-center gap-2 rounded-lg border border-dashed border-slate-800 bg-slate-900/40 px-3.5 py-2 text-xs text-slate-500"
                title="LinkedIn URL will be added later"
              >
                <LinkedinIcon className="h-4 w-4" />
                <span>LinkedIn (Add later)</span>
              </span>
            )}

            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3.5 py-2 text-xs font-medium text-slate-300 hover:border-cyan-400/40 hover:text-cyan-200 transition-colors"
              aria-label="Send email"
            >
              <Mail className="h-4 w-4" />
              <span>Email</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
