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

Full write-ups, concept tags and source links live on the [Lab Documentation](https://hasan2733.github.io/computer_graphics_and_animation/lab-work-index.html) page (also searchable).

| # | Lab | Concepts | Live |
| --- | --- | --- | --- |
| 01 | Lab 01 · Static Triangle | Vertex/fragment shaders, buffers, primitives | [Open](https://hasan2733.github.io/computer_graphics_and_animation/Lab_work/lab_01.html) |
| 02 | Assignment 01 · Fish Shape | Composing geometry from triangles | [Open](https://hasan2733.github.io/computer_graphics_and_animation/Lab_work/assignment_01.html) |
| 03 | Lab Test 01 · House | `TRIANGLES` + `LINE_LOOP` primitives | [Open](https://hasan2733.github.io/computer_graphics_and_animation/Lab_work/Lab_test_01.html) |
| 04 | Lab 02 · Moving Triangle | `u_shift` uniform, keyboard/click controls, wrapping | [Open](https://hasan2733.github.io/computer_graphics_and_animation/Lab_work/lab_02.html) |
| 05 | Assignment 02 · Running Car | Attribute animation, per-vertex colors, arrow keys | [Open](https://hasan2733.github.io/computer_graphics_and_animation/Lab_work/assignment_02.html) |
| 06 | Lab 02 Practice 01 · Triangle Color | `u_FragColor` fragment uniform on click | [Open](https://hasan2733.github.io/computer_graphics_and_animation/Lab_work/lab_02_practice_problem_01.html) |
| 07 | Lab 02 Practice 02 · Canvas Color | Full-screen background quad + triangle | [Open](https://hasan2733.github.io/computer_graphics_and_animation/Lab_work/lab_02_practice_problem_02.html) |
| 08 | Lab 02 Practice 03 · Forward & Backward | Boundary detection and direction reversal | [Open](https://hasan2733.github.io/computer_graphics_and_animation/Lab_work/lab_02_practice_problem_03.html) |

## ✨ Highlights

- **12 standalone interactive pages** — every scene is a single self-contained HTML file.
- **Search + filters** on the landing page and lab documentation (multi-word concept search, e.g. “fragment uniform”).
- **Accessible shell** — skip links, visible focus, `aria-expanded` mobile nav with Escape-to-close, `prefers-reduced-motion` support, `rel="noopener noreferrer"` on external links.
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
├── Lab_work/                   # 8 coursework WebGL labs
├── my_world/                   # 4 space experiences
├── assets/                     # Author image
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

Issues and pull requests are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md). Please keep each scene self-contained and dependency-free.

## 📄 License

Released under the [MIT License](LICENSE).
