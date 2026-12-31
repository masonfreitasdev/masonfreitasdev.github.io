# ShoreHost

ShoreHost is a bot-hosting project with a static web control panel and a separate Node.js API. The isolated runner is under development; public bot execution is not available.

## Repository layout

```text
shorehost/
├── index.html
├── panel/index.html
├── .github/workflows/
├── .github/dependabot.yml
├── SECURITY.md
├── backend/
│   ├── package.json
│   ├── ecosystem.config.cjs
│   ├── src/server.js
│   ├── src/process-manager.js
│   └── README.md
└── runner/
    ├── README.md
    ├── policy.json
    ├── validate-policy.js
    └── images/node22/Dockerfile
```

## Dashboard

https://masonfreitasdev.github.io/shorehost/panel/

GitHub Pages serves only the dashboard. It cannot execute Node.js bots, keep a process alive, or securely store bot tokens.

## Runner security foundation

The runner foundation defines a fail-closed container policy: non-root workloads, read-only root filesystem, dropped Linux capabilities, no privileged mode, resource limits, and networking disabled by default. CI validates the core policy so unsafe settings cannot be changed accidentally.

Direct PM2 execution of customer bots has been disabled. PM2 is retained only to supervise the ShoreHost API. See [runner/README.md](runner/README.md) and [backend/README.md](backend/README.md).

**This is not yet a live or production-ready runner.** A dedicated rootless container host, isolated build pipeline, private controller, controlled outbound egress, authentication, authorization, secret management, quotas, cleanup, and security review are still required. Do not accept public customer workloads yet.

## Security protections

- `.gitignore` excludes environment files, private keys, runtime data, and customer bot folders.
- `SECURITY.md` documents vulnerability reporting, secret handling, and launch requirements.
- GitHub Actions checks backend syntax, runner policy, and production dependencies.
- Dependabot proposes dependency and GitHub Actions updates.

Never commit Discord bot tokens, OAuth secrets, API keys, or `.env` files.
