import "./Section.css";

const CONTACT_LINKS = [
  {
    label: "Email",
    value: "waliullahmiltoncse@gmail.com",
    icon: "✉",
    href: "waliullahmiltoncse@gmail.com",
  },
  {
    label: "GitHub",
    value: "WaliUllahMilton",
    icon: "⌘",
    href: "https://github.com/WaliUllahMilton",
  },
  {
    label: "LinkedIn",
    value: "md-wali-ullah-milton-abb431228",
    icon: "◉",
    href: "https://www.linkedin.com/in/md-wali-ullah-milton-abb431228",
  },
  // {
  //   label: "Twitter",
  //   value: "@qwen_dev",
  //   icon: "◈",
  //   href: "https://twitter.com",
  // },
];

export function Contact() {
  return (
    <section id="contact" className="section">
      <div className="section-header">
        <span className="section-prompt">$</span>
        <span className="section-cmd">echo $CONTACT_INFO</span>
      </div>

      <div className="section-content">
        <p className="contact-intro">
          <span className="highlight-green">{">"}</span> Interested in working
          together? Let's connect!
        </p>

        <div className="contact-grid">
          {CONTACT_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="contact-card"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-icon">{link.icon}</span>
              <div className="contact-info">
                <span className="contact-label">{link.label}</span>
                <span className="contact-value">{link.value}</span>
              </div>
              <span className="contact-arrow">→</span>
            </a>
          ))}
        </div>

        <div className="contact-form-wrapper">
          <div className="form-terminal-bar">
            <span className="mini-dot" />
            <span className="mini-dot" />
            <span className="mini-dot" />
            <span className="mini-title">send_message.sh</span>
          </div>
          <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            <div className="form-group">
              <label className="form-label">
                <span className="label-prompt">$</span> NAME
              </label>
              <input
                type="text"
                className="form-input"
                placeholder="Your name"
              />
            </div>
            <div className="form-group">
              <label className="form-label">
                <span className="label-prompt">$</span> EMAIL
              </label>
              <input
                type="email"
                className="form-input"
                placeholder="your@email.com"
              />
            </div>
            <div className="form-group">
              <label className="form-label">
                <span className="label-prompt">$</span> MESSAGE
              </label>
              <textarea
                className="form-input form-textarea"
                placeholder="Your message..."
                rows={4}
              />
            </div>
            <button type="submit" className="submit-btn">
              <span className="btn-prompt">{">"}</span>
              Send Message
            </button>
          </form>
        </div>

        <footer className="site-footer">
          <div className="footer-line">
            <span className="footer-bracket">{"{"}</span>
            <span className="footer-text">Built with passion & clean code</span>
            <span className="footer-bracket">{"}"}</span>
          </div>
          <p className="footer-copy">
            © 2026 Wali Ullah Milton. All rights reserved.
          </p>
        </footer>
      </div>
    </section>
  );
}
