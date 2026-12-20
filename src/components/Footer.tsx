import React from 'react'
import { motion } from 'framer-motion'
import { ArrowUp, Mail } from 'lucide-react'
import { PORTFOLIO_DATA } from '../data/portfolio'
import { GitHubIcon, HackerRankIcon, LeetCodeIcon } from './Icons'

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="border-t border-white/[0.08] bg-[#06070A] py-12">
      <div className="container-editorial">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center justify-between gap-6 md:flex-row"
        >
          {/* Left Identity */}
          <div className="text-center md:text-left">
            <p className="font-display text-sm font-semibold tracking-wide text-[#F3F1EC]">
              Designed &amp; Built by Joel Glackson
            </p>
            <p className="mt-1 font-mono text-[11px] text-[#6E7687]">
              &copy; {currentYear} {PORTFOLIO_DATA.personal.fullName} ·{' '}
              {PORTFOLIO_DATA.personal.domain}
            </p>
          </div>

          {/* Social Links — GitHub, LeetCode, HackerRank, Email (No LinkedIn) */}
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <a
              href={PORTFOLIO_DATA.personal.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#0B0D12] text-[#A8B0BE] transition-colors hover:border-white/35 hover:text-[#F3F1EC]"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={PORTFOLIO_DATA.personal.socials.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#0B0D12] text-[#A8B0BE] transition-colors hover:border-[#E0B15A]/50 hover:text-[#E0B15A]"
            >
              <LeetCodeIcon className="h-4 w-4" />
            </a>
            <a
              href={PORTFOLIO_DATA.personal.socials.hackerrank}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="HackerRank profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#0B0D12] text-[#A8B0BE] transition-colors hover:border-[#34D399]/50 hover:text-[#34D399]"
            >
              <HackerRankIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PORTFOLIO_DATA.personal.email}`}
              aria-label="Send email"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#0B0D12] text-[#A8B0BE] transition-colors hover:border-[#5BB8FF]/50 hover:text-[#5BB8FF]"
            >
              <Mail className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="ml-2 inline-flex h-10 items-center gap-1.5 rounded-full border border-[#E0B15A]/30 bg-[#E0B15A]/[0.08] px-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#E0B15A] transition-colors hover:border-[#E0B15A]/60 hover:bg-[#E0B15A]/15"
            >
              Top
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
