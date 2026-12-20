import { useEffect, useState } from 'react'

export function useActiveSection(sectionIds: readonly string[], offset = 160): string {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? 'home')

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + offset

      let current = sectionIds[0] ?? 'home'
      for (const id of sectionIds) {
        const element = document.getElementById(id)
        if (!element) continue
        if (element.offsetTop <= scrollPosition) {
          current = id
        }
      }

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 48
      if (nearBottom && sectionIds.length > 0) {
        current = sectionIds[sectionIds.length - 1]
      }

      setActiveId(current)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [sectionIds, offset])

  return activeId
}
