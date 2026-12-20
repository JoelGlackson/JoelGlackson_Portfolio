import React from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { PORTFOLIO_DATA } from '../data/portfolio'
import { SectionHeader } from './SectionHeader'

export const CurrentlyExploring: React.FC = () => {
  const { items } = PORTFOLIO_DATA.exploring
  const marqueeItems = [...items, ...items]

  return (
    <section
      id="exploring"
      className="section-shell overflow-x-clip border-t border-white/[0.06]"
    >
      <div className="container-editorial">
        <SectionHeader
          index="09"
          eyebrow={PORTFOLIO_DATA.exploring.eyebrow}
          title={PORTFOLIO_DATA.exploring.title}
          italicWord="Always Building."
          description="Core engineering domains and emerging technologies shaping my day-to-day learning roadmap."
        />

        {/* Compact Interactive Grid */}
        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {items.map((item, idx) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                delay: idx * 0.04,
                duration: 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0B0D12] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E0B15A]/40 hover:bg-[#10131B]"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#E0B15A]">
                  {item.category}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#6E7687] transition-colors group-hover:text-[#E0B15A]" />
              </div>
              <div className="mt-4">
                <h3 className="font-display text-sm font-semibold text-[#F3F1EC]">
                  {item.name}
                </h3>
                <p className="mt-1 text-[11.5px] leading-snug text-[#A8B0BE]">
                  {item.note}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Subtle Ambient Marquee Strip */}
      <div
        aria-hidden="true"
        className="mt-14 overflow-hidden border-y border-white/[0.06] bg-[#0B0D12]/50 py-4 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]"
      >
        <div className="animate-marquee flex items-center gap-8">
          {marqueeItems.map((item, idx) => (
            <span
              key={`${item.name}-${idx}`}
              className="inline-flex items-center gap-8 whitespace-nowrap font-mono text-xs uppercase tracking-[0.2em] text-[#6E7687]"
            >
              <span>{item.name}</span>
              <span className="h-1 w-1 rounded-full bg-[#E0B15A]/60" />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
