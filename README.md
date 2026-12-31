# ShoreHost

ShoreHost is a bot-hosting project with a web control panel and a planned server-side runner. The repository is organized so the public dashboard stays separate from the private bot-running backend.

## Repository layout

```text
shorehost/
├── index.html          # GitHub Pages entry point; forwards to the dashboard
├── robots.txt          # Search crawler rules for ShoreHost
├── README.md           # Project overview and setup notes
├── .gitignore          # Excludes local dependencies and secret files
└── panel/
    └── index.html     # ShoreHost responsive dashboard preview
```

## Dashboard

Open `panel/index.html` locally or use GitHub Pages:

https://masonfreitasdev.github.io/shorehost/panel/

Current UI includes project cards, an add-project modal, Node.js runtime display, demo activity/logs, and deployment buttons. These are frontend preview interactions only; no bot process is launched yet.

## Backend still required

GitHub Pages is static hosting and cannot run Node.js Discord bots. A separate backend/worker will be needed to:
- Pull a selected Git repository and branch
- Install dependencies and start the configured app
- Start, stop, restart, and monitor processes
- Return live status and logs
- Store bot tokens and other environment secrets securely on the server

**Never commit Discord bot tokens, OAuth secrets, or `.env` files.** Normal bot hosting does not require an AI API key. Free backend providers may have sleep, usage, or uptime restrictions.

## Development

- Dashboard runtime display: Node.js 22 / npm
- Frontend: HTML, CSS, and browser JavaScript
- Backend: not connected yet
