import { Award, Briefcase, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION, INTERNSHIP_AND_TRAINING } from '../data/portfolioData';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function ExperienceAndEducation() {
  return (
    <section
      id="experience"
      className="relative py-20 sm:py-24 border-t border-slate-800/60"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Internship & Training */}
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeading
                eyebrow="Internship & Training"
                title="Hands-on cloud learning journey"
              />
            </Reveal>

            <div className="relative space-y-6 before:absolute before:left-[19px] before:top-3 before:bottom-3 before:w-px before:bg-gradient-to-b before:from-cyan-400/70 before:via-blue-500/40 before:to-transparent">
              {INTERNSHIP_AND_TRAINING.map((item, idx) => (
                <Reveal key={item.id} delay={idx * 90}>
                  <div className="relative pl-12">
                    {/* Timeline node */}
                    <span
                      className="absolute left-0 top-1.5 flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/40 bg-[#0A132B] text-cyan-300 shadow-[0_0_16px_-4px_rgba(34,211,238,0.45)]"
                      aria-hidden="true"
                    >
                      {item.type === 'Internship' ? (
                        <Briefcase className="h-4.5 w-4.5" />
                      ) : (
                        <Award className="h-4.5 w-4.5" />
                      )}
                    </span>

                    <div className="panel panel-hover rounded-2xl p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-cyan-200">
                          {item.type}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400">
                          <Calendar className="h-3.5 w-3.5 text-cyan-400/80" />
                          {item.duration}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-white">
                        {item.role}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-blue-300">
                        {item.institution}
                      </p>

                      {item.description && (
                        <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                          {item.description}
                        </p>
                      )}

                      {item.highlights && item.highlights.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {item.highlights.map((h) => (
                            <span
                              key={h}
                              className="rounded-md border border-slate-700/80 bg-slate-900/75 px-2.5 py-1 text-xs text-slate-300"
                            >
                              {h}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="lg:col-span-5">
            <Reveal>
              <SectionHeading
                eyebrow="Education"
                title="Academic background"
              />
            </Reveal>

            <div className="relative space-y-6 before:absolute before:left-[19px] before:top-3 before:bottom-3 before:w-px before:bg-gradient-to-b before:from-blue-400/70 before:via-cyan-500/40 before:to-transparent">
              {EDUCATION.map((edu, idx) => (
                <Reveal key={edu.id} delay={idx * 90}>
                  <div className="relative pl-12">
                    <span
                      className="absolute left-0 top-1.5 flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/40 bg-[#0A132B] text-blue-300 shadow-[0_0_16px_-4px_rgba(59,130,246,0.45)]"
                      aria-hidden="true"
                    >
                      <GraduationCap className="h-5 w-5" />
                    </span>

                    <div className="panel panel-hover rounded-2xl p-6">
                      <span className="font-mono text-xs font-medium text-cyan-300">
                        Class of {edu.year}
                      </span>
                      <h3 className="mt-1.5 text-xl font-bold text-white">
                        {edu.degree}
                      </h3>
                      <p className="mt-0.5 text-xs font-mono uppercase tracking-wide text-slate-400">
                        {edu.fullTitle}
                      </p>
                      <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-slate-300">
                        <MapPin className="h-4 w-4 text-blue-400 shrink-0" />
                        <span>{edu.institution}</span>
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
