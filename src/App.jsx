import { useState } from 'react';
import { FileText, Mail } from 'lucide-react';
import About from './components/About';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import ExperienceAndEducation from './components/ExperienceAndEducation';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Modal from './components/Modal';
import Navbar from './components/Navbar';
import NetworkingSection from './components/NetworkingSection';
import Projects from './components/Projects';
import Skills from './components/Skills';
import { PERSONAL_INFO } from './data/portfolioData';

export default function App() {
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#060B18] text-slate-200">
      {/* Keyboard accessibility skip link */}
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-cyan-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950"
      >
        Skip to content
      </a>

      <Navbar />

      <main>
        <Hero onResumeClick={() => setResumeModalOpen(true)} />
        <About />
        <Skills />
        <Projects />
        <ExperienceAndEducation />
        <Certifications />
        <NetworkingSection />
        <Contact />
      </main>

      <Footer />

      {/* Polite Resume Upload Notice Modal (shown only when resumeUrl is not yet set) */}
      <Modal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
        title="Resume Not Uploaded Yet"
        subtitle="Ready to link your PDF resume"
        maxWidth="max-w-lg"
      >
        <div className="space-y-4">
          <div className="flex items-start gap-3.5 rounded-xl border border-slate-800 bg-[#050B18] p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-500/35 bg-cyan-500/10 text-cyan-300">
              <FileText className="h-5 w-5" />
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              The downloadable resume file has not been attached yet. You can
              request a copy directly by email, or — if you are Jyothika — place
              your PDF at{' '}
              <code className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-xs text-cyan-300">
                public/resume.pdf
              </code>{' '}
              and set{' '}
              <code className="font-mono text-xs text-slate-200">
                resumeUrl: &apos;/resume.pdf&apos;
              </code>{' '}
              in{' '}
              <code className="font-mono text-xs text-slate-200">
                src/data/portfolioData.js
              </code>
              .
            </p>
          </div>

          <div className="flex flex-wrap justify-end gap-3">
            <button
              type="button"
              onClick={() => setResumeModalOpen(false)}
              className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-medium text-slate-300 hover:text-white cursor-pointer"
            >
              Close
            </button>
            <a
              href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
                'Request for Resume – Jyothika BR'
              )}`}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-2 text-sm font-semibold text-white hover:brightness-110"
            >
              <Mail className="h-4 w-4" />
              <span>Request via Email</span>
            </a>
          </div>
        </div>
      </Modal>
    </div>
  );
}
