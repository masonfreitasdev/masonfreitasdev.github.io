# ShoreHost

ShoreHost is a bot-hosting project with a static web control panel and a separate Node.js backend/runner.

## Repository layout

```text
shorehost/
├── index.html
├── panel/index.html           # GitHub Pages dashboard preview
├── .github/workflows/         # Automated security and syntax checks
├── .github/dependabot.yml     # Weekly dependency update proposals
├── SECURITY.md                # Security policy and launch requirements
└── backend/
    ├── package.json
    ├── ecosystem.config.cjs   # PM2 configuration for the API
    ├── src/server.js           # Backend health endpoint
    ├── src/process-manager.js  # PM2 bot process controls
    └── README.md               # Backend setup and security notes
```

## Dashboard

https://masonfreitasdev.github.io/shorehost/panel/

GitHub Pages serves only the dashboard. It cannot execute Node.js bots, keep a process alive, or securely store bot tokens.

## Automatic restarts with PM2

The backend includes PM2 integration. Bot processes started through `backend/src/process-manager.js` are configured to restart after unexpected exits, with a 3-second delay, exponential backoff, a five-restart limit, and a memory restart threshold. The ShoreHost API itself is also configured to be supervised by PM2.

See [backend/README.md](backend/README.md) for installation and run commands. The backend must be deployed to a persistent Node.js host; adding PM2 to this GitHub repository does not start it automatically.

## Security protections added

- `.gitignore` excludes environment files, private keys, runtime data, and deployed customer bot folders.
- `SECURITY.md` documents safe vulnerability reporting, secret handling, and the controls required before public bot execution.
- GitHub Actions checks backend JavaScript syntax and audits production dependencies on pushes, pull requests, and a weekly schedule.
- Dependabot proposes weekly updates for npm dependencies and GitHub Actions.

See [SECURITY.md](SECURITY.md) before deploying the backend.

## Important launch limitation

The PM2 integration is a starter, not a secure public multi-tenant runner. PM2 is not a sandbox. Before running code from public users, isolate each project in its own container/runtime with resource limits, and add authentication, authorization, encrypted or host-managed secrets, and log redaction. Never commit Discord bot tokens, OAuth secrets, or `.env` files. The dashboard is not a live hosting service until a secure backend and runner are deployed.
