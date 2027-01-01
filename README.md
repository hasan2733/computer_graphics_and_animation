<p align="center">
  <img src="docs/banner.svg" alt="Computer Graphics and Animation" width="100%" />
</p>

<p align="center">
  <a href="https://hasan2733.github.io/computer_graphics_and_animation/"><img alt="Live demo" src="https://img.shields.io/badge/Live%20demo-GitHub%20Pages-7bdcff?style=for-the-badge&logo=github" /></a>
  <img alt="WebGL" src="https://img.shields.io/badge/WebGL-990000?style=for-the-badge&logo=webgl&logoColor=white" />
  <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" />
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" />
  <img alt="No build step" src="https://img.shields.io/badge/Build-none%20needed-7ff0c4?style=for-the-badge" />
</p>

# Computer Graphics & Animation

An interactive **WebGL graphics lab** by [Abid Hasan](https://abidhasan27.me): cinematic space simulations built for fun, sitting beside the coursework labs that taught the fundamentals — shaders, buffers, uniforms, primitives and motion. Everything runs live in the browser; there is no build step and nothing to install.

## ▶ Live demo

**[hasan2733.github.io/computer_graphics_and_animation](https://hasan2733.github.io/computer_graphics_and_animation/)**

The landing page has live search and All / Experiences / Lab-work filters across all 12 interactive pages.

<p align="center">
  <img src="images/ai-generated-computer-graphics-illustration.svg" alt="AI-generated illustration of the graphics lab" width="88%" />
  <br />
  <em>AI-generated illustration — not a real screenshot. Open the live demo to see the actual scenes.</em>
</p>

## 🌌 Featured experiences (`my_world/`)

| Experience | What it is | Live |
| --- | --- | --- |
| **Black Hole Simulation** | Gravitational-lensing scene with orbit controls, motion tuning and a glowing accretion disk | [Open](https://hasan2733.github.io/computer_graphics_and_animation/my_world/blackhole.html) |
| **Solar System Explorer** | Navigable solar system with orbit paths and labels | [Open](https://hasan2733.github.io/computer_graphics_and_animation/my_world/solar_system.html) |
| **Milky Way View** | Galaxy-scale view of the Sun, planets and Milky Way structure | [Open](https://hasan2733.github.io/computer_graphics_and_animation/my_world/Milkyway_and_we.html) |
| **Planetary Lab** | Interactive 3D lab with all 8 planets and moons — tune axial tilt, spin, atmosphere, sunlight and custom moon orbits | [Open](https://hasan2733.github.io/computer_graphics_and_animation/my_world/planet_lab.html) |

## 🧪 Lab work (`Lab_work/`)

Full write-ups and concept tags live on the [Lab Documentation](https://hasan2733.github.io/computer_graphics_and_animation/lab-work-index.html) page (also searchable). Every lab page shows its **complete code in lab format** — see [Lab code format](#-lab-code-format) below — and the **Code** links jump straight to it (`#code`).

| # | Lab | Concepts | Live | Code |
| --- | --- | --- | --- | --- |
| 01 | Lab 01 · Static Triangle | Vertex/fragment shaders, buffers, primitives | [Open](https://hasan2733.github.io/computer_graphics_and_animation/Lab_work/lab_01.html) | [Code](https://hasan2733.github.io/computer_graphics_and_animation/Lab_work/lab_01.html#code) |
| 02 | Assignment 01 · Fish Shape | Composing geometry from triangles | [Open](https://hasan2733.github.io/computer_graphics_and_animation/Lab_work/assignment_01.html) | [Code](https://hasan2733.github.io/computer_graphics_and_animation/Lab_work/assignment_01.html#code) |
| 03 | Lab Test 01 · House | `TRIANGLES` + `LINE_LOOP` primitives | [Open](https://hasan2733.github.io/computer_graphics_and_animation/Lab_work/Lab_test_01.html) | [Code](https://hasan2733.github.io/computer_graphics_and_animation/Lab_work/Lab_test_01.html#code) |
| 04 | Lab 02 · Moving Triangle | `u_shift` uniform, keyboard/click controls, wrapping | [Open](https://hasan2733.github.io/computer_graphics_and_animation/Lab_work/lab_02.html) | [Code](https://hasan2733.github.io/computer_graphics_and_animation/Lab_work/lab_02.html#code) |
| 05 | Assignment 02 · Running Car | Attribute animation, per-vertex colors, arrow keys | [Open](https://hasan2733.github.io/computer_graphics_and_animation/Lab_work/assignment_02.html) | [Code](https://hasan2733.github.io/computer_graphics_and_animation/Lab_work/assignment_02.html#code) |
| 06 | Lab 02 Practice 01 · Triangle Color | `u_FragColor` fragment uniform on click | [Open](https://hasan2733.github.io/computer_graphics_and_animation/Lab_work/lab_02_practice_problem_01.html) | [Code](https://hasan2733.github.io/computer_graphics_and_animation/Lab_work/lab_02_practice_problem_01.html#code) |
| 07 | Lab 02 Practice 02 · Canvas Color | Full-screen background quad + triangle | [Open](https://hasan2733.github.io/computer_graphics_and_animation/Lab_work/lab_02_practice_problem_02.html) | [Code](https://hasan2733.github.io/computer_graphics_and_animation/Lab_work/lab_02_practice_problem_02.html#code) |
| 08 | Lab 02 Practice 03 · Forward & Backward | Boundary detection and direction reversal | [Open](https://hasan2733.github.io/computer_graphics_and_animation/Lab_work/lab_02_practice_problem_03.html) | [Code](https://hasan2733.github.io/computer_graphics_and_animation/Lab_work/lab_02_practice_problem_03.html#code) |

## 🧾 Lab code format

Each lab page carries a **View lab code** card with the complete, runnable code written the way it was done in class — not a compressed summary:

- the vertex shader in its own `<script id="vertex-shader" type="x-shader/x-vertex">` block,
- the fragment shader in its own `<script id="fragment-shader" type="x-shader/x-fragment">` block,
- an `init()` function that gets the canvas and WebGL context, compiles and links the shaders, and sets up the buffers and uniforms,
- a `draw()` function that clears the canvas and issues the draw calls (plus the event handlers, where the lab is interactive).

Copy the whole block into a single `.html` file and open it in a browser — it runs as-is, with no other files needed. Link directly to a lab's code with the `#code` anchor, e.g. [`Lab_work/lab_01.html#code`](https://hasan2733.github.io/computer_graphics_and_animation/Lab_work/lab_01.html#code); the card opens automatically. The same links are collected on the [Lab Documentation](https://hasan2733.github.io/computer_graphics_and_animation/lab-work-index.html) page.

## 🧭 Navigation

Every page — landing, documentation, about, all 8 labs, all 4 experiences and the 404 page — shares one shell from `assets/site.css` + `assets/site.js`:

- a sticky **header** with the site brand and main navigation (Home, Experiences, Lab Work, Documentation, About, GitHub), collapsing to a menu button on small screens,
- a **footer** with Explore and Documentation links on every page,
- **breadcrumbs** on the documentation, about, lab and experience pages, and **previous/next** links between labs (and between experiences) so the collection can be read in order,
- a skip-to-content link, visible keyboard focus, Escape-to-close mobile menu, and `prefers-reduced-motion` support.

## ✨ Highlights

- **12 interactive pages** — 4 space experiences and 8 coursework labs. Pages share one header/navigation/footer shell (`assets/site.css` + `assets/site.js`); the scene code itself stays in each page.
- **Lab-format code on every lab page** — complete shader blocks + `init()`/`draw()`, copy-paste runnable, deep-linkable with `#code`.
- **Search + filters** on the landing page and lab documentation (multi-word concept search, e.g. “fragment uniform”).
- **One accessible shell everywhere** — same header, navigation and footer on all 16 pages, with breadcrumbs, previous/next links, skip links, visible focus, `aria-expanded` mobile nav with Escape-to-close, `prefers-reduced-motion` support, and `rel="noopener noreferrer"` on external links.
- **SEO-ready** — meta/Open Graph tags, `sitemap.xml`, `robots.txt`, and a themed `404.html`.
- **Zero dependencies** — no frameworks, no bundler, no package install.

## 🚀 Run locally

```bash
git clone https://github.com/hasan2733/computer_graphics_and_animation.git
cd computer_graphics_and_animation
# then either open index.html directly, or serve it:
python3 -m http.server 8000
# → http://localhost:8000
```

A WebGL-capable browser is all you need.

## 🗂 Repository structure

```text
.
├── index.html                  # Landing page (search + filters)
├── lab-work-index.html         # Searchable lab documentation
├── about-the-author.html       # About the author
├── 404.html                    # Themed not-found page
├── Lab_work/                   # 8 coursework WebGL labs (each shows its lab-format code)
├── my_world/                   # 4 space experiences
├── assets/
│   ├── site.css                # Shared header/navigation/footer shell (every page)
│   ├── site.js                 # Shell behaviour: mobile menu, #code, copy buttons
│   └── author.jpg              # Author image
├── docs/banner.svg             # README banner
├── images/                     # AI-generated showcase illustration
├── sitemap.xml · robots.txt
└── README.md
```

## 👤 Author

**Abid Hasan** — CSE undergraduate, Southeast University

- Portfolio: [abidhasan27.me](https://abidhasan27.me)
- GitHub: [@hasan2733](https://github.com/hasan2733)
- Blog: [learnwithabid.tech](https://learnwithabid.tech)

## 🤝 Contributing

Issues and pull requests are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md). New pages use the shared shell in `assets/site.css`/`assets/site.js`, and lab pages show their complete code in lab format.

## 📄 License

Released under the [MIT License](LICENSE).
