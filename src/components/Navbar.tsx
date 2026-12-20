import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { PORTFOLIO_DATA } from '../data/portfolio'
import { useActiveSection } from '../hooks/useActiveSection'

const SECTION_IDS = PORTFOLIO_DATA.navLinks.map((item) => item.id)

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const activeId = useActiveSection(SECTION_IDS, 180)

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    setMobileOpen(false)
    const target = document.getElementById(id)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'nav-glass py-3' : 'bg-transparent py-5'
      }`}
    >
      {/* Top scroll progress indicator */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px]"
      >
        <div
          className="h-full w-full"
          style={{
            background:
              'linear-gradient(90deg, var(--accent-secondary), var(--accent-primary))',
          }}
        />
      </motion.div>

      <div className="container-editorial flex items-center justify-between gap-4">
        {/* Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          className="group inline-flex items-center gap-3 focus-visible:rounded-md"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E0B15A]/35 bg-[#0B0D12] font-display text-xs font-semibold text-[#F3F1EC] transition-colors group-hover:border-[#E0B15A]/70">
            J<span className="text-[#E0B15A]">G</span>
          </span>
          <span className="font-display text-xs font-semibold tracking-[0.2em] text-[#F3F1EC] sm:text-[13px]">
            {PORTFOLIO_DATA.personal.brandWordmark}
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 rounded-full border border-white/[0.08] bg-[#0B0D12]/75 px-1.5 py-1 backdrop-blur-md xl:flex"
        >
          {PORTFOLIO_DATA.navLinks.map((link) => {
            const isActive = activeId === link.id
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`relative whitespace-nowrap rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-colors ${
                  isActive ? 'text-[#06070A]' : 'text-[#A8B0BE] hover:text-[#F3F1EC]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 -z-10 rounded-full bg-[#E0B15A]"
                  />
                )}
                {link.label}
              </a>
            )
          })}
        </nav>

        {/* Compact Desktop / Tablet quick nav */}
        <div className="hidden items-center gap-4 lg:flex xl:hidden">
          {['about', 'skills', 'projects', 'contact'].map((id) => {
            const item = PORTFOLIO_DATA.navLinks.find((l) => l.id === id)
            if (!item) return null
            const isActive = activeId === id
            return (
              <a
                key={id}
                href={`#${id}`}
                onClick={(e) => handleNavClick(e, id)}
                className={`text-xs font-medium tracking-wide transition-colors ${
                  isActive ? 'text-[#E0B15A]' : 'text-[#A8B0BE] hover:text-[#F3F1EC]'
                }`}
              >
                {item.label}
              </a>
            )
          })}
        </div>

        {/* Status dot + mobile trigger */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, 'contact')}
            className="hidden items-center gap-2 rounded-full border border-[#E0B15A]/30 bg-[#E0B15A]/[0.08] px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-[0.14em] text-[#E0B15A] transition-colors hover:border-[#E0B15A]/60 hover:bg-[#E0B15A]/[0.14] sm:inline-flex"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" aria-hidden="true" />
            Open to Connect
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#0B0D12]/80 text-[#F3F1EC] transition-colors hover:border-[#E0B15A]/40 xl:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mx-4 mt-3 overflow-hidden rounded-2xl border border-white/10 bg-[#0B0D12]/95 p-3 shadow-2xl backdrop-blur-xl sm:mx-8 xl:hidden"
          >
            <ul className="grid gap-1 sm:grid-cols-2">
              {PORTFOLIO_DATA.navLinks.map((link, idx) => {
                const isActive = activeId === link.id
                return (
                  <motion.li
                    key={link.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.03, duration: 0.2 }}
                  >
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => handleNavClick(e, link.id)}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#E0B15A]/15 text-[#E0B15A]'
                          : 'text-[#A8B0BE] hover:bg-white/[0.04] hover:text-[#F3F1EC]'
                      }`}
                    >
                      <span>{link.label}</span>
                      <span className="font-mono text-[10px] opacity-55">
                        0{idx + 1}
                      </span>
                    </a>
                  </motion.li>
                )
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
