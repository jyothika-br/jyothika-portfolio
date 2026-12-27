import { Cloud, Layers, Network, Terminal, User } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none">
      {/* Soft ambient radial glow behind visual */}
      <div
        className="pointer-events-none absolute -inset-6 rounded-full bg-gradient-to-tr from-blue-600/20 via-cyan-500/15 to-transparent blur-3xl"
        aria-hidden="true"
      />

      {/* Main Cloud Card */}
      <div className="relative panel rounded-3xl p-6 sm:p-8 overflow-hidden border border-slate-700/60 shadow-2xl shadow-black/50">
        {/* Subtle inner grid */}
        <div
          className="pointer-events-none absolute inset-0 bg-tech-grid opacity-55"
          aria-hidden="true"
        />

        {/* Decorative SVG connecting lines */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 420 420"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <circle
            cx="210"
            cy="195"
            r="142"
            stroke="url(#heroRing)"
            strokeWidth="1"
            strokeDasharray="4 8"
            opacity="0.5"
          />
          <circle
            cx="210"
            cy="195"
            r="102"
            stroke="#22D3EE"
            strokeOpacity="0.16"
            strokeWidth="1"
          />
          <line x1="88" y1="92" x2="155" y2="145" stroke="#3B82F6" strokeOpacity="0.35" strokeWidth="1.2" />
          <line x1="332" y1="92" x2="265" y2="145" stroke="#22D3EE" strokeOpacity="0.35" strokeWidth="1.2" />
          <line x1="78" y1="278" x2="150" y2="238" stroke="#22D3EE" strokeOpacity="0.3" strokeWidth="1.2" />
          <line x1="342" y1="278" x2="270" y2="238" stroke="#3B82F6" strokeOpacity="0.3" strokeWidth="1.2" />
          <defs>
            <linearGradient id="heroRing" x1="68" y1="53" x2="352" y2="337" gradientUnits="userSpaceOnUse">
              <stop stopColor="#3B82F6" />
              <stop offset="1" stopColor="#22D3EE" />
            </linearGradient>
          </defs>
        </svg>

        {/* Top mini window bar */}
        <div className="relative flex items-center justify-between border-b border-slate-800/80 pb-4 mb-6">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-600/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-600/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-cyan-400/80" />
          </div>
          <span className="font-mono text-[11px] text-slate-400">
            cloud-profile.config
          </span>
        </div>

        {/* Center Profile Photo Placeholder + Orbiting Tech Badges */}
        <div className="relative flex flex-col items-center justify-center py-4">
          {/* Orbiting pills */}
          <div className="hidden sm:flex items-center gap-1.5 absolute top-0 left-0 rounded-full border border-blue-500/35 bg-[#0A132A]/95 px-3 py-1.5 text-xs font-mono text-blue-200 shadow-lg animate-float-slow">
            <Cloud className="h-3.5 w-3.5 text-cyan-300" />
            <span>AWS</span>
          </div>

          <div
            className="hidden sm:flex items-center gap-1.5 absolute top-2 right-0 rounded-full border border-cyan-500/35 bg-[#0A132A]/95 px-3 py-1.5 text-xs font-mono text-cyan-200 shadow-lg animate-float-slow"
            style={{ animationDelay: '1.2s' }}
          >
            <Layers className="h-3.5 w-3.5 text-blue-400" />
            <span>Terraform</span>
          </div>

          <div
            className="hidden sm:flex items-center gap-1.5 absolute bottom-2 left-0 rounded-full border border-cyan-500/30 bg-[#0A132A]/95 px-3 py-1.5 text-xs font-mono text-slate-200 shadow-lg animate-float-slow"
            style={{ animationDelay: '2.1s' }}
          >
            <Terminal className="h-3.5 w-3.5 text-cyan-300" />
            <span>Linux</span>
          </div>

          <div
            className="hidden sm:flex items-center gap-1.5 absolute bottom-2 right-0 rounded-full border border-blue-500/30 bg-[#0A132A]/95 px-3 py-1.5 text-xs font-mono text-slate-200 shadow-lg animate-float-slow"
            style={{ animationDelay: '0.8s' }}
          >
            <Network className="h-3.5 w-3.5 text-blue-400" />
            <span>Networking</span>
          </div>

          {/* Profile Photo Frame */}
          <div className="relative p-1.5 rounded-full bg-gradient-to-br from-blue-500/70 via-cyan-400/60 to-blue-700/40 shadow-[0_0_40px_-8px_rgba(34,211,238,0.45)]">
            <div className="h-44 w-44 sm:h-48 sm:w-48 rounded-full bg-[#091228] overflow-hidden flex flex-col items-center justify-center border border-slate-800/80 text-center px-4">
              {PERSONAL_INFO.profileImage ? (
                <img
                  src={PERSONAL_INFO.profileImage}
                  alt={PERSONAL_INFO.name}
                  className="h-full w-full object-cover"
                  loading="eager"
                />
              ) : (
                <>
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-dashed border-cyan-400/50 bg-cyan-500/10 text-cyan-300 mb-3">
                    <User className="h-8 w-8" />
                  </div>
                  <p className="text-xs font-semibold text-slate-200 tracking-wide">
                    Profile Photo
                  </p>
                  <p className="mt-1 text-[11px] font-mono text-slate-400">
                    Add public/profile.jpg
                  </p>
                </>
              )}
            </div>
          </div>

          {/* Mobile badge row */}
          <div className="mt-5 flex sm:hidden flex-wrap items-center justify-center gap-2">
            {[
              { label: 'AWS', icon: Cloud },
              { label: 'Terraform', icon: Layers },
              { label: 'Linux', icon: Terminal },
              { label: 'Networking', icon: Network },
            ].map(({ label, icon: Icon }) => (
              <span
                key={label}
                className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-[#0A132A]/90 px-3 py-1 text-xs font-mono text-slate-200"
              >
                <Icon className="h-3.5 w-3.5 text-cyan-300" />
                {label}
              </span>
            ))}
          </div>
        </div>

        {/* Clean terminal-inspired metadata footer */}
        <div className="relative mt-6 rounded-xl border border-slate-800/90 bg-[#050A16]/90 p-4 font-mono text-xs leading-relaxed">
          <div className="flex items-center gap-2 text-slate-400">
            <span className="text-cyan-400">$</span>
            <span className="text-slate-300">whoami --summary</span>
          </div>
          <div className="mt-2 space-y-1 text-slate-400">
            <p>
              <span className="text-blue-400">degree</span>
              <span className="text-slate-500">:</span>{' '}
              <span className="text-slate-200">MCA Graduate (2026)</span>
            </p>
            <p>
              <span className="text-blue-400">location</span>
              <span className="text-slate-500">:</span>{' '}
              <span className="text-slate-200">Davangere, Karnataka</span>
            </p>
            <p>
              <span className="text-blue-400">seeking</span>
              <span className="text-slate-500">:</span>{' '}
              <span className="text-cyan-300">Entry-Level Cloud / DevOps</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
