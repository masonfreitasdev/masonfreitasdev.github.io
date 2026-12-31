/**
 * ShoreHost Cloudflare Worker — control-plane scaffold.
 *
 * This Worker is not a bot runner. Persistent customer bot processes must run
 * in an isolated container/VM environment, not inside a request-limited Worker.
 */

const JSON_HEADERS = {
  "content-type": "application/json; charset=utf-8",
  "cache-control": "no-store",
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: JSON_HEADERS,
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "GET" && (url.pathname === "/health" || url.pathname === "/api/health")) {
      return json({
        service: "shorehost-control-plane",
        status: "ok",
        botRuntime: "not-configured",
      });
    }

    if (url.pathname.startsWith("/api/")) {
      return json({
        error: "not_implemented",
        message: "This ShoreHost API route has not been implemented yet.",
      }, 501);
    }

    return json({ error: "not_found" }, 404);
  },
};
