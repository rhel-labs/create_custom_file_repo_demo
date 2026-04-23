# Custom File Repositories — Red Hat Satellite Demo

Interactive web presentation about Custom File Repositories in Red Hat Satellite 6.19. Demonstrates how to manage, version, and distribute arbitrary files (scripts, certificates, kickstart configs) through Satellite's content lifecycle.

## What's Included

- **index.html** — Self-contained 12-slide presentation with dark mode, SVG diagrams, and real Satellite screenshots
- **screenshots/** — Playwright-captured screenshots from a live Satellite 6.19 instance

## Running

Open `index.html` in any modern browser. No build tools or server required.

```bash
open index.html
# or
python3 -m http.server 8000
```

## Navigation

| Key | Action |
|---|---|
| Right Arrow / Space | Next slide |
| Left Arrow | Previous slide |
| Up Arrow | First slide |
| Down Arrow | Last slide |
| 1-9, 0 | Jump to slide 1-9, 10 |
| Bottom nav dots | Click to jump to any slide |

## Slides

1. Title
2. The Problem — scattered files, no governance
3. The Solution — custom file repositories
4. Architecture — products, repos, content views, lifecycle environments
5. Live Demo — product and repositories created on Satellite
6. Repository Details — uploaded files breakdown
7. Lifecycle Governance — publish and promote workflow
8. Host Access — predictable HTTPS URLs
9. Automation — Hammer CLI and REST API
10. Best Practices — organizing repos, CI/CD integration
11. Business Value — why it matters
12. Summary

## Satellite Setup

The demo was built against a live Satellite 6.19 instance with:

- **Product:** Custom Files (3 file-type repositories)
- **Repositories:** Automation Scripts (3 files), TLS Certificates (2 files), Kickstart Configs (2 files)
- **Content View:** Custom-Files-CV (Version 1.0, promoted to all environments)
- **Lifecycle Path:** Library → Development → Testing → Production
