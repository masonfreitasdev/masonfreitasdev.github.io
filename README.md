# ShoreHost

A lightweight bot-hosting dashboard project.

## Dashboard

The first frontend is in `panel/index.html`. It is a static HTML/CSS/JS dashboard preview with:
- Project cards and an add-project dialog
- Node.js 22 runtime display
- Deployment activity and demo console logs
- Responsive dark UI

## Preview with GitHub Pages

If GitHub Pages is enabled for this repository and serves the `main` branch from the root, open:

`https://masonfreitasdev.github.io/shorehost/panel/`

If Pages is not enabled, go to **Settings → Pages** and configure the deployment source. Keep the root `index.html` intact; it currently redirects to Freitas Racing.

## Important: frontend vs. hosting engine

GitHub Pages only serves static files. It cannot run Discord bots or Node.js processes. The dashboard's deploy buttons are demo actions until a separate backend/worker is built and connected.

The planned backend needs to securely:
- Pull a selected GitHub repo/branch
- Install dependencies and run the configured startup file
- Start, stop, restart and monitor a process
- Stream logs and report status
- Store environment secrets server-side (never commit Discord bot tokens or OAuth secrets)

No AI API key is needed for normal bot hosting. A real backend host/VM is required for 24/7 execution; free-tier uptime and capacity depend on provider limits.
