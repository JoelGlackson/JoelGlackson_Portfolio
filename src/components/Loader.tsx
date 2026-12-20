import React, { useEffect } from 'react'
import { motion } from 'framer-motion'
import { PORTFOLIO_DATA } from '../data/portfolio'

interface LoaderProps {
  onComplete: () => void
}

export const Loader: React.FC<LoaderProps> = ({ onComplete }) => {
  useEffect(() => {
    const timer = window.setTimeout(onComplete, 850)
    return () => window.clearTimeout(timer)
  }, [onComplete])

  return (
    <motion.div
      aria-label="Loading portfolio"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
      className="fixed inset-0 z-[150] flex flex-col items-center justify-center bg-[#06070A]"
    >
      <motion.div
        initial={{ opacity: 0, y: 10, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center gap-5"
      >
        <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-[#E0B15A]/30 bg-[#0B0D12]">
          <span className="font-display text-xl font-semibold tracking-tight text-[#F3F1EC]">
            J<span className="text-[#E0B15A]">G</span>
          </span>
        </div>

        <div className="flex flex-col items-center gap-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.34em] text-[#A8B0BE]">
            {PORTFOLIO_DATA.personal.brandWordmark}
          </span>
          <div className="h-[1px] w-40 overflow-hidden bg-white/10">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '0%' }}
              transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full"
              style={{
                background:
                  'linear-gradient(90deg, transparent, var(--accent-primary), #F3F1EC)',
              }}
            />
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
