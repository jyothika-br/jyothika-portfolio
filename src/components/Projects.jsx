import { useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Image as ImageIcon,
  Lock,
  Maximize2,
} from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import { PROJECTS } from '../data/portfolioData';
import Modal from './Modal';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

function FertilizerPreview() {
  return (
    <div className="w-full px-5 py-6">
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 text-center">
        <div className="w-full sm:w-auto rounded-xl border border-blue-500/35 bg-blue-500/10 px-3.5 py-2.5">
          <p className="font-mono text-[10px] uppercase tracking-wider text-blue-300">
            Input
          </p>
          <p className="text-xs font-semibold text-white mt-0.5">
            Soil &amp; Crop Data
          </p>
        </div>

        <span className="text-cyan-400 font-mono text-sm rotate-90 sm:rotate-0">→</span>

        <div className="w-full sm:w-auto rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-3.5 py-2.5">
          <p className="font-mono text-[10px] uppercase tracking-wider text-cyan-300">
            ML Model
          </p>
          <p className="text-xs font-semibold text-white mt-0.5">XGBoost</p>
        </div>

        <span className="text-cyan-400 font-mono text-sm rotate-90 sm:rotate-0">→</span>

        <div className="w-full sm:w-auto rounded-xl border border-blue-500/35 bg-blue-500/10 px-3.5 py-2.5">
          <p className="font-mono text-[10px] uppercase tracking-wider text-blue-300">
            Explainability
          </p>
          <p className="text-xs font-semibold text-white mt-0.5">
            SHAP + Retrieval
          </p>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-center gap-2 text-[11px] font-mono text-slate-400">
        <ImageIcon className="h-3.5 w-3.5 text-cyan-400/80" />
        <span>Application Screenshot Placeholder</span>
      </div>
    </div>
  );
}

function AwsSecurityPreview({ enlarged = false }) {
  return (
    <div className={`w-full ${enlarged ? 'p-4 sm:p-6' : 'px-4 py-5'}`}>
      <svg
        viewBox="0 0 640 210"
        className="w-full h-auto"
        role="img"
        aria-label="Conceptual AWS Cloud Security Monitoring flow from CloudTrail and EventBridge to Lambda, SNS, S3, and CloudWatch"
      >
        <defs>
          <marker
            id={`arrow-${enlarged ? 'lg' : 'sm'}`}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#22D3EE" />
          </marker>
        </defs>

        {/* Monitored AWS Account Box */}
        <rect
          x="10"
          y="42"
          width="112"
          height="126"
          rx="12"
          fill="#0B1633"
          stroke="#3B82F6"
          strokeOpacity="0.55"
          strokeDasharray="4 4"
        />
        <text x="66" y="64" textAnchor="middle" fill="#93C5FD" fontSize="10" fontFamily="JetBrains Mono, monospace">
          MONITORED
        </text>
        <rect x="24" y="78" width="84" height="32" rx="7" fill="#132247" stroke="#3B82F6" strokeOpacity="0.6" />
        <text x="66" y="98" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">
          IAM
        </text>
        <rect x="24" y="120" width="84" height="32" rx="7" fill="#132247" stroke="#3B82F6" strokeOpacity="0.6" />
        <text x="66" y="140" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">
          EC2
        </text>

        {/* Arrow to CloudTrail */}
        <line
          x1="122"
          y1="105"
          x2="152"
          y2="105"
          stroke="#22D3EE"
          strokeWidth="1.6"
          markerEnd={`url(#arrow-${enlarged ? 'lg' : 'sm'})`}
        />

        {/* CloudTrail */}
        <rect x="155" y="76" width="96" height="58" rx="10" fill="#0E1D3D" stroke="#22D3EE" strokeOpacity="0.6" />
        <text x="203" y="102" textAnchor="middle" fill="#67E8F9" fontSize="10" fontFamily="JetBrains Mono, monospace">
          AWS
        </text>
        <text x="203" y="118" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="600" fontFamily="Inter, sans-serif">
          CloudTrail
        </text>

        {/* Arrow to EventBridge */}
        <line
          x1="251"
          y1="105"
          x2="281"
          y2="105"
          stroke="#22D3EE"
          strokeWidth="1.6"
          markerEnd={`url(#arrow-${enlarged ? 'lg' : 'sm'})`}
        />

        {/* EventBridge */}
        <rect x="284" y="76" width="102" height="58" rx="10" fill="#0E1D3D" stroke="#3B82F6" strokeOpacity="0.7" />
        <text x="335" y="102" textAnchor="middle" fill="#93C5FD" fontSize="10" fontFamily="JetBrains Mono, monospace">
          Amazon
        </text>
        <text x="335" y="118" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="600" fontFamily="Inter, sans-serif">
          EventBridge
        </text>

        {/* Arrow to Lambda */}
        <line
          x1="386"
          y1="105"
          x2="416"
          y2="105"
          stroke="#22D3EE"
          strokeWidth="1.6"
          markerEnd={`url(#arrow-${enlarged ? 'lg' : 'sm'})`}
        />

        {/* Lambda */}
        <rect x="419" y="76" width="84" height="58" rx="10" fill="#10254A" stroke="#22D3EE" strokeOpacity="0.85" />
        <text x="461" y="102" textAnchor="middle" fill="#67E8F9" fontSize="10" fontFamily="JetBrains Mono, monospace">
          AWS
        </text>
        <text x="461" y="118" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="600" fontFamily="Inter, sans-serif">
          Lambda
        </text>

        {/* Fan-out Arrows */}
        <path
          d="M 503 95 L 520 95 L 520 42 L 537 42"
          fill="none"
          stroke="#22D3EE"
          strokeWidth="1.5"
          markerEnd={`url(#arrow-${enlarged ? 'lg' : 'sm'})`}
        />
        <line
          x1="503"
          y1="105"
          x2="537"
          y2="105"
          stroke="#22D3EE"
          strokeWidth="1.5"
          markerEnd={`url(#arrow-${enlarged ? 'lg' : 'sm'})`}
        />
        <path
          d="M 503 115 L 520 115 L 520 168 L 537 168"
          fill="none"
          stroke="#22D3EE"
          strokeWidth="1.5"
          markerEnd={`url(#arrow-${enlarged ? 'lg' : 'sm'})`}
        />

        {/* SNS */}
        <rect x="540" y="18" width="90" height="48" rx="10" fill="#0E1D3D" stroke="#22D3EE" strokeOpacity="0.65" />
        <text x="585" y="40" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="600" fontFamily="Inter, sans-serif">
          SNS Alert
        </text>
        <text x="585" y="55" textAnchor="middle" fill="#67E8F9" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          Email
        </text>

        {/* S3 */}
        <rect x="540" y="81" width="90" height="48" rx="10" fill="#0E1D3D" stroke="#3B82F6" strokeOpacity="0.65" />
        <text x="585" y="103" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="600" fontFamily="Inter, sans-serif">
          Amazon S3
        </text>
        <text x="585" y="118" textAnchor="middle" fill="#93C5FD" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          Event Logs
        </text>

        {/* CloudWatch */}
        <rect x="540" y="144" width="90" height="48" rx="10" fill="#0E1D3D" stroke="#22D3EE" strokeOpacity="0.65" />
        <text x="585" y="166" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">
          CloudWatch
        </text>
        <text x="585" y="181" textAnchor="middle" fill="#67E8F9" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          Monitoring
        </text>
      </svg>

      {!enlarged && (
        <div className="mt-2 flex items-center justify-center gap-2 text-[11px] font-mono text-slate-400">
          <ImageIcon className="h-3.5 w-3.5 text-cyan-400/80" />
          <span>Architecture Diagram Placeholder (Overview schematic)</span>
        </div>
      )}
    </div>
  );
}

export default function Projects() {
  const [previewProject, setPreviewProject] = useState(null);

  return (
    <section id="projects" className="relative py-20 sm:py-24 border-t border-slate-800/60">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Projects"
            title="Practical academic and internship work"
            description="Two real projects spanning Machine Learning web development and AWS cloud security monitoring."
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {PROJECTS.map((project, idx) => {
            const isCyan = project.badgeTone === 'cyan';

            return (
              <Reveal key={project.id} delay={idx * 100} className="flex">
                <article className="panel panel-hover flex flex-col w-full rounded-2xl overflow-hidden">
                  {/* Project visual / placeholder area */}
                  <button
                    type="button"
                    onClick={() => setPreviewProject(project)}
                    className="group relative flex min-h-[210px] w-full items-center justify-center border-b border-slate-800/90 bg-[#050B18] text-left overflow-hidden cursor-pointer"
                    aria-label={`Preview visual for ${project.title}`}
                  >
                    <div
                      className="pointer-events-none absolute inset-0 bg-tech-grid opacity-55"
                      aria-hidden="true"
                    />

                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        className="relative h-56 w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        loading="lazy"
                      />
                    ) : project.visualType === 'aws-security' ? (
                      <div className="relative w-full">
                        <AwsSecurityPreview />
                      </div>
                    ) : (
                      <div className="relative w-full">
                        <FertilizerPreview />
                      </div>
                    )}

                    <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-lg border border-slate-700/80 bg-[#081226]/90 px-2.5 py-1 text-[11px] font-mono text-slate-300 opacity-85 group-hover:opacity-100 group-hover:border-cyan-400/50 group-hover:text-cyan-200 transition-all">
                      <Maximize2 className="h-3 w-3" />
                      <span>Preview</span>
                    </span>
                  </button>

                  {/* Card body */}
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider ${
                          isCyan
                            ? 'border-cyan-400/35 bg-cyan-500/10 text-cyan-200'
                            : 'border-blue-400/35 bg-blue-500/10 text-blue-200'
                        }`}
                      >
                        {project.category}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm sm:text-[0.95rem] text-slate-300 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Technologies / AWS Services */}
                    <div className="mt-6">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-2.5">
                        {project.techLabel}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-slate-700/80 bg-slate-900/80 px-2.5 py-1 font-mono text-xs text-slate-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Key features */}
                    <div className="mt-6">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-2.5">
                        Key Features
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {project.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2 text-sm text-slate-300"
                          >
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-400 mt-0.5" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Footer actions */}
                    <div className="mt-7 pt-5 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-4 py-2.5 text-sm font-semibold text-cyan-200 transition-colors hover:bg-cyan-500/20 hover:border-cyan-400"
                        >
                          <GithubIcon className="h-4 w-4" />
                          <span>View on GitHub</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <div className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/70 px-4 py-2.5 text-xs sm:text-sm text-slate-400">
                          <Lock className="h-4 w-4 text-slate-500 shrink-0" />
                          <span>{project.githubNote}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Preview Modal */}
      <Modal
        isOpen={Boolean(previewProject)}
        onClose={() => setPreviewProject(null)}
        title={previewProject?.title || ''}
        subtitle={
          previewProject?.image
            ? previewProject.category
            : previewProject?.imagePlaceholderLabel
        }
        maxWidth="max-w-3xl"
      >
        {previewProject && (
          <div className="space-y-4">
            <div className="rounded-xl border border-slate-800 bg-[#050B18] overflow-hidden">
              {previewProject.image ? (
                <img
                  src={previewProject.image}
                  alt={previewProject.title}
                  className="w-full h-auto max-h-[65vh] object-contain"
                />
              ) : previewProject.visualType === 'aws-security' ? (
                <AwsSecurityPreview enlarged />
              ) : (
                <div className="p-8 text-center">
                  <FertilizerPreview />
                </div>
              )}
            </div>

            {!previewProject.image && (
              <p className="text-xs font-mono text-slate-400 text-center">
                To display your real image here: {previewProject.imagePlaceholderHint}
              </p>
            )}
          </div>
        )}
      </Modal>
    </section>
  );
}
