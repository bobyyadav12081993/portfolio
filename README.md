# Developer Portfolio — Frontend-Heavy Full Stack

A zero-build, edge-ready portfolio designed to demonstrate frontend engineering craft and full-stack thinking right inside the page itself.

## Signature Features
- **X-Ray Architecture Mode**: Toggle `X-Ray` in the top bar (or type `xray` in the mini CLI) to reveal component boundaries, API/DB layers, and performance notes.
- **Auto-Calculated Experience**: Set `careerStart` and `end: "present"` in `data.js`; years and months update automatically to the current date.
- **Command Palette (`Ctrl+K` / `Cmd+K`) + Mini CLI**: Fast navigation and interactive commands (`whoami`, `stack`, `exp`, `projects`, `xray`, `theme`).
- **Bot-Safe Contact Flow**: No public phone number, no raw `mailto:` in HTML, split email copy button, invisible honeypot field, and optional [Web3Forms](https://web3forms.com) integration (250 free submissions/mo).
- **Repo-First Project Showcase**: Highlights architecture flow, code contracts, and `git clone` command even before a project has a live demo URL.

## Quick Customization
1. Drop your headshot into `./assets/profile.jpg` (and resume PDF into `./assets/resume.pdf` if desired).
2. Edit `./data.js` with your details, LinkedIn, GitHub, experience, and project info.
3. Optional: get a free Web3Forms access key and paste it into `contact.web3formsKey` in `data.js`.

## Hosting (Free & Fast)
1. **Cloudflare Pages (Best Overall Free Option)**:
   - Push this folder to a GitHub repo.
   - Connect the repo in Cloudflare Pages with **Build command**: *(leave blank)* and **Build output directory**: `/`.
   - Unlimited static bandwidth, free SSL, custom domain support, and allows freelance/commercial use.
2. **GitHub Pages (Simplest if Already on GitHub)**:
   - Push to a repo named `<username>.github.io` (or enable Pages in repo Settings → Pages → Deploy from `main`).
