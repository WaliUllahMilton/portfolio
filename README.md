# QWEN Portfolio

A sleek, CLI-themed portfolio website inspired by the Qwen Code terminal aesthetic.

![License](https://img.shields.io/badge/license-MIT-green)
![React](https://img.shields.io/badge/React-19-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Vite](https://img.shields.io/badge/Vite-6-purple)

## ✨ Features

- **Terminal UI** — Dark theme with monospace fonts, window chrome, and live clock
- **Slash Commands** — Press `/` to open a command palette for quick navigation
- **Typewriter Effect** — Animated text reveal on the hero section
- **Fully Responsive** — Works on desktop, tablet, and mobile
- **Type-Safe** — Built with TypeScript + Vite

## 🚀 Quick Start

```bash
# Clone the repo
git clone https://github.com/WaliUllahMilton/open-source-portfolio.git
cd open-source-portfolio

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open `http://localhost:5173` in your browser.

## 🛠 Build for Production

```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Terminal.tsx        # Sticky header with logo & nav
│   ├── CommandPalette.tsx  # Slash-command modal (/ to open)
│   ├── About.tsx           # Hero section with typewriter
│   ├── Skills.tsx          # Skill categories & progress bars
│   ├── Projects.tsx        # Project showcase cards
│   └── Contact.tsx         # Contact links & terminal form
├── App.tsx                 # Main layout & state
├── index.css               # Global styles & CSS variables
└── main.tsx                # Entry point
```

## ⌨️ Keyboard Shortcuts

| Key     | Action                     |
| ------- | -------------------------- |
| `/`     | Open command palette       |
| `↑ / ↓` | Navigate command list      |
| `Enter` | Select command             |
| `Esc`   | Close command palette      |

## 📄 License

MIT — see [LICENSE](LICENSE) for details.
