# scroll-progress-navbar

A lightweight, accessible React navbar component with a built-in scroll progress indicator. Shows a circular SVG ring + percentage on the right side and an optional thin progress bar along the bottom edge — no external dependencies required.

## Live Demo

🔗 [scroll-progress-navbar.netlify.app](https://scroll-progress-navbar.netlify.app) <!-- replace with your actual URL -->

---

## Features

- Circular SVG ring with scroll percentage
- Thin progress bar along the navbar bottom edge
- Fully customizable via props (`accentColor`, `logo`, `links`, `ctaLabel`)
- Dark mode support via `prefers-color-scheme`
- **Mobile drawer** — on `≤ 600px` the CTA is replaced by a burger button that opens a slide-in drawer with all nav links + CTA inside; closes on overlay click, link click, or `Escape`
- Accessible: `role="progressbar"` + `aria-valuenow` on the badge; `aria-expanded` on burger button
- Zero dependencies — plain React + CSS Modules

---

## Installation

```bash
# Clone the repo
git clone https://github.com/NikolaPopovic71/scroll-progress-navbar.git
cd scroll-progress-navbar

# Install dependencies
npm install

# Start dev server
npm run dev
```

---

## Usage

Copy `src/components/ScrollNavbar/` into your project, then:

```jsx
import ScrollNavbar from './components/ScrollNavbar'

const NAV_LINKS = [
  { label: 'Home',     href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Work',     href: '#work' },
  { label: 'Blog',     href: '#blog' },
  { label: 'Contact',  href: '#contact' },
]

export default function App() {
  return (
    <>
      <ScrollNavbar
        logo="ponITech"
        links={NAV_LINKS}
        ctaLabel="Get in touch"
        ctaHref="#contact"
        accentColor="#1D9E75"
        showProgressBar={true}
      />

      {/* your page content */}
    </>
  )
}
```

---

## Props

| Prop              | Type        | Default         | Description                                               |
|-------------------|-------------|-----------------|-----------------------------------------------------------|
| `logo`            | `string`    | `'MyApp'`       | Brand name displayed next to the logo mark                |
| `logoMark`        | `ReactNode` | `null`          | Custom logo element; falls back to a generic SVG icon     |
| `links`           | `array`     | `[]`            | Nav links — each item: `{ label: string, href: string }`  |
| `ctaLabel`        | `string`    | `'Get in touch'`| CTA button text; pass `null` to hide the button           |
| `ctaHref`         | `string`    | `'#contact'`    | CTA button href                                           |
| `accentColor`     | `string`    | `'#1D9E75'`     | Color used for the ring, progress bar, logo mark, and CTA |
| `showProgressBar` | `boolean`   | `true`          | Show / hide the thin progress bar at the navbar bottom    |

---

## Project Structure

```bash
scroll-progress-navbar/
├── src/
│   ├── components/
│   │   └── ScrollNavbar/
│   │       ├── ScrollNavbar.jsx        # Component logic
│   │       ├── ScrollNavbar.module.css # Scoped styles
│   │       └── index.js                # Barrel export
│   ├── App.jsx                         # Demo page
│   ├── main.jsx                        # Entry point
│   └── index.css                       # Global reset
├── index.html
├── vite.config.js
├── package.json
├── .gitignore
└── README.md
```

---

## Build

```bash
npm run build    # outputs to dist/
npm run preview  # preview the production build locally
```

---

## License

MIT © [ponITech](https://ponitech.pro)
