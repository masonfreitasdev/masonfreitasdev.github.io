# ShoreHost backend (PM2 starter)

This folder is the first backend component for ShoreHost. GitHub Pages remains the static dashboard; it cannot run bots or PM2.

## What is included

- PM2 supervises the ShoreHost API process using `ecosystem.config.cjs`.
- `src/process-manager.js` provides programmatic start, restart, stop, and status methods for bot processes.
- Each managed bot is configured for automatic restart after an unexpected exit, with a 3-second delay, exponential backoff, a five-restart stability limit, and a 256 MB memory restart threshold.
- The API exposes a basic `/health` endpoint.

## Run on a persistent Node.js host

Use Node.js 20 or newer. From this directory:

```bash
npm install
npx pm2-runtime ecosystem.config.cjs
```

For local PM2 daemon management instead:

```bash
npx pm2 start ecosystem.config.cjs
npx pm2 status
npx pm2 logs shorehost-api
```

The bot process manager expects checked-out project folders under `backend/apps/<project-id>/` by default. Set `BOT_APPS_ROOT` to a different absolute directory on the runner host if needed. Call `startBot({ id, entryFile, env })` only from authenticated backend code.

## Important security boundary

This is an integration starter, not a public multi-tenant execution service. PM2 restarts processes; it does not sandbox customer code. Before accepting public user repositories, run each customer's code in a separate container or similarly isolated runtime with CPU, memory, filesystem, network, and time limits. Do not run untrusted bot code under the ShoreHost API account. Add authentication, authorization, per-user quotas, secret encryption/host-managed secrets, and log redaction before exposing process controls. Never store bot tokens in Git or return secret values to the browser.

A failed build or invalid configuration should be marked as a deployment failure rather than restarted repeatedly. PM2 auto-restart is for a process that exits unexpectedly after a successful start.
