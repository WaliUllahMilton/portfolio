import { useEffect, useRef, useState } from 'react'
import './CommandPalette.css'

interface CommandPaletteProps {
  isOpen: boolean
  input: string
  onInput: (val: string) => void
  onSelect: (cmd: string) => void
  onClose: () => void
  onNavigate: (section: Section) => void
}

type Section = 'home' | 'about' | 'skills' | 'projects' | 'contact'

const COMMANDS = [
  { key: 'home', label: 'Navigate to Home', shortcut: '⌂', section: 'home' as const },
  { key: 'about', label: 'Navigate to About', shortcut: '◉', section: 'about' as const },
  { key: 'skills', label: 'Navigate to Skills', shortcut: '◆', section: 'skills' as const },
  { key: 'projects', label: 'Navigate to Projects', shortcut: '▤', section: 'projects' as const },
  { key: 'contact', label: 'Navigate to Contact', shortcut: '✉', section: 'contact' as const },
]

export function CommandPalette({ isOpen, input, onInput, onSelect, onClose, onNavigate }: CommandPaletteProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [selectedIndex, setSelectedIndex] = useState(0)

  const filtered = COMMANDS.filter(cmd =>
    cmd.key.toLowerCase().includes(input.toLowerCase()) ||
    cmd.label.toLowerCase().includes(input.toLowerCase())
  )

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus()
      setSelectedIndex(0)
    }
  }, [isOpen, input])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return

      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setSelectedIndex(prev => (prev + 1) % filtered.length)
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setSelectedIndex(prev => (prev - 1 + filtered.length) % filtered.length)
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault()
        handleSelect(filtered[selectedIndex].section)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, filtered, selectedIndex])

  const handleSelect = (section: Section) => {
    onSelect(section)
    onNavigate(section)
  }

  if (!isOpen) return null

  return (
    <div className="command-overlay" onClick={onClose}>
      <div className="command-palette" onClick={e => e.stopPropagation()}>
        <div className="command-input-wrapper">
          <span className="command-prompt">{'>'}</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={e => onInput(e.target.value)}
            placeholder="Type a command..."
            className="command-input"
          />
          <kbd className="command-esc">esc</kbd>
        </div>
        
        {filtered.length > 0 && (
          <ul className="command-list">
            {filtered.map((cmd, i) => (
              <li
                key={cmd.key}
                className={`command-item ${i === selectedIndex ? 'selected' : ''}`}
                onClick={() => handleSelect(cmd.section)}
                onMouseEnter={() => setSelectedIndex(i)}
              >
                <span className="command-shortcut">{cmd.shortcut}</span>
                <span className="command-key">{cmd.key}</span>
                <span className="command-label">{cmd.label}</span>
                <span className="command-arrow">→</span>
              </li>
            ))}
          </ul>
        )}

        <div className="command-footer">
          <span><kbd>↑↓</kbd> navigate</span>
          <span><kbd>↵</kbd> select</span>
          <span><kbd>esc</kbd> close</span>
        </div>
      </div>
    </div>
  )
}
