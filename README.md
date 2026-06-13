# Vairamuthu M — QA Automation Engineer Portfolio

A clean, responsive personal portfolio website built with vanilla HTML, CSS, and JavaScript — inspired by the bold creative-visual portfolio design style.

---

## 🖥️ Live Preview

> Open `index.html` directly in your browser, **or** host it on GitHub Pages (instructions below).

---

## 📁 Project Structure

```
portfolio/
├── index.html                  ← Main HTML (all sections)
├── assets/
│   ├── css/
│   │   └── style.css           ← All styles & responsive rules
│   ├── js/
│   │   └── main.js             ← Nav active state, scroll reveal, custom cursor
│   └── images/
│       ├── hero-photo.jpg      ← B&W hero photo (auto-blends with yellow bg)
│       └── about-photo.jpg     ← B&W about/project photo
└── README.md
```

---

## ✨ Features

- **Exact reference design** — light gray `#e1e1e1` background, bold yellow `#f2ab1f` accent
- **Dark navbar** with pill-shaped LinkedIn (blue) & GitHub (outline) buttons; active link highlights yellow on scroll
- **Custom yellow cursor** with smooth lagging ring that grows on hover
- **Hero section** — "QA AUTOMATION ENGINEER" big title, "Portfolio" badge, B&W photo on yellow rectangle
- **About section** — B&W photo with yellow lower-half bg, contact card, education, skills pills
- **Working Experience** — separate white-background section, full-width cards with yellow date badge (right-aligned)
- **QA Skills** — dark panel (`#1e1e2e`) with 2-column cards, yellow left-border accent, yellow titles
- **Projects** — yellow card-top with B&W photo bleeding out (no background, `mix-blend-mode: multiply`)
- **Table of Content** — ghost watermark title, 4 yellow rounded icon cards
- **Certifications** — 3-column white cards
- **Contact footer** — dark bg, "LET'S CONNECT." heading, GitHub (yellow) + LinkedIn (blue) big pill buttons
- **Scroll reveal** animations with stagger
- **Fully responsive** — collapses gracefully on mobile

---

## 🚀 Deploy to GitHub Pages

### Step 1 — Create a GitHub repository

1. Go to [github.com](https://github.com) and sign in
2. Click **New repository**
3. Name it: `portfolio` (or `vairamuthu21.github.io` for a root URL)
4. Set it to **Public**
5. Click **Create repository**

### Step 2 — Push the files

Open terminal / Git Bash in the `portfolio/` folder:

```bash
git init
git add .
git commit -m "Initial portfolio commit"
git branch -M main
git remote add origin https://github.com/vairamuthu21/portfolio.git
git push -u origin main
```

### Step 3 — Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** → **Pages**
3. Under **Source**, select branch: `main`, folder: `/ (root)`
4. Click **Save**

Your site will be live at:
```
https://vairamuthu21.github.io/portfolio/
```
(Takes ~1–2 minutes to go live after enabling)

---

## 🎨 Customisation

| What to change | Where |
|---|---|
| Your name, bio, email | `index.html` — About section |
| LinkedIn URL | `index.html` — nav + contact footer |
| GitHub URL | `index.html` — nav + contact footer (already set to `vairamuthu21`) |
| Colors | `assets/css/style.css` — `:root` variables |
| Add a project | `index.html` — duplicate a `.proj-card` block |
| Add a certification | `index.html` — duplicate a `.cert-card` block |
| Photos | Replace `assets/images/hero-photo.jpg` and `about-photo.jpg` |

---

## 🛠️ Tech Stack

- **HTML5** — semantic, single-page
- **CSS3** — custom properties, grid, flexbox, blend modes, animations
- **Vanilla JavaScript** — IntersectionObserver, custom cursor, smooth scroll
- **Google Fonts** — Nunito (body) + Space Mono (code/mono)

---

## 📄 License

MIT — free to use and adapt for personal portfolios.

---

*Built by Vairamuthu M — QA Automation Engineer, Chennai 2025*
