import { ArrowDownRight, Download, Mail, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { PERSONAL_INFO } from '../data/portfolioData';
import HeroVisual from './HeroVisual';

export default function Hero({ onResumeClick }) {
  return (
    <section
      id="top"
      className="relative pt-28 pb-20 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 overflow-hidden"
    >
      {/* Background grid and subtle glow */}
      <div className="pointer-events-none absolute inset-0 bg-tech-grid" aria-hidden="true" />
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[520px] w-[900px] rounded-full bg-gradient-to-b from-blue-600/18 via-cyan-500/8 to-transparent blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left column: intro & CTAs */}
          <div className="lg:col-span-7">
            {/* Fresher availability badge */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-medium text-cyan-200 mb-6">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-300" />
              </span>
              {PERSONAL_INFO.statusBadge}
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-white leading-[1.12]">
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-300 bg-clip-text text-transparent">
                {PERSONAL_INFO.name}
              </span>
            </h1>

            <p className="mt-4 text-xl sm:text-2xl font-display font-semibold text-cyan-300/95 tracking-tight">
              {PERSONAL_INFO.heroSubtitle}
            </p>

            <p className="mt-5 max-w-xl text-base sm:text-lg text-slate-300 leading-relaxed">
              {PERSONAL_INFO.heroIntro}
            </p>

            <div className="mt-4 inline-flex items-center gap-2 text-sm text-slate-400">
              <MapPin className="h-4 w-4 text-cyan-400/80" />
              <span>{PERSONAL_INFO.location}</span>
            </div>

            {/* Action buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="glow-btn-primary inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white transition-all hover:brightness-110"
              >
                <span>View My Projects</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              {PERSONAL_INFO.resumeUrl ? (
                <a
                  href={PERSONAL_INFO.resumeUrl}
                  download="Jyothika_resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/75 px-5 py-3 text-sm font-semibold text-slate-100 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Resume</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onResumeClick}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/75 px-5 py-3 text-sm font-semibold text-slate-100 transition-colors hover:border-cyan-400/50 hover:text-cyan-200 cursor-pointer"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Resume</span>
                </button>
              )}

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/35 bg-cyan-500/10 px-5 py-3 text-sm font-semibold text-cyan-200 transition-colors hover:bg-cyan-500/20 hover:border-cyan-400/60"
              >
                <Mail className="h-4 w-4" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social links */}
            <div className="mt-8 flex flex-wrap items-center gap-3 pt-6 border-t border-slate-800/80">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/60 px-3.5 py-2 text-sm text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-white"
              >
                <GithubIcon className="h-4 w-4 text-cyan-300" />
                <span>GitHub</span>
              </a>

              {PERSONAL_INFO.linkedin ? (
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/60 px-3.5 py-2 text-sm text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-white"
                >
                  <LinkedinIcon className="h-4 w-4 text-blue-400" />
                  <span>LinkedIn</span>
                </a>
              ) : (
                <span
                  className="inline-flex items-center gap-2 rounded-lg border border-dashed border-slate-700/80 bg-slate-900/40 px-3.5 py-2 text-sm text-slate-400"
                  title="LinkedIn URL will be added later"
                >
                  <LinkedinIcon className="h-4 w-4 text-slate-500" />
                  <span>LinkedIn</span>
                  <span className="text-[11px] font-mono text-slate-500">
                    (Add later)
                  </span>
                </span>
              )}

              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/60 px-3.5 py-2 text-sm text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-white"
              >
                <Mail className="h-4 w-4 text-cyan-300" />
                <span className="hidden sm:inline">{PERSONAL_INFO.email}</span>
                <span className="sm:hidden">Email</span>
              </a>
            </div>
          </div>

          {/* Right column: profile visual */}
          <div className="lg:col-span-5">
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
