import {
  Activity,
  BellRing,
  Cloud,
  Cpu,
  FileSearch,
  FolderGit2,
  GitBranch,
  GitCommitHorizontal,
  Globe,
  HardDrive,
  Layers,
  Network,
  Server,
  ShieldCheck,
  Signpost,
  Terminal,
  Waypoints,
  Zap,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const ICON_MAP = {
  Server,
  HardDrive,
  ShieldCheck,
  Network,
  Zap,
  BellRing,
  FileSearch,
  GitBranch,
  Activity,
  Layers,
  GitCommitHorizontal,
  FolderGit2,
  Terminal,
  Cpu,
  Globe,
  Signpost,
  Waypoints,
};

const CATEGORY_ICON_MAP = {
  cloud: Cloud,
  devops: Layers,
  os: Terminal,
  networking: Network,
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-20 sm:py-24 border-t border-slate-800/60">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Technical Skills"
            title="Core tools and cloud technologies I have learned"
            description="Presented honestly by category based on my training, internship, and hands-on practice — without inflated percentage ratings."
          />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_CATEGORIES.map((category, idx) => {
            const CategoryIcon = CATEGORY_ICON_MAP[category.id] || Cloud;
            const isCyan = category.accent === 'cyan';

            return (
              <Reveal
                key={category.id}
                delay={idx * 70}
                className={category.id === 'cloud' ? 'md:col-span-2' : ''}
              >
                <div className="panel h-full rounded-2xl p-6 sm:p-7">
                  {/* Category header */}
                  <div className="flex items-start gap-3.5 mb-6">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                        isCyan
                          ? 'border-cyan-500/35 bg-cyan-500/10 text-cyan-300'
                          : 'border-blue-500/35 bg-blue-500/10 text-blue-300'
                      }`}
                    >
                      <CategoryIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white">
                        {category.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-400">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Skill cards grid */}
                  <div
                    className={`grid gap-3 ${
                      category.id === 'cloud'
                        ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                        : 'grid-cols-1 sm:grid-cols-2'
                    }`}
                  >
                    {category.skills.map((skill) => {
                      const SkillIcon = ICON_MAP[skill.icon] || Cloud;
                      return (
                        <div
                          key={skill.name}
                          className="group flex items-center gap-3 rounded-xl border border-slate-800/90 bg-[#070E20]/90 px-4 py-3.5 transition-all duration-200 hover:border-cyan-400/40 hover:bg-[#0B1530]"
                        >
                          <div
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                              isCyan
                                ? 'border-cyan-500/20 bg-cyan-500/10 text-cyan-300 group-hover:border-cyan-400/45'
                                : 'border-blue-500/20 bg-blue-500/10 text-blue-300 group-hover:border-blue-400/45'
                            }`}
                          >
                            <SkillIcon className="h-4.5 w-4.5" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-slate-100 truncate">
                              {skill.name}
                            </p>
                            <p className="text-xs text-slate-400 truncate">
                              {skill.note}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
