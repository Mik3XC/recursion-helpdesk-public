import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const clientRoot = resolve(fileURLToPath(new URL("../dist/client/", import.meta.url)));

const contentTypes = new Map([
  [".css", "text/css; charset=utf-8"],
  [".html", "text/html; charset=utf-8"],
  [".ico", "image/x-icon"],
  [".js", "text/javascript; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".map", "application/json; charset=utf-8"],
  [".png", "image/png"],
  [".svg", "image/svg+xml"],
  [".woff", "font/woff"],
  [".woff2", "font/woff2"],
]);

const securityHeaders = {
  "Content-Security-Policy": "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'none'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'",
  "Cross-Origin-Opener-Policy": "same-origin",
  "Referrer-Policy": "no-referrer",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
};

function sendJson(response, statusCode, body) {
  response.writeHead(statusCode, {
    ...securityHeaders,
    "Cache-Control": "no-store",
    "Content-Type": "application/json; charset=utf-8",
  });
  response.end(JSON.stringify(body));
}

function safeAssetPath(pathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return null;
  }

  const candidate = resolve(clientRoot, `.${decoded}`);
  if (candidate !== clientRoot && !candidate.startsWith(`${clientRoot}${sep}`)) {
    return null;
  }
  return candidate;
}

function serveFile(request, response, filePath) {
  const extension = extname(filePath).toLowerCase();
  const cacheControl = filePath.endsWith("index.html")
    ? "no-cache"
    : "public, max-age=31536000, immutable";

  response.writeHead(200, {
    ...securityHeaders,
    "Cache-Control": cacheControl,
    "Content-Length": statSync(filePath).size,
    "Content-Type": contentTypes.get(extension) ?? "application/octet-stream",
  });

  if (request.method === "HEAD") {
    response.end();
    return;
  }
  createReadStream(filePath).pipe(response);
}

export function createAppServer() {
  return createServer((request, response) => {
    if (request.method !== "GET" && request.method !== "HEAD") {
      sendJson(response, 405, { error: "method_not_allowed" });
      return;
    }

    const requestUrl = new URL(request.url ?? "/", "http://localhost");
    if (requestUrl.pathname === "/healthz") {
      sendJson(response, 200, { status: "ok", service: "recursion-helpdesk" });
      return;
    }

    const assetPath = safeAssetPath(requestUrl.pathname);
    if (assetPath && existsSync(assetPath) && statSync(assetPath).isFile()) {
      serveFile(request, response, assetPath);
      return;
    }

    const acceptsHtml = request.headers.accept?.includes("text/html") ?? false;
    const isPageRoute = acceptsHtml || extname(requestUrl.pathname) === "";
    const indexPath = resolve(clientRoot, "index.html");
    if (isPageRoute && existsSync(indexPath)) {
      serveFile(request, response, indexPath);
      return;
    }

    sendJson(response, 404, { error: "not_found" });
  });
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const port = Number.parseInt(process.env.PORT ?? "3000", 10);
  const server = createAppServer();
  server.listen(port, "0.0.0.0", () => {
    console.log(`Recursion frontend listening on ${port}`);
  });
}
