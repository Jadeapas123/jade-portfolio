# Jade Apas — Portfolio

A premium, futuristic creative-developer portfolio built with vanilla **HTML5 + CSS3 + JavaScript (ES6+)**, **Three.js** (3D) and **GSAP + ScrollTrigger** (animation). No build step required.

## Run it

Because the browser loads modules and the portrait image over `fetch`/`<img>`, open it through a local server (not `file://`):

```bash
# from this folder — any one of these works
npx serve .
# or
python3 -m http.server 8080
```

Then visit the printed address (e.g. http://localhost:8080). Deploy by uploading the whole folder to any static host (Netlify, Vercel, GitHub Pages, etc.).

## Folder structure

```
jade-portfolio/
├── index.html            # Markup for every section
├── css/
│   └── style.css         # All styling, theming (blue palette) & responsive rules
├── js/
│   ├── data.js           # ← EDIT THIS: your content (skills, projects, timeline, links, email)
│   ├── main.js           # Rendering, loader, nav, GSAP scroll animations, form
│   └── scenes/
│       ├── hero.js       # Three.js hero background (floating geometry + particles)
│       ├── lab.js        # Three.js 3D showcase (3 switchable scenes, soft shadows)
│       └── contact.js    # Canvas constellation background
└── assets/
    └── img/
        ├── jade-portrait.webp   # Optimized portrait (modern browsers)
        └── jade-portrait.jpg    # Fallback portrait
```

## Customizing

Almost everything you'll want to change lives in **`js/data.js`**:

- **`config.email`** — your real email address (used by the contact card and the form).
- **`config.formEndpoint`** — leave empty and the form opens the visitor's email app. Or paste a [Formspree](https://formspree.io)/[Getform](https://getform.io) URL to receive messages directly, no backend needed.
- **`config.socials`** — add your LinkedIn / Facebook / Instagram URLs. Links with an empty `url` are hidden automatically, so there are never any broken links.
- **`skills`, `projects`, `timeline`** — plain arrays; edit the text, tags and project links.

To swap the portrait, replace both files in `assets/img/` (keep the names, or update the `<picture>` paths in `index.html` and the two `.about__frame` / `.portrait` references).

Project thumbnails are drawn as inline SVG in `js/data.js` (`PROJECT_ART`) — no image downloads, so they stay crisp at any size.

## Notes

- Fully responsive (mobile, tablet, desktop) with a working mobile menu.
- Respects `prefers-reduced-motion` — animations tone down for users who ask for less motion.
- Gracefully degrades: if a browser has WebGL disabled, the 3D sections stay readable instead of breaking.
- No skill percentages were invented, per your brief — skills show real tools instead.
- Built around the deep-navy → electric-blue palette from your reference.

Replace the sample email (`hello@jadeapas.dev`) and add your social links before publishing.
