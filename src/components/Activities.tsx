import React from 'react'
import { motion } from 'framer-motion'
import { CalendarPlus, Compass, TerminalSquare } from 'lucide-react'
import { PORTFOLIO_DATA } from '../data/portfolio'
import { SectionHeader } from './SectionHeader'

export const Activities: React.FC = () => {
  const { club } = PORTFOLIO_DATA.activities

  return (
    <section
      id="activities"
      className="section-shell border-t border-white/[0.06]"
    >
      <div className="container-editorial">
        <SectionHeader
          index="08"
          eyebrow={PORTFOLIO_DATA.activities.eyebrow}
          title={PORTFOLIO_DATA.activities.title}
          italicWord="Academics"
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="surface-card mt-12 rounded-3xl p-6 sm:p-9"
        >
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#5BB8FF]/30 bg-[#5BB8FF]/10 px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#5BB8FF]">
                <TerminalSquare className="h-3.5 w-3.5" />
                Technical Club Association
              </div>

              <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-[#F3F1EC] sm:text-3xl">
                {club.name}
              </h3>
              <p className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-[#E0B15A]">
                {club.institution}
              </p>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#A8B0BE] sm:text-[0.98rem]">
                {club.description}
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
              {club.futureSlots.map((slot, idx) => {
                const Icon = idx === 0 ? CalendarPlus : idx === 1 ? Compass : TerminalSquare
                return (
                  <div
                    key={slot}
                    className="flex items-center gap-3 rounded-xl border border-dashed border-white/[0.12] bg-[#06070A]/60 px-4 py-3.5"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-[#A8B0BE]" />
                    <div>
                      <p className="text-xs font-medium text-[#F3F1EC]">{slot}</p>
                      <p className="font-mono text-[10px] text-[#6E7687]">
                        Space for future updates
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
