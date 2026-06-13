# Theorem at Dawn

An original, bilingual visual novel demo built with plain HTML, CSS, and JavaScript.

## Features

- Japanese and English language switching
- Branching short story with three endings
- Typewriter dialogue, auto mode, transcript, and choice rewind
- Local progress saving with `localStorage`
- Responsive desktop and mobile layout
- Original story, characters, interface, and image assets created for this demo
- No build step and no external runtime dependencies

## Run locally

Open `index.html` directly, or serve the directory:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Deploy

The project is ready for static hosting such as GitHub Pages. Publish the project
directory as the site root.

## Controls

- `Space` / `Enter`: finish or advance dialogue
- `A`: toggle auto mode
- `H`: open transcript
- `Escape`: return to the title screen

## Project structure

```text
.
├── index.html
├── styles.css
├── script.js
└── assets/
    └── images/
```

All names, organizations, events, and locations in the story are fictional.
