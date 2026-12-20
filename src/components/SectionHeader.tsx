import React from 'react'
import { motion } from 'framer-motion'

interface SectionHeaderProps {
  index: string
  eyebrow: string
  title: string
  italicWord?: string
  description?: string
  align?: 'left' | 'center'
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  index,
  eyebrow,
  title,
  italicWord,
  description,
  align = 'left',
}) => {
  const isCentered = align === 'center'

  const renderTitle = () => {
    if (!italicWord || !title.includes(italicWord)) {
      return title
    }
    const [before, after] = title.split(italicWord)
    return (
      <>
        {before}
        <span className="font-serif-editorial text-[1.12em] font-normal italic text-[#E0B15A]">
          {italicWord}
        </span>
        {after}
      </>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-3xl'}
    >
      <div
        className={`mb-4 inline-flex items-center gap-3 ${
          isCentered ? 'justify-center' : ''
        }`}
      >
        <span className="font-mono text-xs text-[#E0B15A]">{index}</span>
        <span className="h-px w-8 bg-[#E0B15A]/45" aria-hidden="true" />
        <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#A8B0BE]">
          {eyebrow}
        </span>
      </div>

      <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F3F1EC] sm:text-4xl lg:text-[2.85rem] lg:leading-[1.1]">
        {renderTitle()}
      </h2>

      {description && (
        <p className="mt-4 text-base leading-relaxed text-[#A8B0BE] sm:text-[1.05rem]">
          {description}
        </p>
      )}
    </motion.div>
  )
}
