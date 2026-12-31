# ShoreHost

ShoreHost is a bot-hosting project with a static web control panel and a separate Node.js backend/runner.

## Repository layout

```text
shorehost/
├── index.html
├── panel/index.html          # GitHub Pages dashboard preview
└── backend/
    ├── package.json
    ├── ecosystem.config.cjs  # PM2 configuration for the API
    ├── src/server.js          # Backend health endpoint
    ├── src/process-manager.js # PM2 bot process controls
    └── README.md              # Backend setup and security notes
```

## Dashboard

https://masonfreitasdev.github.io/shorehost/panel/

GitHub Pages serves only the dashboard. It cannot execute Node.js bots, keep a process alive, or securely store bot tokens.

## Automatic restarts with PM2

The backend now includes PM2 integration. Bot processes started through `backend/src/process-manager.js` are configured to restart after unexpected exits, with a 3-second delay, exponential backoff, a five-restart limit, and a memory restart threshold. The ShoreHost API itself is also configured to be supervised by PM2.

See [backend/README.md](backend/README.md) for installation and run commands. The backend must be deployed to a persistent Node.js host; adding PM2 to this GitHub repository does not start it automatically.

## Security before public launch

The PM2 integration is a starter, not a secure public multi-tenant runner. PM2 is not a sandbox. Before running code from public users, isolate each project in its own container/runtime with resource limits, and add authentication, authorization, encrypted or host-managed secrets, and log redaction. Never commit Discord bot tokens, OAuth secrets, or `.env` files.
