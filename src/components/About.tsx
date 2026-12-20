import React from 'react'
import { motion } from 'framer-motion'
import { Compass, Layers, Target } from 'lucide-react'
import { PORTFOLIO_DATA } from '../data/portfolio'
import { SectionHeader } from './SectionHeader'
import { TiltCard } from './TiltCard'

const PILLAR_ICONS = [Layers, Compass, Target] as const

export const About: React.FC = () => {
  return (
    <section id="about" className="section-shell border-t border-white/[0.06]">
      <div className="container-editorial">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5">
            <SectionHeader
              index="01"
              eyebrow={PORTFOLIO_DATA.about.eyebrow}
              title={PORTFOLIO_DATA.about.title}
              italicWord="Code"
            />

            <motion.blockquote
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: 0.15, duration: 0.6 }}
              className="mt-8 border-l-2 border-[#E0B15A]/60 pl-5"
            >
              <p className="font-serif-editorial text-2xl italic leading-snug text-[#F3F1EC] sm:text-[1.75rem]">
                &ldquo;{PORTFOLIO_DATA.personal.brandMessage}&rdquo;
              </p>
              <footer className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#6E7687]">
                Career Goal
              </footer>
              <p className="mt-1.5 text-sm leading-relaxed text-[#A8B0BE]">
                {PORTFOLIO_DATA.personal.careerGoal}
              </p>
            </motion.blockquote>
          </div>

          {/* Right Narrative Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-5 text-base leading-[1.78] text-[#A8B0BE] sm:text-[1.06rem]"
            >
              {PORTFOLIO_DATA.about.paragraphs.map((text, idx) => (
                <p key={idx} className={idx === 0 ? 'text-[#F3F1EC]/92' : ''}>
                  {text}
                </p>
              ))}
            </motion.div>

            {/* Focus Areas / Technical Interests */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: 0.12, duration: 0.55 }}
              className="mt-9"
            >
              <p className="mb-3.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#6E7687]">
                Core Technical Interests
              </p>
              <div className="flex flex-wrap gap-2">
                {PORTFOLIO_DATA.about.interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-full border border-white/[0.09] bg-[#0B0D12] px-3.5 py-1.5 text-xs font-medium text-[#D6DAE2] transition-colors hover:border-[#E0B15A]/45 hover:text-[#E0B15A]"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Three Editorial Highlights: 01 BUILD, 02 EXPLORE, 03 SOLVE */}
        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {PORTFOLIO_DATA.about.pillars.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx] ?? Layers
            return (
              <motion.div
                key={pillar.index}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  delay: idx * 0.08,
                  duration: 0.55,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <TiltCard className="surface-card-interactive h-full rounded-2xl p-7">
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-xs tracking-[0.18em] text-[#E0B15A]">
                      {pillar.index} — {pillar.title}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#5BB8FF]">
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold text-[#F3F1EC]">
                    {pillar.title.charAt(0) + pillar.title.slice(1).toLowerCase()}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A8B0BE]">
                    {pillar.description}
                  </p>
                </TiltCard>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
