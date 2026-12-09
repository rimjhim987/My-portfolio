import { useState } from 'react'
import { AboutSection } from './components/AboutSection'
import { ContactFooter } from './components/ContactFooter'
import { HeroSection } from './components/HeroSection'
import { MobileMenu } from './components/MobileMenu'
import { Navbar } from './components/Navbar'
import { ProjectModal } from './components/ProjectModal'
import { ProjectsSection } from './components/ProjectsSection'
import { SkillsSection } from './components/SkillsSection'
import type { ProjectItem } from './data/portfolio'

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="relative min-h-screen bg-cream text-charcoal">
      {/* Subtle paper-grain overlay */}
      <div aria-hidden="true" className="paper-grain" />

      {/* Keyboard skip link */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar
        mobileMenuOpen={mobileMenuOpen}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
      />

      <main id="main-content" tabIndex={-1} className="outline-none">
        <HeroSection />
        <AboutSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <SkillsSection />
      </main>

      <ContactFooter />

      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  )
}

export default App
