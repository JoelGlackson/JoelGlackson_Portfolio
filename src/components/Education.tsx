import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { GraduationCap, Sparkles } from 'lucide-react'
import { PORTFOLIO_DATA } from '../data/portfolio'
import { SectionHeader } from './SectionHeader'

export const Education: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  })

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section id="education" className="section-shell border-t border-white/[0.06]">
      <div className="container-editorial">
        <SectionHeader
          index="02"
          eyebrow="Academic Journey"
          title="Education & Foundations"
          italicWord="Foundations"
          description="Academic milestones across computer applications, core computing and postgraduate specialization in Artificial Intelligence and Machine Learning."
        />

        <div ref={containerRef} className="relative mt-14 max-w-4xl">
          {/* Static background timeline spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-5 top-2 w-px bg-white/[0.09] sm:left-7"
          />

          {/* Scroll-linked animated progress spine */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY, transformOrigin: 'top center' }}
            className="absolute bottom-2 left-5 top-2 w-px sm:left-7"
          >
            <div
              className="h-full w-full"
              style={{
                background:
                  'linear-gradient(180deg, var(--accent-primary) 0%, var(--accent-secondary) 100%)',
              }}
            />
          </motion.div>

          <ol className="space-y-7">
            {PORTFOLIO_DATA.education.map((entry, idx) => {
              const isCurrent = entry.status === 'Currently Pursuing'
              return (
                <motion.li
                  key={entry.id}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    delay: idx * 0.08,
                    duration: 0.55,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative pl-14 sm:pl-20"
                >
                  {/* Node marker */}
                  <span
                    className={`absolute left-[11px] top-7 flex h-5 w-5 items-center justify-center rounded-full border sm:left-[19px] ${
                      isCurrent
                        ? 'border-[#E0B15A] bg-[#06070A] shadow-[0_0_0_5px_rgba(224,177,90,0.14)]'
                        : 'border-white/25 bg-[#0B0D12]'
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isCurrent ? 'bg-[#E0B15A]' : 'bg-[#6E7687]'
                      }`}
                    />
                  </span>

                  <div
                    className={`rounded-2xl border p-6 transition-colors sm:p-8 ${
                      isCurrent
                        ? 'border-[#E0B15A]/40 bg-gradient-to-br from-[#E0B15A]/[0.07] via-[#0B0D12] to-[#0B0D12]'
                        : 'surface-card-interactive'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-xs text-[#E0B15A]">
                          EDU {entry.index}
                        </span>
                        <span className="h-3 w-px bg-white/15" aria-hidden="true" />
                        <span className="font-mono text-xs text-[#A8B0BE]">
                          {entry.period}
                        </span>
                      </div>

                      {isCurrent && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E0B15A]/40 bg-[#E0B15A]/12 px-3 py-1 font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#E0B15A]">
                          <Sparkles className="h-3 w-3" />
                          {entry.status}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-4 font-display text-xl font-semibold text-[#F3F1EC] sm:text-2xl">
                      {entry.qualification}
                    </h3>

                    {entry.specialization && (
                      <p className="mt-1.5 inline-flex items-center gap-2 text-sm font-medium text-[#5BB8FF]">
                        <GraduationCap className="h-4 w-4 shrink-0" />
                        Specialization: {entry.specialization}
                      </p>
                    )}

                    <p className="mt-2.5 text-sm font-medium text-[#D6DAE2] sm:text-base">
                      {entry.institution}
                    </p>

                    {entry.highlights && (
                      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A8B0BE]">
                        {entry.highlights}
                      </p>
                    )}
                  </div>
                </motion.li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
