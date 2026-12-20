import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  CircleDashed,
  X,
} from 'lucide-react'
import { PORTFOLIO_DATA, type ProjectItem } from '../data/portfolio'
import { GitHubIcon } from './Icons'
import { ProjectVisual } from './ProjectVisuals'
import { SectionHeader } from './SectionHeader'
import { TiltCard } from './TiltCard'

const TONE_CLASSES: Record<ProjectItem['statusTone'], string> = {
  amber: 'border-[#E0B15A]/35 bg-[#E0B15A]/12 text-[#E0B15A]',
  emerald: 'border-[#34D399]/35 bg-[#34D399]/12 text-[#34D399]',
  cyan: 'border-[#5BB8FF]/35 bg-[#5BB8FF]/12 text-[#5BB8FF]',
}

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)

  useEffect(() => {
    if (!selectedProject) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedProject])

  return (
    <section id="projects" className="section-shell border-t border-white/[0.06]">
      <div className="container-editorial">
        <SectionHeader
          index="04"
          eyebrow="Selected Work"
          title="Featured Projects"
          italicWord="Projects"
          description="Practical software projects built through hackathons, academic coursework and personal exploration — with transparent distinction between implemented functionality and planned features."
        />

        <div className="mt-14 space-y-8">
          {PORTFOLIO_DATA.projects.map((project, idx) => {
            const isPrimary = idx === 0
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <TiltCard
                  maxTilt={2.4}
                  className={`group rounded-3xl border p-6 sm:p-8 lg:p-10 ${
                    isPrimary
                      ? 'border-[#E0B15A]/28 bg-gradient-to-br from-[#E0B15A]/[0.05] via-[#0B0D12] to-[#0B0D12]'
                      : 'surface-card-interactive'
                  }`}
                >
                  <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
                    {/* Visual Column */}
                    <div
                      className={`w-full lg:col-span-6 ${
                        project.previewImageUrl ? '' : 'aspect-[16/10]'
                      } ${idx % 2 === 1 ? 'lg:order-2' : ''}`}
                    >
                      <ProjectVisual project={project} />
                    </div>

                    {/* Content Column */}
                    <div
                      className={`flex flex-col lg:col-span-6 ${
                        idx % 2 === 1 ? 'lg:order-1' : ''
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-xs text-[#E0B15A]">
                          PROJECT {project.index}
                        </span>
                        <span
                          className={`inline-flex items-center rounded-full border px-3 py-0.5 font-mono text-[10.5px] uppercase tracking-[0.12em] ${TONE_CLASSES[project.statusTone]}`}
                        >
                          {project.status}
                        </span>
                      </div>

                      <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#6E7687]">
                        {project.category}
                      </p>

                      <h3 className="mt-2 font-display text-2xl font-semibold leading-tight text-[#F3F1EC] sm:text-[1.75rem]">
                        {project.title}
                      </h3>

                      <p className="mt-3.5 text-sm leading-relaxed text-[#A8B0BE] sm:text-[0.96rem]">
                        {project.overview}
                      </p>

                      {/* Role & Contribution */}
                      <div className="mt-5 rounded-xl border border-white/[0.07] bg-[#06070A]/60 p-4">
                        <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#E0B15A]">
                          My Role — {project.roleLabel}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#D6DAE2] sm:text-[0.84rem]">
                          {project.contribution[0]}
                        </p>
                      </div>

                      {/* Tech Tags */}
                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-white/[0.09] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-[#D6DAE2]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Actions */}
                      <div className="mt-7 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-2 rounded-full bg-[#E0B15A] px-5 py-2.5 text-xs font-semibold text-[#06070A] transition-colors hover:bg-[#EDC271]"
                        >
                          View Case Study
                          <ChevronRight className="h-3.5 w-3.5" />
                        </button>

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-[#F3F1EC] transition-colors hover:border-[#E0B15A]/50 hover:text-[#E0B15A]"
                          >
                            Live Demo
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}

                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-[#F3F1EC] transition-colors hover:border-white/40"
                          >
                            <GitHubIcon className="h-3.5 w-3.5" />
                            GitHub
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.article>
            )
          })}
        </div>
      </div>

      {/* Case Study Deep-Dive Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#06070A]/82 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/[0.14] bg-[#0B0D12] p-6 shadow-2xl sm:p-9"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project case study"
                className="sticky float-right top-0 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#06070A] text-[#A8B0BE] transition-colors hover:border-[#E0B15A]/50 hover:text-[#F3F1EC]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex flex-wrap items-center gap-2.5 pr-12">
                <span className="font-mono text-xs text-[#E0B15A]">
                  PROJECT {selectedProject.index}
                </span>
                <span
                  className={`inline-flex items-center rounded-full border px-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] ${TONE_CLASSES[selectedProject.statusTone]}`}
                >
                  {selectedProject.status}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-3 pr-10 font-display text-2xl font-semibold text-[#F3F1EC] sm:text-3xl"
              >
                {selectedProject.title}
              </h3>
              <p className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-[#6E7687]">
                {selectedProject.category}
              </p>

              {/* Problem & Solution */}
              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/[0.08] bg-[#06070A]/70 p-5">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#FB7185]">
                    Problem Statement
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A8B0BE]">
                    {selectedProject.problem}
                  </p>
                </div>
                <div className="rounded-2xl border border-white/[0.08] bg-[#06070A]/70 p-5">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#34D399]">
                    Solution Approach
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A8B0BE]">
                    {selectedProject.solution}
                  </p>
                </div>
              </div>

              {/* Hackathon Metadata when applicable */}
              {selectedProject.hackathonMeta && (
                <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl border border-[#E0B15A]/25 bg-[#E0B15A]/[0.06] p-4 sm:grid-cols-4">
                  <div>
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#E0B15A]">
                      Event
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[#F3F1EC]">
                      {selectedProject.hackathonMeta.event}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#E0B15A]">
                      Team
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[#F3F1EC]">
                      {selectedProject.hackathonMeta.team} ({selectedProject.hackathonMeta.teamSize})
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#E0B15A]">
                      Venue
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[#F3F1EC]">
                      {selectedProject.hackathonMeta.venue}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#E0B15A]">
                      Dates
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[#F3F1EC]">
                      {selectedProject.hackathonMeta.dates}
                    </p>
                  </div>
                </div>
              )}

              {/* Contribution List */}
              <div className="mt-7">
                <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E0B15A]">
                  My Contribution — {selectedProject.roleLabel}
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selectedProject.contribution.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#D6DAE2]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#34D399]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Implemented vs Proposed Scope Breakdown */}
              {(selectedProject.implementedFeatures ||
                selectedProject.proposedFeatures) && (
                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                  {selectedProject.implementedFeatures && (
                    <div className="rounded-2xl border border-[#34D399]/25 bg-[#34D399]/[0.04] p-5">
                      <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#34D399]">
                        Implemented (Verified)
                      </p>
                      <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#D6DAE2]">
                        {selectedProject.implementedFeatures.map((feat) => (
                          <li key={feat} className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#34D399]" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {selectedProject.proposedFeatures && (
                    <div className="rounded-2xl border border-[#5BB8FF]/25 bg-[#5BB8FF]/[0.04] p-5">
                      <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#5BB8FF]">
                        Proposed / Planned Scope
                      </p>
                      <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#D6DAE2]">
                        {selectedProject.proposedFeatures.map((feat) => (
                          <li key={feat} className="flex items-start gap-2">
                            <CircleDashed className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#5BB8FF]" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {/* Grouped Tech Stack */}
              {selectedProject.stackGroups && (
                <div className="mt-7 space-y-4">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A8B0BE]">
                    Full Technology Stack
                  </h4>
                  {selectedProject.stackGroups.map((group) => (
                    <div key={group.label}>
                      <p className="mb-2 text-xs font-medium text-[#E0B15A]">
                        {group.label}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {group.items.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-[#D6DAE2]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Modal Links */}
              {(selectedProject.liveUrl || selectedProject.repoUrl) && (
                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-6">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#E0B15A] px-5 py-2.5 text-xs font-semibold text-[#06070A] transition-colors hover:bg-[#EDC271]"
                    >
                      Open Live Demo
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {selectedProject.repoUrl && (
                    <a
                      href={selectedProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 text-xs font-medium text-[#F3F1EC] transition-colors hover:border-white/40"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      View Source on GitHub
                    </a>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
