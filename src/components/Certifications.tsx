import React from 'react'
import { motion } from 'framer-motion'
import { Award, FileBadge2, ExternalLink } from 'lucide-react'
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
              <TiltCard className="surface-card-interactive flex h-full flex-col rounded-2xl p-5">
                {/* Editable Certificate Image Placeholder */}
                <div className="relative flex aspect-[16/10] w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-white/[0.08] bg-[#06070A]">
                  {cert.imageUrl ? (
                    <img
                      src={cert.imageUrl}
                      alt={`${cert.name} certificate from ${cert.issuer}`}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <>
                      <div
                        aria-hidden="true"
                        className="absolute inset-0"
                        style={{
                          background:
                            'radial-gradient(circle at 50% 30%, rgba(224,177,90,0.11), transparent 65%)',
                        }}
                      />
                      <span className="absolute left-3 top-3 h-3 w-3 border-l border-t border-[#E0B15A]/45" />
                      <span className="absolute right-3 top-3 h-3 w-3 border-r border-t border-[#E0B15A]/45" />
                      <span className="absolute bottom-3 left-3 h-3 w-3 border-b border-l border-[#E0B15A]/45" />
                      <span className="absolute bottom-3 right-3 h-3 w-3 border-b border-r border-[#E0B15A]/45" />

                      <FileBadge2 className="relative h-9 w-9 text-[#E0B15A]/80" />
                      <span className="relative mt-2.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#6E7687]">
                        Certificate Image Slot
                      </span>
                    </>
                  )}
                </div>

                <div className="mt-5 flex flex-1 flex-col">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] text-[#E0B15A]">
                      CERT {cert.index}
                    </span>
                    <Award className="h-4 w-4 text-[#5BB8FF]" />
                  </div>

                  <h3 className="mt-3 font-display text-xl font-semibold text-[#F3F1EC]">
                    {cert.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#A8B0BE]">
                    {cert.issuer}
                  </p>

                  {cert.date && (
                    <p className="mt-3 font-mono text-[11px] text-[#6E7687]">
                      Issued: {cert.date}
                    </p>
                  )}

                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#E0B15A] hover:underline"
                    >
                      Verify Credential
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </TiltCard>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
