/**
 * ShoreHost Cloudflare control-plane API.
 * This API reports control-plane health only. It does not run customer bots.
 * Persistent customer workloads require an isolated container/VM runtime.
 */

const CORS_HEADERS = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET, OPTIONS",
  "access-control-allow-headers": "content-type",
  "access-control-max-age": "86400",
};

const JSON_HEADERS = {
  ...CORS_HEADERS,
  "content-type": "application/json; charset=utf-8",
  "cache-control": "no-store",
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: JSON_HEADERS });
}

export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (request.method === "OPTIONS" && url.pathname.startsWith("/api/")) {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    if (request.method === "GET" && (url.pathname === "/health" || url.pathname === "/api/health")) {
      return json({
        service: "shorehost-control-plane",
        status: "ok",
        botRuntime: "not-configured",
      });
    }

    if (request.method === "GET" && url.pathname === "/api/status") {
      return json({
        service: "shorehost-control-plane",
        controlPlane: "online",
        botRuntime: "not-configured",
        capabilities: {
          projectManagement: false,
          deployments: false,
          processControls: false,
          logs: false,
        },
        message: "The control plane is online. Bot hosting is not configured yet.",
      });
    }

    if (url.pathname.startsWith("/api/")) {
      return json({ error: "not_found", message: "This API route does not exist." }, 404);
    }

    return json({ error: "not_found" }, 404);
  },
};
