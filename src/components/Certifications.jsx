import { useState } from 'react';
import { Award, Calendar, Eye, Image as ImageIcon } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import Modal from './Modal';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section
      id="certifications"
      className="relative py-20 sm:py-24 border-t border-slate-800/60"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Certifications"
            title="Training & internship certificates"
            description="Clean image slots are prepared so certificate scans can be uploaded and viewed directly on this page."
          />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CERTIFICATIONS.map((cert, idx) => (
            <Reveal key={cert.id} delay={idx * 90}>
              <div className="panel panel-hover rounded-2xl overflow-hidden flex flex-col h-full">
                {/* Certificate image placeholder */}
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="group relative flex h-52 w-full items-center justify-center border-b border-slate-800/90 bg-[#050B18] overflow-hidden cursor-pointer"
                  aria-label={`View certificate: ${cert.title}`}
                >
                  <div
                    className="pointer-events-none absolute inset-0 bg-tech-grid opacity-50"
                    aria-hidden="true"
                  />

                  {cert.image ? (
                    <img
                      src={cert.image}
                      alt={`${cert.title} certificate from ${cert.issuer}`}
                      className="relative h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                  ) : (
                    <div className="relative flex flex-col items-center text-center px-6">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-dashed border-cyan-400/45 bg-cyan-500/10 text-cyan-300 mb-3 group-hover:border-cyan-300 transition-colors">
                        <ImageIcon className="h-6 w-6" />
                      </div>
                      <p className="text-sm font-semibold text-slate-200">
                        Certificate Image Placeholder
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-slate-400">
                        {cert.placeholderHint}
                      </p>
                    </div>
                  )}
                </button>

                {/* Certificate details */}
                <div className="p-6 flex flex-1 flex-col">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-300">
                      <Award className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white leading-snug">
                        {cert.title}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-cyan-300">
                        {cert.issuer}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-mono text-slate-400">
                    <Calendar className="h-3.5 w-3.5 text-slate-500" />
                    <span>{cert.period}</span>
                  </p>

                  <div className="mt-auto pt-5">
                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/75 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-200 cursor-pointer"
                    >
                      <Eye className="h-4 w-4" />
                      <span>View Certificate</span>
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <Modal
        isOpen={Boolean(selectedCert)}
        onClose={() => setSelectedCert(null)}
        title={selectedCert?.title || ''}
        subtitle={selectedCert ? `${selectedCert.issuer} · ${selectedCert.period}` : ''}
        maxWidth="max-w-2xl"
      >
        {selectedCert && (
          <div>
            {selectedCert.image ? (
              <div className="rounded-xl border border-slate-800 bg-[#050B18] overflow-hidden">
                <img
                  src={selectedCert.image}
                  alt={`${selectedCert.title} certificate`}
                  className="w-full h-auto max-h-[65vh] object-contain"
                />
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-slate-700 bg-[#050B18] p-10 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-500/35 bg-cyan-500/10 text-cyan-300 mb-4">
                  <ImageIcon className="h-8 w-8" />
                </div>
                <h4 className="text-base font-semibold text-white">
                  Certificate image not uploaded yet
                </h4>
                <p className="mt-2 max-w-md mx-auto text-sm text-slate-400 leading-relaxed">
                  To display this certificate here, place your image file at{' '}
                  <code className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-xs text-cyan-300">
                    {selectedCert.placeholderHint}
                  </code>{' '}
                  and update its <code className="font-mono text-xs text-slate-200">image</code>{' '}
                  path in <code className="font-mono text-xs text-slate-200">src/data/portfolioData.js</code>.
                </p>
              </div>
            )}
          </div>
        )}
      </Modal>
    </section>
  );
}
