# ShoreHost backend

The backend is the ShoreHost API starter. PM2 supervises the API process only; it is not a security boundary for customer workloads.

## Current status

- The API exposes a basic `/health` endpoint.
- The PM2 customer-process adapter is deliberately disabled. Do not re-enable direct PM2 execution of customer code.
- The isolated runner directory contains the initial container policy, a non-root Node.js workload image, and CI checks. It is a foundation, not a running container orchestrator.
- GitHub Pages remains a static dashboard and cannot run bots or store secrets securely.

## Run the API on a persistent Node.js host

Use Node.js 20 or newer. From this directory:

```bash
npm install
npm start
```

For PM2 supervision of the API:

```bash
npx pm2-runtime ecosystem.config.cjs
```

## Customer workload security

Customer code must not run inside the API process or as an ordinary PM2 child process. The intended design is a separate, private runner controller that creates one restricted container per project. Review [runner/README.md](../runner/README.md) and [runner/policy.json](../runner/policy.json).

The initial policy disables networking. This is intentional: Discord bots need outbound connectivity, but unrestricted egress would expose the host and internal services to abuse and SSRF. Controlled outbound egress must be implemented and tested before bot networking is enabled.

Do not expose the container runtime socket, runner controller, or process-management interface to the public internet. Do not mount the host's runtime socket into customer containers. Never place tokens in image layers, source archives, logs, or browser responses.

The backend is not production-ready for public bot hosting. A dedicated runner host, authenticated job flow, isolated build pipeline, secrets manager, quotas, egress controls, cleanup, and security review are still required.
