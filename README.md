# Keep Focus — Web Music Player

A responsive, accessible web-based music player built with semantic HTML5, CSS3, and vanilla JavaScript (ES6+) by **Soham Dhake**.

## Features

- **Data-driven tracklist**: Dynamically rendered track table using `DocumentFragment` and event delegation.
- **Full playback controls**: Play/Pause, Previous/Next track, interactive seek bar, live elapsed/total duration, and volume/mute controls.
- **Auto-advance & graceful error handling**: Automatically advances to the next track on completion and displays a clear status banner if local audio files are missing.
- **Keyboard & screen-reader accessible**: Semantic `<button>` controls, `aria-label` attributes, focus-visible indicators, `Enter`/`Space` row activation, and `Space` play/pause shortcut.
- **Responsive layout**: Adapts cleanly from desktop to mobile viewports.

## Tech Stack

- HTML5 (`<header>`, `<main>`, `<footer>`, `<audio>`)
- CSS3 (Custom Properties, Flexbox, Grid, responsive media queries)
- Vanilla JavaScript (ES6+, `async/await` playback handling, DOM APIs)

## Project Structure

```text
spotify-updated/
├── index.html       # Semantic page structure and player bar
├── style.css        # Theme variables, responsive layout, and player bar styles
├── script.js        # Track data, audio state management, and event handlers
├── music/           # Local MP3 directory (audio files excluded via .gitignore)
│   └── .gitkeep
├── .gitignore
├── .gitattributes
├── LICENSE
└── README.md
```

## Getting Started

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd spotify-updated
   ```
2. Add your own MP3 files named `1.mp3` through `6.mp3` inside the `music/` folder.
3. Open `index.html` in any modern browser (or run with VS Code Live Server).

> **Note**: If `music/` does not contain MP3 files, the UI loads normally and displays a helpful message when playback is triggered.

## Copyright & License

- Copyright © 2026 **Soham Dhake**. Licensed under the [MIT License](LICENSE).
- Audio files (`music/*.mp3`) are excluded via `.gitignore` for copyright compliance.
- Built as an independent educational/portfolio project with original CSS/SVG artwork.
