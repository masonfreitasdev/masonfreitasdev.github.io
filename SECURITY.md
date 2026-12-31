# ShoreHost Security Policy

## Current security status

ShoreHost is currently a development project. The GitHub Pages dashboard is a static preview, and the backend/PM2 code is a starter. Do not treat the project as a production hosting service yet.

The current backend does not provide customer authentication, tenant isolation, encrypted secret storage, or a safe public interface for launching untrusted customer code. Do not expose process-manager functions to the public internet until those controls exist.

## Reporting a vulnerability

Do not publish passwords, Discord bot tokens, API keys, session cookies, or exploit details in a public issue.

For a suspected vulnerability, contact the repository owner privately through GitHub's private vulnerability reporting feature if it is enabled. If it is not enabled, contact the owner through a private channel and share only the minimum information needed to investigate.

## Secret handling

- Never commit `.env` files, bot tokens, API keys, private keys, OAuth secrets, or database credentials.
- Store production secrets only in the backend host's secret manager or an encrypted server-side store.
- Never put secrets in browser JavaScript, localStorage, URLs, frontend build output, GitHub Pages, or logs.
- If a secret is exposed, revoke/rotate it immediately. Removing it from the latest commit does not remove it from Git history.
- Do not paste secrets into ChatGPT, issues, pull requests, or support messages.

## Required controls before public bot execution

Before accepting user code, ShoreHost must have:

1. Authentication and server-side authorization on every project and deployment action.
2. Per-customer isolation (separate containers or equivalent), with CPU, memory, disk, process, and execution-time limits.
3. Restricted filesystem and network access for customer workloads.
4. Server-side secret storage, redaction in logs, and no secret values returned to browsers.
5. Rate limits, quotas, audit logs, backups, and a process for responding to abuse.
6. A deployment pipeline that separates build failures from runtime crashes.
7. A security review of the runner before it is exposed publicly.

PM2 is a process supervisor, not a sandbox or tenant-isolation boundary.

## Supported versions

Security fixes are applied to the current default branch. This project does not currently publish production releases.
