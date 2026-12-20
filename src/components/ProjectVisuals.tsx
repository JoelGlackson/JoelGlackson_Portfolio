import React from 'react'
import { Film, GitBranch, MapPin, Server } from 'lucide-react'
import type { ProjectItem } from '../data/portfolio'

interface ProjectVisualProps {
  project: ProjectItem
}

export const ProjectVisual: React.FC<ProjectVisualProps> = ({ project }) => {
  if (project.previewImageUrl) {
    return (
      <div className="relative w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#06070A]">
        <img
          src={project.previewImageUrl}
          alt={`${project.shortTitle} project preview`}
          loading="lazy"
          className="block h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
    )
  }

  if (project.visualType === 'nexus') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-[#E0B15A]/20 bg-[#07090E] p-4 sm:p-5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 82% 18%, rgba(224,177,90,0.12), transparent 46%), radial-gradient(circle at 18% 84%, rgba(91,184,255,0.1), transparent 50%)',
          }}
        />

        {/* Top Chrome */}
        <div className="relative flex items-center justify-between border-b border-white/[0.08] pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#FB7185]/70" />
            <span className="h-2 w-2 rounded-full bg-[#E0B15A]/70" />
            <span className="h-2 w-2 rounded-full bg-[#34D399]/70" />
            <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#A8B0BE]">
              NEXUS · Supply Chain Schema
            </span>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full border border-[#E0B15A]/30 bg-[#E0B15A]/10 px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-[#E0B15A]">
            <Server className="h-2.5 w-2.5" />
            DRF + SQLite
          </span>
        </div>

        {/* Route & Endpoint Architecture Diagram (No fabricated stats) */}
        <div className="relative my-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-white/[0.08] bg-[#0B0D14]/90 p-3">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#5BB8FF]">
              REST Endpoints
            </p>
            <div className="mt-2.5 space-y-1.5 font-mono text-[10.5px]">
              <div className="flex items-center justify-between rounded bg-white/[0.03] px-2 py-1">
                <span className="text-[#34D399]">GET</span>
                <span className="text-[#D6DAE2]">/api/shipments/</span>
              </div>
              <div className="flex items-center justify-between rounded bg-white/[0.03] px-2 py-1">
                <span className="text-[#E0B15A]">POST</span>
                <span className="text-[#D6DAE2]">/api/shipments/</span>
              </div>
              <div className="flex items-center justify-between rounded bg-white/[0.03] px-2 py-1">
                <span className="text-[#5BB8FF]">PATCH</span>
                <span className="text-[#D6DAE2]">/api/shipments/:id/</span>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-white/[0.08] bg-[#0B0D14]/90 p-3">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#E0B15A]">
              Shipment States
            </p>
            <div className="mt-2.5 grid grid-cols-2 gap-1.5 font-mono text-[10px]">
              <span className="rounded border border-white/10 bg-white/[0.03] px-2 py-1.5 text-center text-[#A8B0BE]">
                Pending
              </span>
              <span className="rounded border border-[#5BB8FF]/30 bg-[#5BB8FF]/10 px-2 py-1.5 text-center text-[#5BB8FF]">
                In Transit
              </span>
              <span className="rounded border border-[#34D399]/30 bg-[#34D399]/10 px-2 py-1.5 text-center text-[#34D399]">
                Delivered
              </span>
              <span className="rounded border border-[#FB7185]/30 bg-[#FB7185]/10 px-2 py-1.5 text-center text-[#FB7185]">
                Delayed
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Map Concept Wireframe */}
        <div className="relative flex items-center justify-between rounded-lg border border-dashed border-white/[0.12] bg-[#0B0D14]/70 px-3 py-2.5">
          <div className="flex items-center gap-2 text-[10.5px] text-[#A8B0BE]">
            <MapPin className="h-3.5 w-3.5 text-[#E0B15A]" />
            <span>Origin Node</span>
          </div>
          <div className="mx-3 flex flex-1 items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E0B15A]" />
            <span className="h-px flex-1 border-t border-dashed border-[#5BB8FF]/50" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#5BB8FF]" />
            <span className="h-px flex-1 border-t border-dashed border-[#34D399]/50" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" />
          </div>
          <span className="font-mono text-[9.5px] uppercase tracking-wider text-[#6E7687]">
            Illustrative Preview
          </span>
        </div>
      </div>
    )
  }

  if (project.visualType === 'family-tree') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-[#34D399]/20 bg-[#070A0D] p-5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 25%, rgba(52,211,153,0.11), transparent 55%)',
          }}
        />
        <div className="relative flex items-center justify-between border-b border-white/[0.08] pb-3">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#A8B0BE]">
            <GitBranch className="h-3.5 w-3.5 text-[#34D399]" />
            Generational Graph
          </span>
          <span className="font-mono text-[9.5px] uppercase tracking-wider text-[#6E7687]">
            HTML · CSS · JS
          </span>
        </div>

        {/* Clean SVG Tree Structure */}
        <svg viewBox="0 0 360 155" className="relative my-3 h-36 w-full" aria-hidden="true">
          <g stroke="rgba(52,211,153,0.38)" strokeWidth="1.5" fill="none">
            <path d="M180 34 V62" />
            <path d="M90 62 H270" />
            <path d="M90 62 V82" />
            <path d="M270 62 V82" />
            <path d="M90 108 V126" />
            <path d="M46 126 H134" />
            <path d="M46 126 V135" />
            <path d="M134 126 V135" />
            <path d="M270 108 V135" />
          </g>
          <rect x="130" y="10" width="100" height="24" rx="7" fill="#0F171A" stroke="rgba(52,211,153,0.55)" />
          <text x="180" y="25" textAnchor="middle" fill="#F3F1EC" fontSize="9.5" fontFamily="monospace">
            Root Generation
          </text>

          <rect x="44" y="82" width="92" height="26" rx="7" fill="#0F171A" stroke="rgba(243,241,236,0.2)" />
          <text x="90" y="98" textAnchor="middle" fill="#D6DAE2" fontSize="9" fontFamily="monospace">
            Branch A
          </text>

          <rect x="224" y="82" width="92" height="26" rx="7" fill="#0F171A" stroke="rgba(243,241,236,0.2)" />
          <text x="270" y="98" textAnchor="middle" fill="#D6DAE2" fontSize="9" fontFamily="monospace">
            Branch B
          </text>

          <rect x="18" y="135" width="56" height="16" rx="5" fill="#10171D" stroke="rgba(91,184,255,0.35)" />
          <rect x="106" y="135" width="56" height="16" rx="5" fill="#10171D" stroke="rgba(91,184,255,0.35)" />
          <rect x="242" y="135" width="56" height="16" rx="5" fill="#10171D" stroke="rgba(224,177,90,0.35)" />
        </svg>

        <div className="relative flex items-center justify-between text-[10px] font-mono text-[#6E7687]">
          <span>Interactive Hierarchy Concept</span>
          <span className="text-[#34D399]">Live on Netlify</span>
        </div>
      </div>
    )
  }

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-[#5BB8FF]/20 bg-[#07090F] p-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 75% 30%, rgba(91,184,255,0.13), transparent 52%), radial-gradient(circle at 20% 80%, rgba(224,177,90,0.08), transparent 50%)',
        }}
      />
      <div className="relative flex items-center justify-between border-b border-white/[0.08] pb-3">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#A8B0BE]">
          <Film className="h-3.5 w-3.5 text-[#5BB8FF]" />
          Visual Showcase Reel
        </span>
        <span className="font-mono text-[9.5px] uppercase tracking-wider text-[#6E7687]">
          HTML · CSS
        </span>
      </div>

      {/* Editorial Film Frame Layout */}
      <div className="relative my-4 grid grid-cols-3 gap-2.5">
        {[
          { ratio: 'FRAME 01', label: 'Cinematography', accent: 'border-[#5BB8FF]/30' },
          { ratio: 'FRAME 02', label: 'Visual Story', accent: 'border-[#E0B15A]/30' },
          { ratio: 'FRAME 03', label: 'Asset Gallery', accent: 'border-white/15' },
        ].map((frame) => (
          <div
            key={frame.ratio}
            className={`flex aspect-[4/3] flex-col justify-between rounded-lg border ${frame.accent} bg-gradient-to-br from-white/[0.05] to-transparent p-2.5`}
          >
            <span className="font-mono text-[8.5px] tracking-widest text-[#6E7687]">
              {frame.ratio}
            </span>
            <span className="text-[10px] font-medium text-[#D6DAE2]">
              {frame.label}
            </span>
          </div>
        ))}
      </div>

      {/* Timeline Track Bar */}
      <div className="relative space-y-2">
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
          <div
            className="h-full w-2/3 rounded-full"
            style={{
              background:
                'linear-gradient(90deg, var(--accent-secondary), var(--accent-primary))',
            }}
          />
        </div>
        <div className="flex items-center justify-between font-mono text-[10px] text-[#6E7687]">
          <span>Storyboard Showcase Layout</span>
          <span className="text-[#5BB8FF]">GitHub + Netlify</span>
        </div>
      </div>
    </div>
  )
}
