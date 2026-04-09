import { useState, useEffect, useCallback } from 'react'
import { Terminal } from './components/Terminal'
import { CommandPalette } from './components/CommandPalette'
import { About } from './components/About'
import { Skills } from './components/Skills'
import { Projects } from './components/Projects'
import { Contact } from './components/Contact'
import './App.css'

type Section = 'home' | 'about' | 'skills' | 'projects' | 'contact'

const SECTIONS: Record<Section, string> = {
  home: 'home',
  about: 'about',
  skills: 'skills',
  projects: 'projects',
  contact: 'contact',
}

function App() {
  const [activeSection, setActiveSection] = useState<Section>('home')
  const [commandOpen, setCommandOpen] = useState(false)
  const [commandInput, setCommandInput] = useState('')

  const navigateTo = useCallback((section: Section) => {
    setActiveSection(section)
    setCommandOpen(false)
    setCommandInput('')
    const el = document.getElementById(section)
    el?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '/' && !commandOpen) {
        e.preventDefault()
        setCommandOpen(true)
      }
      if (e.key === 'Escape' && commandOpen) {
        setCommandOpen(false)
        setCommandInput('')
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [commandOpen])

  const handleCommand = (cmd: string) => {
    const section = cmd.toLowerCase().trim() as Section
    if (SECTIONS[section]) {
      navigateTo(section)
    }
  }

  return (
    <div className="app">
      <Terminal
        activeSection={activeSection}
        onNavigate={navigateTo}
        onOpenCommand={() => setCommandOpen(true)}
      />
      
      <main className="main-content">
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>

      <CommandPalette
        isOpen={commandOpen}
        input={commandInput}
        onInput={setCommandInput}
        onSelect={handleCommand}
        onClose={() => { setCommandOpen(false); setCommandInput('') }}
        onNavigate={navigateTo}
      />
    </div>
  )
}

export default App
