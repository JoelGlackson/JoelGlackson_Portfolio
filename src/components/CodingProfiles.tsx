import React from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { PORTFOLIO_DATA } from '../data/portfolio'
import { HackerRankIcon, LeetCodeIcon } from './Icons'
import { SectionHeader } from './SectionHeader'
import { TiltCard } from './TiltCard'

export const CodingProfiles: React.FC = () => {
  return (
    <section
      id="coding-profiles"
      className="section-shell border-t border-white/[0.06]"
    >
      <div className="container-editorial">
        <SectionHeader
          index="06"
          eyebrow={PORTFOLIO_DATA.codingProfiles.eyebrow}
          title={PORTFOLIO_DATA.codingProfiles.title}
          italicWord="Improve."
          description="Dedicated platforms where I strengthen algorithmic thinking, data structures and programming fundamentals through consistent practice."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {PORTFOLIO_DATA.codingProfiles.profiles.map((profile, idx) => {
            const isLeetCode = profile.id === 'leetcode'
            return (
              <motion.a
                key={profile.id}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  delay: idx * 0.08,
                  duration: 0.55,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group block focus-visible:rounded-3xl"
              >
                <TiltCard
                  className={`h-full rounded-3xl border p-7 transition-colors sm:p-9 ${
                    isLeetCode
                      ? 'border-[#E0B15A]/24 bg-gradient-to-br from-[#E0B15A]/[0.06] via-[#0B0D12] to-[#0B0D12] hover:border-[#E0B15A]/55'
                      : 'border-[#34D399]/24 bg-gradient-to-br from-[#34D399]/[0.06] via-[#0B0D12] to-[#0B0D12] hover:border-[#34D399]/55'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <span
                        className={`flex h-13 w-13 items-center justify-center rounded-2xl border ${
                          isLeetCode
                            ? 'border-[#E0B15A]/35 bg-[#E0B15A]/12 text-[#E0B15A]'
                            : 'border-[#34D399]/35 bg-[#34D399]/12 text-[#34D399]'
                        }`}
                      >
                        {isLeetCode ? (
                          <LeetCodeIcon className="h-6 w-6" />
                        ) : (
                          <HackerRankIcon className="h-6 w-6" />
                        )}
                      </span>
                      <div>
                        <h3 className="font-display text-2xl font-semibold text-[#F3F1EC]">
                          {profile.platform}
                        </h3>
                        <p className="font-mono text-xs text-[#A8B0BE]">
                          {profile.handle}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-[#A8B0BE] transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:border-white/35 group-hover:text-[#F3F1EC]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <p className="mt-6 text-sm leading-relaxed text-[#A8B0BE] sm:text-[0.96rem]">
                    {profile.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {profile.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="rounded-full border border-white/[0.09] bg-[#06070A]/65 px-3 py-1 font-mono text-[10.5px] text-[#D6DAE2]"
                      >
                        {area}
                      </span>
                    ))}
                  </div>

                  {/* Configurable stats slot — intentionally hidden while empty */}
                  {profile.stats.length > 0 && (
                    <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/[0.08] pt-5 sm:grid-cols-3">
                      {profile.stats.map((stat) => (
                        <div key={stat.label}>
                          <p className="font-display text-xl font-semibold text-[#F3F1EC]">
                            {stat.value}
                          </p>
                          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E7687]">
                            {stat.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mt-7 flex items-center justify-between border-t border-white/[0.08] pt-4 text-xs font-medium">
                    <span
                      className={isLeetCode ? 'text-[#E0B15A]' : 'text-[#34D399]'}
                    >
                      Visit {profile.platform} Profile
                    </span>
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#6E7687]">
                      External Link
                    </span>
                  </div>
                </TiltCard>
              </motion.a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
