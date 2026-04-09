import { useEffect, useState } from "react";
import "./Section.css";

interface TypewriterProps {
  text: string;
  speed?: number;
  delay?: number;
}

function Typewriter({ text, speed = 50, delay = 500 }: TypewriterProps) {
  const [displayed, setDisplayed] = useState("");
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const delayTimer = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(delayTimer);
  }, [delay]);

  useEffect(() => {
    if (!started) return;
    let i = 0;
    const timer = setInterval(() => {
      if (i < text.length) {
        setDisplayed(text.slice(0, i + 1));
        i++;
      } else {
        clearInterval(timer);
      }
    }, speed);
    return () => clearInterval(timer);
  }, [text, speed, started]);

  return (
    <span>
      {displayed}
      <span className="cursor">▊</span>
    </span>
  );
}

interface AboutProps {
  id?: string;
}

export function About({ id = "about" }: AboutProps) {
  return (
    <section id={id} className="section">
      <div className="section-header">
        <span className="section-prompt">$</span>
        <span className="section-cmd">cat about.md</span>
      </div>

      <div className="section-content">
        <div className="about-grid">
          <div className="about-intro">
            <h2 className="about-greeting">
              <Typewriter text="Hello, I'm Wali Ullah Milton" speed={80} />
            </h2>
            <p className="about-role">
              <span className="highlight-green">{">"}</span> Full-Stack
              Developer &amp; Creative Technologist
            </p>
            <p className="about-desc">
              I build elegant, high-performance applications with modern
              technologies. Passionate about clean code, intuitive UX, and
              pushing the boundaries of what's possible on the web.
            </p>
          </div>

          <div className="about-stats">
            <div className="stat-card">
              <span className="stat-number">5+</span>
              <span className="stat-label">Years Experience</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">50+</span>
              <span className="stat-label">Projects Completed</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">30+</span>
              <span className="stat-label">Happy Clients</span>
            </div>
          </div>
        </div>

        <div className="about-terminal">
          <div className="mini-terminal-bar">
            <span className="mini-dot" />
            <span className="mini-dot" />
            <span className="mini-dot" />
            <span className="mini-title">~/profile.json</span>
          </div>
          <pre className="profile-code">
            {`{
  "name": "Wali Ullah Milton",
  "title": "Full-Stack Developer",
  "location": "Global 🌍",
  "languages": ["TypeScript", "Python", "Rust", "Go"],
  "interests": ["Web3", "AI/ML", "DevTools", "Design Systems"]
}`}
          </pre>
        </div>
      </div>
    </section>
  );
}
