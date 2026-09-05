# Rahaf — Game Designer Portfolio

A modern, responsive personal portfolio for **Rahaf**, a game designer and educational
game developer. It presents services, selected projects, skills, and contact details in a
single, fast static site — no build step, no framework, no dependencies to install.

🔗 **Live site:** enable GitHub Pages on this repository (Settings → Pages → deploy from
`main` / root) and it will be served at `https://rahafnk.github.io/portfolio1/`.

## Highlights

- **Refined dark/light theme** with a persistent toggle (remembers your choice and respects
  the system preference on first visit).
- **Animated hero** with a typing headline and a parallax cover image.
- **Scroll-aware UI** — sticky header, reading-progress bar, active-section highlighting, and
  a back-to-top button.
- **Reveal-on-scroll** animations, animated stat counters, and animated skill bars.
- **Filterable project gallery** (Strategy / Arcade / Action / Adventure).
- **Validated contact form** that composes a pre-filled email.
- **Accessible & responsive** — semantic HTML, keyboard focus states, a mobile menu, and full
  support for `prefers-reduced-motion`.

## Project Structure

```
portfolio1/
├── index.html        # Page markup and content
├── css/
│   └── style.css     # Design system, layout, and responsive styles
├── js/
│   └── main.js       # Theme, navigation, scroll effects, filtering, form validation
└── images/           # Cover image and project thumbnails
```

## Running Locally

No tooling is required. Either open `index.html` directly in a browser, or serve the folder
so relative paths and `fetch`-free features behave exactly like production:

```bash
# Python 3
python3 -m http.server 5173

# or Node
npx serve .
```

Then visit `http://localhost:5173`.

## Customizing

- **Content** — edit the sections in `index.html` (hero copy, services, projects, skills,
  contact links).
- **Projects** — duplicate a `.project-card` and set its `data-category` to one of
  `strategy`, `arcade`, `action`, or `adventure` so the filters pick it up.
- **Colors & type** — tweak the CSS custom properties in the `:root` (and `[data-theme="light"]`)
  blocks at the top of `css/style.css`.
- **Typing headline** — update the `roles` array in `js/main.js`.

## License

Personal project © Rahaf. Feel free to browse for inspiration.
