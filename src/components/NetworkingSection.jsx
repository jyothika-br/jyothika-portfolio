import { useState } from 'react';
import {
  CheckCircle2,
  Cloud,
  Globe,
  Network,
  Shield,
  Signpost,
} from 'lucide-react';
import { NETWORKING_TOPICS } from '../data/portfolioData';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const TAB_ICONS = {
  'ip-address': Globe,
  dns: Signpost,
  'public-private-ip': Shield,
  'basic-concepts': Network,
  'aws-vpc-ec2': Cloud,
};

function NetworkingDiagram({ type }) {
  if (type === 'ip') {
    return (
      <svg viewBox="0 0 460 175" className="w-full h-auto" role="img" aria-label="IPv4 address structure diagram">
        <text x="230" y="28" textAnchor="middle" fill="#94A3B8" fontSize="11" fontFamily="JetBrains Mono, monospace">
          EXAMPLE IPv4 ADDRESS (4 OCTETS · 32 BITS)
        </text>
        {[
          { val: '192', x: 35, label: 'Octet 1' },
          { val: '168', x: 138, label: 'Octet 2' },
          { val: '1', x: 241, label: 'Octet 3' },
          { val: '10', x: 344, label: 'Octet 4' },
        ].map((oct, i) => (
          <g key={oct.label}>
            <rect
              x={oct.x}
              y="48"
              width="82"
              height="62"
              rx="12"
              fill={i < 3 ? '#0C1E40' : '#0B2436'}
              stroke={i < 3 ? '#3B82F6' : '#22D3EE'}
              strokeOpacity="0.7"
            />
            <text x={oct.x + 41} y="87" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              {oct.val}
            </text>
            <text x={oct.x + 41} y="128" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="Inter, sans-serif">
              {oct.label}
            </text>
            {i < 3 && (
              <circle cx={oct.x + 92.5} cy="92" r="3" fill="#22D3EE" />
            )}
          </g>
        ))}
        <rect x="35" y="143" width="288" height="2" rx="1" fill="#3B82F6" fillOpacity="0.6" />
        <text x="179" y="162" textAnchor="middle" fill="#93C5FD" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
          Network Portion (typical /24)
        </text>
        <rect x="344" y="143" width="82" height="2" rx="1" fill="#22D3EE" fillOpacity="0.85" />
        <text x="385" y="162" textAnchor="middle" fill="#67E8F9" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
          Host
        </text>
      </svg>
    );
  }

  if (type === 'dns') {
    return (
      <svg viewBox="0 0 460 175" className="w-full h-auto" role="img" aria-label="DNS lookup flow diagram">
        <defs>
          <marker id="dnsArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#22D3EE" />
          </marker>
        </defs>
        <rect x="16" y="54" width="110" height="68" rx="12" fill="#0C1B3A" stroke="#3B82F6" strokeOpacity="0.65" />
        <text x="71" y="83" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="600" fontFamily="Inter, sans-serif">
          Browser
        </text>
        <text x="71" y="102" textAnchor="middle" fill="#93C5FD" fontSize="10" fontFamily="JetBrains Mono, monospace">
          example.com
        </text>

        <line x1="126" y1="78" x2="174" y2="78" stroke="#22D3EE" strokeWidth="1.6" markerEnd="url(#dnsArrow)" />
        <text x="150" y="69" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          Ask IP
        </text>
        <line x1="174" y1="100" x2="126" y2="100" stroke="#3B82F6" strokeWidth="1.6" markerEnd="url(#dnsArrow)" />
        <text x="150" y="116" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          93.184...
        </text>

        <rect x="176" y="48" width="112" height="80" rx="12" fill="#0B223C" stroke="#22D3EE" strokeOpacity="0.75" />
        <text x="232" y="82" textAnchor="middle" fill="#67E8F9" fontSize="10" fontFamily="JetBrains Mono, monospace">
          TRANSLATES
        </text>
        <text x="232" y="100" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="700" fontFamily="Inter, sans-serif">
          DNS Server
        </text>

        <line x1="288" y1="88" x2="334" y2="88" stroke="#22D3EE" strokeWidth="1.6" markerEnd="url(#dnsArrow)" />
        <text x="311" y="79" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          Connect
        </text>

        <rect x="336" y="54" width="108" height="68" rx="12" fill="#0C1B3A" stroke="#3B82F6" strokeOpacity="0.65" />
        <text x="390" y="83" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="600" fontFamily="Inter, sans-serif">
          Web Server
        </text>
        <text x="390" y="102" textAnchor="middle" fill="#67E8F9" fontSize="10" fontFamily="JetBrains Mono, monospace">
          93.184.216.34
        </text>
      </svg>
    );
  }

  if (type === 'public-private') {
    return (
      <svg viewBox="0 0 460 175" className="w-full h-auto" role="img" aria-label="Public versus private IP address diagram">
        <defs>
          <marker id="ppArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#22D3EE" />
          </marker>
        </defs>
        <rect x="16" y="24" width="210" height="128" rx="14" fill="#0B1633" stroke="#3B82F6" strokeOpacity="0.55" strokeDasharray="5 4" />
        <text x="121" y="45" textAnchor="middle" fill="#93C5FD" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
          PRIVATE NETWORK (LAN / VPC)
        </text>
        <rect x="34" y="60" width="174" height="34" rx="8" fill="#112046" stroke="#3B82F6" strokeOpacity="0.5" />
        <text x="121" y="81" textAnchor="middle" fill="#E2E8F0" fontSize="11.5" fontFamily="JetBrains Mono, monospace">
          192.168.1.10 · Laptop
        </text>
        <rect x="34" y="104" width="174" height="34" rx="8" fill="#112046" stroke="#3B82F6" strokeOpacity="0.5" />
        <text x="121" y="125" textAnchor="middle" fill="#E2E8F0" fontSize="11.5" fontFamily="JetBrains Mono, monospace">
          10.0.1.25 · App Server
        </text>

        <line x1="226" y1="88" x2="262" y2="88" stroke="#22D3EE" strokeWidth="1.6" markerEnd="url(#ppArrow)" />
        <rect x="264" y="58" width="66" height="60" rx="10" fill="#0B223C" stroke="#22D3EE" strokeOpacity="0.7" />
        <text x="297" y="84" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">
          Router
        </text>
        <text x="297" y="100" textAnchor="middle" fill="#67E8F9" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          / NAT
        </text>

        <line x1="330" y1="88" x2="360" y2="88" stroke="#22D3EE" strokeWidth="1.6" markerEnd="url(#ppArrow)" />
        <rect x="362" y="48" width="84" height="80" rx="14" fill="#0E2044" stroke="#22D3EE" strokeOpacity="0.65" />
        <text x="404" y="82" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="Inter, sans-serif">
          Internet
        </text>
        <text x="404" y="100" textAnchor="middle" fill="#67E8F9" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          Public IP
        </text>
        <text x="404" y="114" textAnchor="middle" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono, monospace">
          Globally Unique
        </text>
      </svg>
    );
  }

  if (type === 'basics') {
    return (
      <svg viewBox="0 0 460 175" className="w-full h-auto" role="img" aria-label="Basic networking building blocks">
        {[
          {
            title: 'IP & Subnet',
            sub: '10.0.1.0/24',
            desc: 'Device ranges',
            x: 16,
            stroke: '#3B82F6',
          },
          {
            title: 'Ports',
            sub: '22 · 80 · 443',
            desc: 'SSH, HTTP, HTTPS',
            x: 164,
            stroke: '#22D3EE',
          },
          {
            title: 'Firewall / SG',
            sub: 'Allow / Deny',
            desc: 'Traffic rules',
            x: 312,
            stroke: '#3B82F6',
          },
        ].map((card) => (
          <g key={card.title}>
            <rect
              x={card.x}
              y="32"
              width="132"
              height="112"
              rx="14"
              fill="#0B1836"
              stroke={card.stroke}
              strokeOpacity="0.65"
            />
            <text x={card.x + 66} y="64" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="700" fontFamily="Inter, sans-serif">
              {card.title}
            </text>
            <rect x={card.x + 16} y="78" width="100" height="26" rx="6" fill="#060F24" />
            <text x={card.x + 66} y="95" textAnchor="middle" fill="#67E8F9" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
              {card.sub}
            </text>
            <text x={card.x + 66} y="126" textAnchor="middle" fill="#94A3B8" fontSize="10.5" fontFamily="Inter, sans-serif">
              {card.desc}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  // AWS VPC & EC2 diagram
  return (
    <svg viewBox="0 0 460 185" className="w-full h-auto" role="img" aria-label="AWS VPC and EC2 networking diagram">
      <defs>
        <marker id="vpcArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 8 5 L 0 9 z" fill="#22D3EE" />
        </marker>
      </defs>
      {/* Internet */}
      <rect x="12" y="68" width="76" height="54" rx="10" fill="#0D1E42" stroke="#22D3EE" strokeOpacity="0.6" />
      <text x="50" y="92" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="600" fontFamily="Inter, sans-serif">
        Internet
      </text>
      <text x="50" y="108" textAnchor="middle" fill="#67E8F9" fontSize="9" fontFamily="JetBrains Mono, monospace">
        User / SSH
      </text>

      <line x1="88" y1="95" x2="118" y2="95" stroke="#22D3EE" strokeWidth="1.6" markerEnd="url(#vpcArrow)" />

      {/* VPC boundary */}
      <rect x="122" y="18" width="326" height="150" rx="14" fill="#0A1530" stroke="#3B82F6" strokeOpacity="0.65" />
      <text x="138" y="38" fill="#93C5FD" fontSize="10.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">
        AWS VPC (10.0.0.0/16)
      </text>

      {/* Internet Gateway */}
      <rect x="132" y="68" width="60" height="54" rx="8" fill="#0E2644" stroke="#22D3EE" strokeOpacity="0.7" />
      <text x="162" y="92" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="Inter, sans-serif">
        IGW
      </text>
      <text x="162" y="108" textAnchor="middle" fill="#67E8F9" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
        Route
      </text>

      <line x1="192" y1="95" x2="216" y2="95" stroke="#22D3EE" strokeWidth="1.5" markerEnd="url(#vpcArrow)" />

      {/* Public Subnet */}
      <rect x="218" y="50" width="108" height="102" rx="10" fill="#102042" stroke="#22D3EE" strokeOpacity="0.45" strokeDasharray="4 3" />
      <text x="272" y="68" textAnchor="middle" fill="#67E8F9" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        Public Subnet
      </text>
      <rect x="230" y="78" width="84" height="60" rx="8" fill="#132B59" stroke="#22D3EE" strokeOpacity="0.7" />
      <text x="272" y="103" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700" fontFamily="Inter, sans-serif">
        EC2 Instance
      </text>
      <text x="272" y="120" textAnchor="middle" fill="#93C5FD" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
        Security Group
      </text>

      {/* Private Subnet */}
      <rect x="336" y="50" width="98" height="102" rx="10" fill="#0E1B36" stroke="#3B82F6" strokeOpacity="0.45" strokeDasharray="4 3" />
      <text x="385" y="68" textAnchor="middle" fill="#93C5FD" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        Private Subnet
      </text>
      <rect x="348" y="78" width="74" height="60" rx="8" fill="#112244" stroke="#3B82F6" strokeOpacity="0.55" />
      <text x="385" y="103" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">
        Internal
      </text>
      <text x="385" y="120" textAnchor="middle" fill="#94A3B8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
        Private IP
      </text>
    </svg>
  );
}

export default function NetworkingSection() {
  const [activeId, setActiveId] = useState(NETWORKING_TOPICS[0].id);
  const activeTopic =
    NETWORKING_TOPICS.find((t) => t.id === activeId) || NETWORKING_TOPICS[0];

  return (
    <section
      id="networking"
      className="relative py-20 sm:py-24 border-t border-slate-800/60"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Networking Knowledge"
            title="Networking fundamentals in simple terms"
            description="Quick, beginner-friendly explanations and diagrams covering the networking concepts I have studied and how they connect to AWS."
          />
        </Reveal>

        <Reveal delay={80}>
          <div className="panel rounded-2xl overflow-hidden">
            {/* Topic selector tabs */}
            <div
              className="flex flex-wrap gap-2 border-b border-slate-800/90 bg-[#070E20]/80 p-3 sm:p-4"
              role="tablist"
              aria-label="Networking topics"
            >
              {NETWORKING_TOPICS.map((topic) => {
                const Icon = TAB_ICONS[topic.id] || Network;
                const isActive = topic.id === activeTopic.id;

                return (
                  <button
                    key={topic.id}
                    type="button"
                    role="tab"
                    id={`tab-${topic.id}`}
                    aria-selected={isActive}
                    aria-controls={`panel-${topic.id}`}
                    onClick={() => setActiveId(topic.id)}
                    className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                      isActive
                        ? 'bg-gradient-to-r from-blue-600/30 to-cyan-500/25 border border-cyan-400/50 text-white shadow-sm'
                        : 'border border-transparent bg-slate-900/60 text-slate-300 hover:bg-slate-800/80 hover:text-white'
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 ${
                        isActive ? 'text-cyan-300' : 'text-slate-400'
                      }`}
                    />
                    <span>{topic.shortLabel}</span>
                  </button>
                );
              })}
            </div>

            {/* Active topic panel */}
            <div
              role="tabpanel"
              id={`panel-${activeTopic.id}`}
              aria-labelledby={`tab-${activeTopic.id}`}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-8 items-center"
            >
              <div className="lg:col-span-6 space-y-5">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-cyan-300">
                    Concept Guide
                  </span>
                  <h3 className="mt-1 text-2xl font-bold text-white">
                    {activeTopic.title}
                  </h3>
                </div>

                <p className="text-base text-slate-300 leading-relaxed">
                  {activeTopic.summary}
                </p>

                <ul className="space-y-2.5">
                  {activeTopic.keyPoints.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed"
                    >
                      <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-cyan-400 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-2xl border border-slate-800/90 bg-[#050B18] p-4 sm:p-6">
                  <NetworkingDiagram type={activeTopic.diagram} />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
