# Nexora — Modern Business Website

A premium, fully responsive business website built with **HTML5**, **CSS3**, and **Vanilla JavaScript** only. No frameworks, no libraries.

Inspired by the polish of Apple, Framer, and Awwwards — with a unique Nexora brand identity.

---

## Features

- Sticky navbar with active section highlighting
- Mobile hamburger menu with overlay
- Full-viewport hero with typing text animation
- Animated scroll reveal & floating elements
- Counter animations on scroll
- Auto-sliding testimonials carousel
- FAQ accordion (one open at a time)
- Solution category filters
- Contact & newsletter form validation (frontend)
- Scroll progress indicator
- Back-to-top button
- Loading screen
- Google Maps embed
- SEO meta tags & Open Graph
- ARIA labels & keyboard accessibility
- Fully responsive (1400 / 1200 / 992 / 768 / 576px)

---

## Project Structure

```
Business-Website/
├── index.html
├── css/
│   ├── style.css
│   ├── responsive.css
│   └── animations.css
├── js/
│   ├── script.js
│   ├── slider.js
│   ├── counter.js
│   └── faq.js
├── assets/
│   ├── images/
│   ├── icons/
│   ├── logo/
│   └── videos/
└── README.md
```

---

## Getting Started

1. Open `index.html` in a modern browser, **or**
2. Serve locally for best results:

```bash
# Python
python3 -m http.server 8000

# Node (npx)
npx serve .
```

Then visit `http://localhost:8000`.

---

## Design System

| Token | Value |
|-------|-------|
| Primary | `#0F172A` |
| Secondary | `#1E3A8A` |
| Accent | `#3B82F6` |
| Light BG | `#F8FAFC` |
| Text | `#1F2937` |
| Font | Poppins |
| Buttons | Gradient Blue |

---

## Browser Support

Chrome, Firefox, Safari, Edge (latest two versions).

---

## Notes

- Forms are frontend-only (validation + success messages). Connect to a backend or service (Formspree, Netlify Forms, etc.) for production submissions.
- Team / about / solution images load from Unsplash CDN. Replace with your own assets in `assets/images/` for offline or branded use.
- Update contact details, map embed, and meta URLs before deploying.

---

## License

© 2026 Nexora. Built for demonstration / portfolio use.
