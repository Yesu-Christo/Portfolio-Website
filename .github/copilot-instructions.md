<!-- Auto-generated guidance for AI coding agents working on this workspace -->
# Copilot instructions for this repo

Purpose
- Help an AI coding agent be immediately productive on this small static portfolio website.

Big picture
- This repository is a minimal static site: the root contains the primary pages `index.html` and `about.html`.
- There is no build system, package manager, or server-side code; changes are content/markup focused.

Where to look (quick links)
- Primary pages: `index.html`, `about.html` — edit these to change content and layout.

Project patterns & conventions (discoverable)
- Single-page/static HTML files: keep markup simple and self-contained; styles often live inline or in local CSS files if present.
- No JS framework: avoid introducing a new build step. If adding scripts, prefer small standalone files and document them.

Developer workflows (what works here)
- Preview locally with a static server. Examples:
  - `python -m http.server 8000` (Python 3) — serves repo root at http://localhost:8000
  - `npx http-server -c-1 .` — if `node` is available
- Use a live-reload editor extension (e.g., VS Code Live Server) for faster HTML/CSS iteration.
- There are no tests or CI configured; changes can be validated in a browser.

Editing & debugging guidance
- Prefer incremental, small edits to `index.html` / `about.html` and test in browser devtools.
- Use browser devtools to inspect layout, network, and console issues; this is the primary debugging loop.

Committing & PR guidance for humans (what the agent should prepare)
- Create focused commits with descriptive messages (e.g., "Update hero text on index.html").
- When proposing a PR, include: description of change, before/after screenshots if UI changes, and how to preview locally.

Integration & deployment notes (discoverable/assumptions)
- No deployment pipeline in repo. Typical deployment targets: GitHub Pages, Netlify, or any static host. If adding a deployment config, document it in the README.

When to escalate to a human
- Adding a build system (Parcel/Vite/etc.), JS framework (React/Vue), or server components — these are large changes and need human review.
- Any change that introduces external dependencies (npm packages, CDN usage) — confirm licensing and purpose with the maintainer.

Examples from this repo
- To update the site title, edit the `<title>` tag in `index.html`.
- To change the "About" content, edit `about.html` and preview using the commands above.

Keep edits minimal and easy to review. Ask for clarification when a requested change impacts structure, tooling, or deployment.
