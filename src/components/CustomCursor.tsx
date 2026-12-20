import React, { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export const CustomCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [pressing, setPressing] = useState(false)

  const rawX = useMotionValue(-100)
  const rawY = useMotionValue(-100)

  const dotX = useSpring(rawX, { stiffness: 750, damping: 42, mass: 0.25 })
  const dotY = useSpring(rawY, { stiffness: 750, damping: 42, mass: 0.25 })
  const ringX = useSpring(rawX, { stiffness: 260, damping: 28, mass: 0.55 })
  const ringY = useSpring(rawY, { stiffness: 260, damping: 28, mass: 0.55 })

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!finePointer || reducedMotion) return

    setEnabled(true)
    document.documentElement.classList.add('custom-cursor-active')

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX)
      rawY.set(e.clientY)
      if (!visible) setVisible(true)
    }

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      const interactive = target?.closest('a, button, input, textarea, select, [role="button"]')
      setHovering(Boolean(interactive))
    }

    const onDown = () => setPressing(true)
    const onUp = () => setPressing(false)
    const onLeave = () => setVisible(false)
    const onEnter = () => setVisible(true)

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseover', onOver, { passive: true })
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)

    return () => {
      document.documentElement.classList.remove('custom-cursor-active')
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
    }
  }, [rawX, rawY, visible])

  if (!enabled) return null

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[120]">
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: pressing ? 0.8 : hovering ? 1.55 : 1,
          borderColor: hovering ? 'rgba(224,177,90,0.8)' : 'rgba(243,241,236,0.34)',
          backgroundColor: hovering ? 'rgba(224,177,90,0.08)' : 'rgba(224,177,90,0)',
        }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="fixed -left-4 -top-4 h-8 w-8 rounded-full border"
      />
      <motion.div
        style={{ x: dotX, y: dotY }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: pressing ? 0.7 : hovering ? 0.5 : 1,
        }}
        transition={{ duration: 0.14 }}
        className="fixed -left-[3px] -top-[3px] h-1.5 w-1.5 rounded-full"
      >
        <div
          className="h-full w-full rounded-full"
          style={{ backgroundColor: hovering ? 'var(--accent-primary)' : 'var(--text-primary)' }}
        />
      </motion.div>
    </div>
  )
}
