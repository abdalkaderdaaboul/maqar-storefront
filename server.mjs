import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const PORT = Number(process.env.PORT || 8080);
const HOST = "0.0.0.0";
const OUT_DIR = path.resolve("out");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".riv": "application/octet-stream",
};

function sendFile(res, filePath, statusCode = 200) {
  const ext = path.extname(filePath).toLowerCase();
  const isAsset = filePath.includes(`${path.sep}_next${path.sep}static${path.sep}`);
  res.writeHead(statusCode, {
    "Content-Type": MIME[ext] || "application/octet-stream",
    "Cache-Control": isAsset
      ? "public, max-age=31536000, immutable"
      : "public, max-age=300",
  });
  fs.createReadStream(filePath).pipe(res);
}

const server = http.createServer((req, res) => {
  const rawUrl = (req.url || "/").split("?")[0];
  let safePath;
  try {
    safePath = path.normalize(decodeURIComponent(rawUrl)).replace(/^(\.\.[/\\])+/, "");
  } catch {
    res.writeHead(400);
    res.end("Bad Request");
    return;
  }

  let filePath = path.join(OUT_DIR, safePath);
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, "index.html");
  }

  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    sendFile(res, filePath, 200);
    return;
  }

  const htmlFallback = `${filePath}.html`;
  if (fs.existsSync(htmlFallback) && fs.statSync(htmlFallback).isFile()) {
    sendFile(res, htmlFallback, 200);
    return;
  }

  const notFound = path.join(OUT_DIR, "404.html");
  if (fs.existsSync(notFound)) {
    sendFile(res, notFound, 404);
    return;
  }

  const indexFallback = path.join(OUT_DIR, "index.html");
  if (fs.existsSync(indexFallback)) {
    sendFile(res, indexFallback, 200);
    return;
  }

  res.writeHead(404);
  res.end("Not Found");
});

server.listen(PORT, HOST, () => {
  console.log(`MAQAR storefront listening on http://${HOST}:${PORT}`);
});
