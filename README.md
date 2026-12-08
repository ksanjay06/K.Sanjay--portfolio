# Sanjay K — Personal Developer Portfolio

A custom single-page developer portfolio for **Sanjay K** (B.Tech Information Technology Student & Software Developer Aspirant), built with pure **HTML5**, **CSS3**, **vanilla JavaScript**, and **Three.js** (CDN).

## Features

- **3D Pop-Out Cutout Hero**: Multi-layer depth parallax (`sanjay_photo_cutout.png`) overlapping a glowing futuristic arch, rotating HUD rings, moving glare highlight, floating tech badges, and a Three.js interactive particle network with automatic pause & WebGL fallback.
- **Dark / Light Theme Toggle**: Driven by `:root` CSS custom properties for instant theme or accent color customization.
- **Interactive Mini-Terminal**: Supports `help`, `about`, `skills`, `projects`, `education`, `contact`, `resume`, and `clear`.
- **Command Palette (`Ctrl+K` / `Cmd+K`)**: Fuzzy search with keyboard navigation to jump to any section, switch themes, open links, or download resumes.
- **Switchable Skills Showcase**: Toggle between an interactive 3D-style tech orbit (`SK` core) and animated progress bars + circular progress rings.
- **Sticky Stacking Project Cards & Case Study Modals**: Detailed modals for *Real-Time Medicine Expiry Tracking and Alert System*, *Emergency Blood Request Board – LifeLine*, and *SkillSwap – Campus Peer Skill Exchange*.
- **Live IST Clock & GitHub Stats**: Real-time Tirunelveli local time (`Asia/Kolkata`) and live GitHub repository/follower counters for `ksanjay06` with fallback.
- **Resume Downloads**: Top-right navbar dropdown + fixed bottom-right floating resume widget with PDF (`assets/Sanjay_Resume.pdf`) and Word (`assets/Sanjay_Resume.docx`) downloads and confetti celebration.
- **Accessibility & Performance**: Semantic HTML, skip link, keyboard-trapped modals, `prefers-reduced-motion` support, touch-device optimization, and automatic `.lite-mode` performance safeguard.

## Project Structure

```text
portfolio/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── sanjay_photo_cutout.png
    ├── sanjay_photo.jpeg
    ├── Sanjay_Resume.pdf
    └── Sanjay_Resume.docx
```

## Run Locally

Because the site uses standard static files, serve the directory with any local HTTP server:

```bash
# Using Python 3
python -m http.server 5500

# OR using Node.js
npx serve .
```

Then open `http://localhost:5500` in your browser.

## Easy Customization

- **Change Theme / Accent Color**: Edit the CSS custom properties inside `:root` and `[data-theme="light"]` at the top of `style.css` (`--accent-primary`, `--accent-secondary`, `--accent-warm`).
- **Toggle Hero Effects**: Remove `fx-aurora`, `fx-particles`, `fx-tilt`, or `fx-cursor` classes from `<body>` in `index.html`.
- **Enable Formspree Contact Form**: Add your Formspree endpoint URL to `data-formspree-endpoint="..."` on `<form id="contactForm">` in `index.html`.

## Deploy for Free

### GitHub Pages
1. Push this repository to GitHub (e.g., `ksanjay06/portfolio`).
2. Go to **Settings -> Pages -> Deploy from a branch**, select `main` and `/ (root)`, then save.

### Netlify
1. Drag and drop the `portfolio` folder onto [app.netlify.com/drop](https://app.netlify.com/drop), or connect your GitHub repository with build command empty and publish directory `/`.

### Vercel
1. Run `npx vercel` inside the `portfolio` folder (or import the GitHub repo in Vercel with Framework Preset: **Other** and root output directory).
