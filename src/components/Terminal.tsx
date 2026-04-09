import { useEffect, useState } from "react";
import "./Terminal.css";

interface TerminalProps {
  activeSection: Section;
  onNavigate: (section: Section) => void;
  onOpenCommand: () => void;
}

type Section = "home" | "about" | "skills" | "projects" | "contact";

const NAV_ITEMS = [
  { key: "home", label: "home", icon: "⌂" },
  { key: "about", label: "about", icon: "◉" },
  { key: "skills", label: "skills", icon: "◆" },
  { key: "projects", label: "projects", icon: "▤" },
  { key: "contact", label: "contact", icon: "✉" },
];

export function Terminal({
  activeSection,
  onNavigate,
  onOpenCommand,
}: TerminalProps) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="terminal-header">
      <div className="terminal-bar">
        <div className="terminal-dots">
          <span className="dot dot-red" />
          <span className="dot dot-yellow" />
          <span className="dot dot-green" />
        </div>
        <div className="terminal-title">Wali Ullah Milton — portfolio</div>
        <div className="terminal-time">{time.toLocaleTimeString()}</div>
      </div>

      <div className="terminal-nav">
        <div className="terminal-logo">
          <span className="logo-bracket">{"{"}</span>
          <span className="logo-text">Wali Ullah Milton</span>
          <span className="logo-bracket">{"}"}</span>
        </div>

        <nav className="terminal-menu">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.key}
              className={`menu-item ${activeSection === item.key ? "active" : ""}`}
              onClick={() => onNavigate(item.key as Section)}
            >
              <span className="menu-icon">{item.icon}</span>
              <span className="menu-label">{item.label}</span>
            </button>
          ))}
        </nav>

        <button className="command-hint" onClick={onOpenCommand}>
          <kbd>/</kbd>
          <span className="hint-text">command</span>
        </button>
      </div>
    </header>
  );
}
