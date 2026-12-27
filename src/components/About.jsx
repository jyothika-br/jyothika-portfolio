import { Briefcase, Compass, GraduationCap, MapPin } from 'lucide-react';
import { ABOUT_PARAGRAPHS, PERSONAL_INFO, TARGET_ROLES } from '../data/portfolioData';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-24 border-t border-slate-800/60">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="About Me"
            title="A fresher passionate about building strong cloud foundations"
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Genuine introduction */}
          <Reveal className="lg:col-span-7" delay={60}>
            <div className="panel rounded-2xl p-6 sm:p-8 space-y-5">
              {ABOUT_PARAGRAPHS.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base sm:text-[1.04rem] text-slate-300 leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}

              <div className="pt-4 border-t border-slate-800/80">
                <p className="font-mono text-xs uppercase tracking-wider text-slate-400 mb-3">
                  Entry-Level Roles I&apos;m Looking For
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {TARGET_ROLES.map((role) => (
                    <span
                      key={role}
                      className="inline-flex items-center gap-2 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1.5 text-sm font-medium text-cyan-200"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Clean snapshot facts (strictly factual, no invented metrics) */}
          <Reveal className="lg:col-span-5" delay={140}>
            <div className="grid grid-cols-1 gap-4">
              <div className="panel panel-hover rounded-2xl p-5 flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-300">
                  <Briefcase className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Career Status
                  </p>
                  <p className="mt-1 text-base font-semibold text-white">
                    Fresher / Entry-Level
                  </p>
                  <p className="mt-0.5 text-sm text-slate-400">
                    Ready to learn, contribute, and grow in a technical team.
                  </p>
                </div>
              </div>

              <div className="panel panel-hover rounded-2xl p-5 flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-300">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Education
                  </p>
                  <p className="mt-1 text-base font-semibold text-white">
                    MCA Graduate (2026)
                  </p>
                  <p className="mt-0.5 text-sm text-slate-400">
                    GM University, Davangere · BCA (2023)
                  </p>
                </div>
              </div>

              <div className="panel panel-hover rounded-2xl p-5 flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-300">
                  <Compass className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Learning Focus
                  </p>
                  <p className="mt-1 text-base font-semibold text-white">
                    AWS, Linux, Terraform &amp; Networking
                  </p>
                  <p className="mt-0.5 text-sm text-slate-400">
                    Built through structured training and practical exercises.
                  </p>
                </div>
              </div>

              <div className="panel panel-hover rounded-2xl p-5 flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-300">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Location
                  </p>
                  <p className="mt-1 text-base font-semibold text-white">
                    {PERSONAL_INFO.location}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
