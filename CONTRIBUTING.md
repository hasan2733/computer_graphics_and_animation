# Contributing

Thanks for stopping by the graphics lab! Contributions are welcome.

## Ground rules

- **Use the shared shell.** Every page loads `assets/site.css` (after its own `<style>`) and `assets/site.js` (`defer`, before `</body>`) and uses the same header/navigation/footer markup (`site-header`, `site-nav`, `site-footer`), with `aria-current="page"` on the current section. Do not add a page-local topbar, menu toggle or footer. Scene CSS/JS stays inline in the page — no build step, no frameworks, no new dependencies.
- **Lab code in lab format.** A lab page's code card (`<details class="code-card" id="code">`) shows the complete code as done in class: vertex/fragment shaders in their own `<script type="x-shader/...">` blocks, then `init()` and `draw()`. It must be copy-paste runnable as one `.html` file — no compressed one-liners, no shortened "short code" version. Keep the displayed code and the running code in sync.
- **Wayfinding on new pages.** Add a breadcrumb (`site-breadcrumb`) and, for labs/experiences, previous/next links (`site-pager`) in collection order.
- **Claim before you build.** Comment on an issue (or open one) before starting a larger change, so work is not duplicated.
- **Preserve coursework intent.** Lab pages document specific exercises; fix bugs and polish presentation, but do not change what a lab demonstrates without discussing it first.
- **Accessibility counts.** Keyboard-operable controls, visible focus, `prefers-reduced-motion` respect, and `rel="noopener noreferrer"` on `target="_blank"` links.
- **Label generated art.** AI-generated illustrations must say so; never present them as screenshots.

## Workflow

1. Fork the repository and create a branch.
2. Make your change and open the page locally (`python3 -m http.server 8000`) to verify it in a WebGL-capable browser.
3. If you add a page, give it the shared shell + breadcrumb, link it from `index.html` (and `lab-work-index.html` for labs, with both the live link and a `Lab_work/<page>.html#code` code link), update the previous/next chain, and add it to `sitemap.xml` (the 404 page stays out).
4. Open a pull request describing what changed and how you verified it.

## Reporting bugs

Open an issue with the page URL, your browser/GPU, what you expected, and what happened instead. Screenshots or short clips help a lot for visual bugs.
