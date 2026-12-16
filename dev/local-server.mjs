/* Local test server: serves the site and the group-session API on
   http://localhost:8888, using a local copy of Netlify Blobs saved in
   dev/.blobs. For testing only; the live site runs on Netlify.
   Run from this folder:  npm install  then  npm run local            */
import http from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { getStore } from "@netlify/blobs";
import { BlobsServer } from "@netlify/blobs/server";
import { handleRoomRequest } from "../netlify/lib/room-core.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const PORT = Number(process.env.PORT || 8888);
const BLOBS_PORT = Number(process.env.BLOBS_PORT || 8899);
const token = "local-only";

const blobs = new BlobsServer({ directory: join(root, "dev", ".blobs"), port: BLOBS_PORT, token });
await blobs.start();
const store = getStore({
  name: "leadership-lab-rooms", siteID: "local", token,
  edgeURL: `http://localhost:${BLOBS_PORT}`, uncachedEdgeURL: `http://localhost:${BLOBS_PORT}`,
  consistency: "strong"
});

const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2", ".txt": "text/plain; charset=utf-8" };

http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  if (url.pathname === "/api/room") {
    const chunks = [];
    for await (const c of req) chunks.push(c);
    const request = new Request(url, { method: req.method, headers: req.headers, body: req.method === "POST" ? Buffer.concat(chunks) : undefined });
    const response = await handleRoomRequest(request, store);
    res.writeHead(response.status, Object.fromEntries(response.headers));
    res.end(await response.text());
    return;
  }
  let path = normalize(decodeURIComponent(url.pathname)).replace(/^(\.\.[/\\])+/, "");
  if (path.endsWith("/")) path += "index.html";
  if (path.startsWith("/dev") || path.startsWith("/netlify")) { res.writeHead(404); res.end("Not found"); return; }
  try {
    const data = await readFile(join(root, path));
    res.writeHead(200, { "content-type": types[extname(path)] || "application/octet-stream" });
    res.end(data);
  } catch (e) { res.writeHead(404); res.end("Not found"); }
}).listen(PORT, () => console.log(`Leadership Decision Lab: http://localhost:${PORT}  (group sessions: /group.html)`));
