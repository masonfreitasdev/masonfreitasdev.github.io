# ShoreHost isolated runner foundation

**Status: design and image foundation only. No customer code is launched by this directory yet.**

The runner is a separate trust boundary from the ShoreHost API. The API must never execute uploaded code, call PM2 for customer workloads, or mount the host's container-runtime socket into a customer container.

## Required deployment architecture

1. The public API authenticates the user and authorizes access to a project.
2. The API writes a deployment job to a private queue. The job contains an internal project ID and immutable source revision, not plaintext secrets.
3. A private runner controller claims the job and creates a one-job build environment. Builds are untrusted too and must be isolated.
4. The controller creates a separate runtime container for each bot from an approved, patched runtime image.
5. The controller injects that project's secrets at runtime from a server-side secret store. Secret values must never be placed in image layers, source archives, job logs, or browser responses.
6. The controller reports state and redacted logs to the API over an authenticated private channel.

The runner controller must not have a public listener. The container runtime API must not be exposed to the internet. Prefer rootless Docker or an equivalent rootless OCI runtime on a dedicated host. The controller is trusted infrastructure and must be kept separate from customer workloads.

## Initial workload policy

The machine-readable starting policy is in `policy.json`. It is deliberately fail-closed:

- One container per project runtime.
- Non-root UID/GID.
- Read-only container root filesystem.
- All Linux capabilities dropped.
- `no-new-privileges` enabled.
- CPU, memory, PID count, and temporary storage constrained.
- No host PID or IPC namespace, privileged mode, host devices, or host filesystem mounts.
- No Docker/Podman socket or runner credentials inside customer containers.
- Network disabled by default (`none`).

**Network limitation:** with network disabled, Discord bots cannot connect to Discord. Do not switch to unrestricted networking as a workaround. Before enabling bot networking, implement and test controlled outbound egress (for example, an authenticated egress proxy with destination and abuse controls) that blocks private, loopback, link-local, metadata-service, and internal control-plane addresses. Re-check destinations after DNS resolution to reduce DNS-rebinding and SSRF risks.

## Deployment requirements before public launch

- Dedicated runner host using a supported rootless OCI runtime.
- Runtime image pinned by immutable digest and regularly rebuilt for security updates.
- Isolated build jobs; never execute a customer's Dockerfile on the runner host.
- Per-user/project authorization, quotas, rate limits, and audit events.
- Encrypted server-side secrets with strict per-project access and log redaction.
- Restricted outbound network policy and abuse response process.
- Persistent storage quotas and safe cleanup of containers, volumes, images, and temporary build data.
- Health checks, bounded restart policy, deployment timeouts, and crash-loop backoff.
- Security testing of container escape boundaries and host configuration.

This foundation does not provide a production sandbox by itself. Container isolation depends on the host kernel, runtime configuration, and operational controls. Do not accept public customer workloads until those controls have been implemented and reviewed.
