import React from 'react'
import { motion } from 'framer-motion'
import { PORTFOLIO_DATA } from '../data/portfolio'
import { SectionHeader } from './SectionHeader'
import { TiltCard } from './TiltCard'

export const Certifications: React.FC = () => {
  return (
    <section
      id="certifications"
      className="section-shell border-t border-white/[0.06]"
    >
      <div className="container-editorial">
        <SectionHeader
          index="07"
          eyebrow={PORTFOLIO_DATA.certifications.eyebrow}
          title={PORTFOLIO_DATA.certifications.title}
          italicWord="Certifications"
          description="Completed coursework certifications reflecting continued commitment to Python and foundational Linux systems."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {PORTFOLIO_DATA.certifications.items.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                delay: idx * 0.08,
                duration: 0.55,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <TiltCard className="surface-card-interactive flex h-full flex-col justify-center rounded-2xl p-6 sm:p-7">
                <h3 className="font-display text-xl font-semibold text-[#F3F1EC]">
                  {cert.name}
                </h3>
                <p className="mt-1.5 text-sm text-[#A8B0BE]">
                  {cert.issuer}
                </p>
              </TiltCard>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
