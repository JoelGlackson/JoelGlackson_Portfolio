import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Mail, MapPin, Terminal } from 'lucide-react'
import { PORTFOLIO_DATA } from '../data/portfolio'
import { GitHubIcon, HackerRankIcon, LeetCodeIcon } from './Icons'
import { TiltCard } from './TiltCard'

export const Hero: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0)
  const roles = PORTFOLIO_DATA.hero.roles

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length)
    }, 3200)
    return () => window.clearInterval(interval)
  }, [roles.length])

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-x-clip pb-16 pt-28 sm:pt-32 lg:pb-24"
    >
      <div className="container-editorial">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Column — Editorial Identity */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E0B15A]/30 bg-[#E0B15A]/[0.08] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#E0B15A]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E0B15A]" aria-hidden="true" />
                {PORTFOLIO_DATA.personal.brandMessage}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#A8B0BE]">
                <MapPin className="h-3.5 w-3.5 text-[#5BB8FF]" />
                {PORTFOLIO_DATA.personal.location}
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="font-mono text-sm tracking-wide text-[#A8B0BE] sm:text-base"
            >
              {PORTFOLIO_DATA.hero.greeting}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.14, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 font-display text-[clamp(2.5rem,5.4vw,4.6rem)] font-semibold leading-[1.03] tracking-[-0.03em] text-[#F3F1EC]"
            >
              {PORTFOLIO_DATA.hero.headlineLead}{' '}
              <span className="font-serif-editorial text-[1.08em] font-normal italic text-[#E0B15A]">
                {PORTFOLIO_DATA.hero.headlineAccent}
              </span>
            </motion.h1>

            {/* Animated Role Rotator */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.24, duration: 0.55 }}
              className="mt-6 flex items-center gap-3"
            >
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#5BB8FF]/30 bg-[#5BB8FF]/10 text-[#5BB8FF]">
                <Terminal className="h-3.5 w-3.5" />
              </span>
              <div className="relative h-8 flex-1 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roles[roleIndex]}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -18 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 flex items-center font-mono text-sm font-medium text-[#F3F1EC] sm:text-base"
                  >
                    {roles[roleIndex]}
                    <span className="ml-2 inline-block h-4 w-[2px] animate-pulse bg-[#E0B15A]" />
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32, duration: 0.55 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#A8B0BE] sm:text-[1.08rem]"
            >
              {PORTFOLIO_DATA.hero.description}
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.55 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#E0B15A] px-6 py-3.5 text-sm font-semibold text-[#06070A] transition-all hover:bg-[#EDC271]"
              >
                Explore My Work
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3.5 text-sm font-medium text-[#F3F1EC] transition-all hover:border-[#E0B15A]/50 hover:bg-[#E0B15A]/[0.07]"
              >
                <Mail className="h-4 w-4 text-[#E0B15A]" />
                Let&apos;s Connect
              </button>
            </motion.div>

            {/* Social Links — GitHub, LeetCode, HackerRank only (no LinkedIn) */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.48, duration: 0.5 }}
              className="mt-10 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-7"
            >
              <span className="mr-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#6E7687]">
                Profiles
              </span>
              <a
                href={PORTFOLIO_DATA.personal.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0B0D12]/80 px-3.5 py-2 text-xs font-medium text-[#A8B0BE] transition-colors hover:border-white/30 hover:text-[#F3F1EC]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                GitHub
              </a>
              <a
                href={PORTFOLIO_DATA.personal.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0B0D12]/80 px-3.5 py-2 text-xs font-medium text-[#A8B0BE] transition-colors hover:border-[#E0B15A]/50 hover:text-[#E0B15A]"
              >
                <LeetCodeIcon className="h-3.5 w-3.5" />
                LeetCode
              </a>
              <a
                href={PORTFOLIO_DATA.personal.socials.hackerrank}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0B0D12]/80 px-3.5 py-2 text-xs font-medium text-[#A8B0BE] transition-colors hover:border-[#34D399]/50 hover:text-[#34D399]"
              >
                <HackerRankIcon className="h-3.5 w-3.5" />
                HackerRank
              </a>
            </motion.div>
          </div>

          {/* Right Column — Creative Animated Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.22, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[400px] lg:col-span-5 lg:max-w-[420px]"
          >
            {/* Outer subtle rotating orbital ring */}
            <div
              aria-hidden="true"
              className="animate-orbit-slow pointer-events-none absolute -inset-6 rounded-full border border-dashed border-[#E0B15A]/20"
            >
              <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#E0B15A]/70" />
              <span className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#5BB8FF]/70" />
            </div>

            <TiltCard
              maxTilt={5}
              className="group rounded-[2rem] border border-white/[0.12] bg-[#0B0D12] p-3 shadow-2xl"
            >
              {/* Frame Header Metadata */}
              <div className="mb-3 flex items-center justify-between px-2 pt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#6E7687]">
                <span>{PORTFOLIO_DATA.personal.fullName}</span>
                <span className="inline-flex items-center gap-1.5 text-[#A8B0BE]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" aria-hidden="true" />
                  MCA · PYTHON FSD
                </span>
              </div>

              {/* Replaceable Profile Image Container */}
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.45rem] border border-white/[0.08] bg-[#080A0F]">
                {PORTFOLIO_DATA.personal.profileImageUrl ? (
                  <>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'radial-gradient(circle at 50% 34%, rgba(224,177,90,0.2) 0%, rgba(91,184,255,0.08) 44%, rgba(6,7,10,0.96) 84%)',
                      }}
                    />

                    {/* Subtle studio corner reticles */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-5 top-5 h-5 w-5 border-l border-t border-[#E0B15A]/45"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-5 top-5 h-5 w-5 border-r border-t border-[#E0B15A]/45"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-5 left-5 h-5 w-5 border-b border-l border-[#E0B15A]/45"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-5 right-5 h-5 w-5 border-b border-r border-[#E0B15A]/45"
                    />

                    <img
                      src={PORTFOLIO_DATA.personal.profileImageUrl}
                      alt={`${PORTFOLIO_DATA.personal.fullName} — ${PORTFOLIO_DATA.personal.title}`}
                      className="relative z-[1] h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </>
                ) : (
                  /* Premium Architectural Portrait Placeholder */
                  <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden p-6">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{
                        background:
                          'radial-gradient(circle at 50% 34%, rgba(224,177,90,0.16) 0%, rgba(91,184,255,0.06) 42%, rgba(6,7,10,0.95) 82%)',
                      }}
                    />

                    {/* Subtle studio corner reticles */}
                    <span className="absolute left-5 top-5 h-5 w-5 border-l border-t border-[#E0B15A]/45" />
                    <span className="absolute right-5 top-5 h-5 w-5 border-r border-t border-[#E0B15A]/45" />
                    <span className="absolute bottom-5 left-5 h-5 w-5 border-b border-l border-[#E0B15A]/45" />
                    <span className="absolute bottom-5 right-5 h-5 w-5 border-b border-r border-[#E0B15A]/45" />

                    {/* Sculpted abstract silhouette + monogram */}
                    <div className="relative flex flex-col items-center">
                      <svg
                        viewBox="0 0 200 220"
                        className="h-44 w-40 opacity-85"
                        aria-hidden="true"
                      >
                        <defs>
                          <linearGradient id="portraitSil" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor="#E0B15A" stopOpacity="0.4" />
                            <stop offset="55%" stopColor="#F3F1EC" stopOpacity="0.16" />
                            <stop offset="100%" stopColor="#5BB8FF" stopOpacity="0.22" />
                          </linearGradient>
                        </defs>
                        <circle
                          cx="100"
                          cy="76"
                          r="40"
                          fill="url(#portraitSil)"
                          stroke="rgba(243,241,236,0.22)"
                          strokeWidth="1"
                        />
                        <path
                          d="M28 212C28 164 60 136 100 136C140 136 172 164 172 212"
                          fill="url(#portraitSil)"
                          stroke="rgba(243,241,236,0.2)"
                          strokeWidth="1"
                        />
                      </svg>

                      <div className="mt-4 text-center">
                        <p className="font-display text-lg font-semibold tracking-tight text-[#F3F1EC]">
                          {PORTFOLIO_DATA.personal.displayName}
                        </p>
                        <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#E0B15A]">
                          {PORTFOLIO_DATA.personal.title}
                        </p>
                      </div>
                    </div>

                    <span className="absolute bottom-4 font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#6E7687]">
                      Portrait Placeholder · public/profile.jpg
                    </span>
                  </div>
                )}

                {/* Subtle bottom gradient for editorial polish */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-20 bg-gradient-to-t from-[#06070A]/80 to-transparent"
                />
              </div>

              {/* Frame Footer Bar */}
              <div className="mt-3 flex items-center justify-between px-2 pb-1">
                <span className="font-mono text-[11px] text-[#A8B0BE]">
                  {PORTFOLIO_DATA.personal.domain}
                </span>
                <span className="font-mono text-[11px] text-[#E0B15A]">
                  BLR · IN
                </span>
              </div>
            </TiltCard>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.75, duration: 0.6 }}
          className="mt-16 flex justify-center lg:mt-20"
        >
          <button
            type="button"
            onClick={() => scrollTo('about')}
            className="group inline-flex flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-[#6E7687] transition-colors hover:text-[#E0B15A]"
          >
            <span>Scroll to explore</span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown className="h-3.5 w-3.5" />
            </motion.span>
          </button>
        </motion.div>
      </div>
    </section>
  )
}
