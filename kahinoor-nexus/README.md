# KAHINOOR // NEXUS

A multi-page futuristic personal digital universe built with HTML, CSS, JavaScript, and Three.js.

## Run locally
1. Extract the ZIP.
2. Open the folder in VS Code.
3. Recommended: use the **Live Server** extension and open `index.html`.
4. You can also open `index.html` directly, but a local server gives the most consistent browser behavior.

## Pages
- `index.html` — cinematic home and interactive Three.js energy core
- `about.html` — creator profile and philosophy
- `projects.html` — searchable, filterable project archive
- `project.html?id=...` — individual project detail records
- `ai-lab.html` — local assistant demonstration and prompt explorer
- `automation-lab.html` — interactive workflow simulator and execution history
- `workspace.html` — task manager with LocalStorage persistence
- `technology.html` — interactive technology constellation
- `journey.html` — learning timeline
- `contact.html` — validated contact form that prepares an email draft

## Notes
- Three.js and Google Fonts are loaded from CDNs, so the 3D scene and remote fonts require an internet connection. If WebGL is unavailable, the homepage retains its CSS background and content.
- The AI assistant is a local scripted demo, not a connected AI model.
- The contact form validates in the browser and opens the visitor's email application. It does not send or store messages. Add your preferred recipient email in `assets/app.js` in the `mailto:` URL if you want the form to address you automatically.
- Learning progress and project entries are editable in `assets/app.js` and the relevant HTML files.
- Workspace tasks are saved in the current browser using LocalStorage.
- Replace placeholder project concepts with real project links, screenshots, and repository URLs as your work evolves.

## Customization
- Colors and layout tokens: `assets/style.css` (`:root`)
- Project data and interactions: `assets/app.js` (`projects` array)
- Page content: individual HTML files
