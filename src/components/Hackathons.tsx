import React from 'react'
import { motion } from 'framer-motion'
import { Calendar, Code2, Compass, MapPin, Server, Users } from 'lucide-react'
import { PORTFOLIO_DATA } from '../data/portfolio'
import { SectionHeader } from './SectionHeader'
import { TiltCard } from './TiltCard'

export const Hackathons: React.FC = () => {
  const { hackathon } = PORTFOLIO_DATA

  return (
    <section id="hackathons" className="section-shell border-t border-white/[0.06]">
      <div className="container-editorial">
        <SectionHeader
          index="05"
          eyebrow={hackathon.eyebrow}
          title={hackathon.title}
          italicWord="Boundaries"
        />

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12"
        >
          <TiltCard
            maxTilt={2}
            className="rounded-3xl border border-[#E0B15A]/30 bg-gradient-to-br from-[#E0B15A]/[0.07] via-[#0B0D12] to-[#5BB8FF]/[0.045] p-6 sm:p-9 lg:p-11"
          >
            {/* Event Header Bar */}
            <div className="flex flex-wrap items-start justify-between gap-6 border-b border-white/[0.09] pb-7">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#E0B15A]/35 bg-[#E0B15A]/12 px-3.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#E0B15A]">
                  Hackathon Participation
                </span>
                <h3 className="mt-4 font-display text-3xl font-semibold tracking-tight text-[#F3F1EC] sm:text-4xl">
                  {hackathon.event}
                </h3>
                <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.15em] text-[#5BB8FF]">
                  {hackathon.projectName}
                </p>
              </div>

              {/* Event Metadata Grid */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-[#06070A]/65 px-4 py-3">
                  <Calendar className="h-4 w-4 shrink-0 text-[#E0B15A]" />
                  <div>
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#6E7687]">
                      Dates
                    </p>
                    <p className="text-xs font-medium text-[#F3F1EC]">
                      {hackathon.dates}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-[#06070A]/65 px-4 py-3">
                  <MapPin className="h-4 w-4 shrink-0 text-[#5BB8FF]" />
                  <div>
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#6E7687]">
                      Venue
                    </p>
                    <p className="text-xs font-medium text-[#F3F1EC]">
                      {hackathon.venue}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-[#06070A]/65 px-4 py-3">
                  <Users className="h-4 w-4 shrink-0 text-[#E0B15A]" />
                  <div>
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#6E7687]">
                      Team
                    </p>
                    <p className="text-xs font-medium text-[#F3F1EC]">
                      {hackathon.team} · {hackathon.teamSize}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-[#06070A]/65 px-4 py-3">
                  <Server className="h-4 w-4 shrink-0 text-[#34D399]" />
                  <div>
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#6E7687]">
                      My Role
                    </p>
                    <p className="text-xs font-medium text-[#F3F1EC]">
                      {hackathon.role}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Body Split */}
            <div className="mt-8 grid gap-8 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-7">
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E0B15A]">
                    Problem Context
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A8B0BE] sm:text-[0.98rem]">
                    {hackathon.context}
                  </p>
                </div>

                <div>
                  <h4 className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#34D399]">
                    <Code2 className="h-3.5 w-3.5" />
                    My Backend Contribution
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#D6DAE2] sm:text-[0.98rem]">
                    {hackathon.contribution}
                  </p>
                </div>

                <div>
                  <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#6E7687]">
                    Project Technology Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {hackathon.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/[0.09] bg-[#06070A]/75 px-3 py-1 font-mono text-[11px] text-[#D6DAE2]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column — Future Goals */}
              <div className="flex flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#06070A]/70 p-6 lg:col-span-5">
                <div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#5BB8FF]/30 bg-[#5BB8FF]/10 text-[#5BB8FF]">
                    <Compass className="h-5 w-5" />
                  </span>
                  <h4 className="mt-5 font-display text-lg font-semibold text-[#F3F1EC]">
                    Looking Ahead
                  </h4>
                  <p className="mt-3 text-sm leading-relaxed text-[#A8B0BE]">
                    &ldquo;{hackathon.futureGoals}&rdquo;
                  </p>
                </div>

                <div className="mt-6 border-t border-white/[0.08] pt-4 font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#6E7687]">
                  Collaborative Builder · Open to Teams
                </div>
              </div>
            </div>
          </TiltCard>
        </motion.div>
      </div>
    </section>
  )
}
