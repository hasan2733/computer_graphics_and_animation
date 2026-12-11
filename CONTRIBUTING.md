# Contributing

Thanks for stopping by the graphics lab! Contributions are welcome.

## Ground rules

- **Keep scenes self-contained.** Each experience/lab is a single HTML file with inline CSS/JS — no build step, no frameworks, no new dependencies.
- **Claim before you build.** Comment on an issue (or open one) before starting a larger change, so work is not duplicated.
- **Preserve coursework intent.** Lab pages document specific exercises; fix bugs and polish presentation, but do not change what a lab demonstrates without discussing it first.
- **Accessibility counts.** Keyboard-operable controls, visible focus, `prefers-reduced-motion` respect, and `rel="noopener noreferrer"` on `target="_blank"` links.
- **Label generated art.** AI-generated illustrations must say so; never present them as screenshots.

## Workflow

1. Fork the repository and create a branch.
2. Make your change and open the page locally (`python3 -m http.server 8000`) to verify it in a WebGL-capable browser.
3. If you add a page, link it from `index.html` (and `lab-work-index.html` for labs) and add it to `sitemap.xml`.
4. Open a pull request describing what changed and how you verified it.

## Reporting bugs

Open an issue with the page URL, your browser/GPU, what you expected, and what happened instead. Screenshots or short clips help a lot for visual bugs.
