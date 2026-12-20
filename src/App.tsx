import React, { useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import { About } from './components/About'
import { Activities } from './components/Activities'
import { AmbientBackground } from './components/AmbientBackground'
import { Certifications } from './components/Certifications'
import { CodingProfiles } from './components/CodingProfiles'
import { Contact } from './components/Contact'
import { CurrentlyExploring } from './components/CurrentlyExploring'
import { CustomCursor } from './components/CustomCursor'
import { Education } from './components/Education'
import { Footer } from './components/Footer'
import { Hackathons } from './components/Hackathons'
import { Hero } from './components/Hero'
import { Loader } from './components/Loader'
import { Navbar } from './components/Navbar'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'

export const App: React.FC = () => {
  const [loading, setLoading] = useState(true)

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#06070A] text-[#F3F1EC]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-[#E0B15A] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#06070A]"
        >
          Skip to main content
        </a>

        <AnimatePresence>
          {loading && <Loader onComplete={() => setLoading(false)} />}
        </AnimatePresence>

        <AmbientBackground />
        <CustomCursor />
        <Navbar />

        <main id="main-content" className="relative z-10">
          <Hero />
          <About />
          <Education />
          <Skills />
          <Projects />
          <Hackathons />
          <CodingProfiles />
          <Certifications />
          <Activities />
          <CurrentlyExploring />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  )
}

export default App
