import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { PORTFOLIO_DATA, type SkillCategoryId } from '../data/portfolio'
import { TechIcon } from './Icons'
import { SectionHeader } from './SectionHeader'
import { TiltCard } from './TiltCard'

const FILTER_TABS: { id: SkillCategoryId; label: string }[] = [
  { id: 'all', label: 'All Domains' },
  { id: 'languages', label: 'Languages' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'database', label: 'Database' },
  { id: 'libraries', label: 'Python Libraries' },
]

export const Skills: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<SkillCategoryId>('all')

  const visibleCategories =
    activeFilter === 'all'
      ? PORTFOLIO_DATA.skills.categories
      : PORTFOLIO_DATA.skills.categories.filter((cat) => cat.id === activeFilter)

  return (
    <section id="skills" className="section-shell border-t border-white/[0.06]">
      <div className="container-editorial">
        <SectionHeader
          index="03"
          eyebrow="Technical Stack"
          title="Tools & Technical Craft"
          italicWord="Technical Craft"
          description="Structured overview of technologies I build and study with — anchored around Python and Django."
        />

        {/* Primary Specialization Spotlight: Python & Django */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 rounded-3xl border border-[#E0B15A]/30 bg-gradient-to-br from-[#E0B15A]/[0.08] via-[#0B0D12] to-[#5BB8FF]/[0.045] p-6 sm:p-9"
        >
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E0B15A]/35 bg-[#E0B15A]/12 px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#E0B15A]">
                <Star className="h-3 w-3" />
                {PORTFOLIO_DATA.skills.primaryFocus.badge}
              </span>
              <h3 className="mt-4 font-display text-2xl font-semibold text-[#F3F1EC] sm:text-3xl">
                {PORTFOLIO_DATA.skills.primaryFocus.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#A8B0BE] sm:text-[0.96rem]">
                {PORTFOLIO_DATA.skills.primaryFocus.description}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {PORTFOLIO_DATA.skills.primaryFocus.stack.map((core) => (
                <TiltCard
                  key={core.name}
                  className="rounded-2xl border border-white/[0.1] bg-[#06070A]/80 p-6 transition-colors hover:border-[#E0B15A]/45"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#E0B15A]/30 bg-[#E0B15A]/12 text-[#E0B15A]">
                      <TechIcon icon={core.icon} className="h-6 w-6" />
                    </span>
                    <div>
                      <p className="font-display text-lg font-semibold text-[#F3F1EC]">
                        {core.name}
                      </p>
                      <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#E0B15A]">
                        Core Focus
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#A8B0BE]">
                    {core.detail}
                  </p>
                </TiltCard>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Interactive Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mt-12 flex flex-wrap gap-2"
        >
          {FILTER_TABS.map((tab) => {
            const isSelected = activeFilter === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(tab.id)}
                className={`relative rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-colors ${
                  isSelected
                    ? 'text-[#06070A]'
                    : 'border border-white/[0.09] bg-[#0B0D12] text-[#A8B0BE] hover:border-white/25 hover:text-[#F3F1EC]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="skills-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-[#E0B15A]"
                  />
                )}
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* Categorized Technology Dashboard */}
        <motion.div layout className="mt-8 grid items-start gap-6 lg:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => (
              <motion.article
                key={category.id}
                layout
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className={`surface-card rounded-2xl p-6 sm:p-7 ${
                  category.id === 'languages' ||
                  category.id === 'frontend' ||
                  category.id === 'libraries'
                    ? 'lg:col-span-2'
                    : ''
                }`}
              >
                <div className="mb-6 flex flex-wrap items-end justify-between gap-2 border-b border-white/[0.07] pb-4">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[#F3F1EC] sm:text-xl">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#A8B0BE] sm:text-sm">
                      {category.subtitle}
                    </p>
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6E7687]">
                    {category.items.length}{' '}
                    {category.items.length === 1 ? 'item' : 'items'}
                  </span>
                </div>

                <div
                  className={`grid gap-3 ${
                    category.id === 'languages' ||
                    category.id === 'frontend' ||
                    category.id === 'libraries'
                      ? 'sm:grid-cols-2 lg:grid-cols-3'
                      : 'sm:grid-cols-2'
                  }`}
                >
                  {category.items.map((skill) => {
                    const isPrimary = skill.levelTag === 'Primary Focus'
                    const isEntry = skill.levelTag === 'Entry-Level'
                    return (
                      <div
                        key={`${category.id}-${skill.name}`}
                        className={`group flex items-start gap-3.5 rounded-xl border p-4 transition-all duration-200 hover:-translate-y-0.5 ${
                          isPrimary
                            ? 'border-[#E0B15A]/30 bg-[#E0B15A]/[0.05] hover:border-[#E0B15A]/55'
                            : 'border-white/[0.07] bg-[#06070A]/60 hover:border-white/[0.2] hover:bg-[#10131B]'
                        }`}
                      >
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                            isPrimary
                              ? 'border-[#E0B15A]/35 bg-[#E0B15A]/12 text-[#E0B15A]'
                              : 'border-white/[0.09] bg-white/[0.03] text-[#5BB8FF] group-hover:border-[#5BB8FF]/35'
                          }`}
                        >
                          <TechIcon icon={skill.icon} className="h-[18px] w-[18px]" />
                        </span>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-sm font-semibold text-[#F3F1EC]">
                              {skill.name}
                            </span>
                            {isPrimary && (
                              <span className="rounded-full border border-[#E0B15A]/35 bg-[#E0B15A]/12 px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#E0B15A]">
                                Primary
                              </span>
                            )}
                            {isEntry && (
                              <span className="rounded-full border border-[#5BB8FF]/30 bg-[#5BB8FF]/10 px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#5BB8FF]">
                                Entry-Level
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-[#A8B0BE]">
                            {skill.detail}
                          </p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
