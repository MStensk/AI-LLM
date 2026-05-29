import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { assessWithLlm } from "./llmClient.js";
import { rubric } from "./rubric.js";
import { loadSourceMaterials } from "./sourceMaterials.js";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const publicDir = join(__dirname, "..", "public");
const port = Number(process.env.PORT ?? 3000);
const host = process.env.HOST ?? "127.0.0.1";

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8"
};

const server = createServer(async (req, res) => {
  try {
    if (req.method === "GET" && req.url === "/health") {
      return sendJson(res, 200, { ok: true });
    }

    if (req.method === "GET" && req.url === "/rubric") {
      return sendJson(res, 200, rubric);
    }

    if (req.method === "GET" && req.url === "/source-materials") {
      return sendJson(res, 200, await loadSourceMaterials());
    }

    if (req.method === "GET" && req.url === "/favicon.ico") {
      res.writeHead(204);
      res.end();
      return;
    }

    if (req.method === "POST" && req.url === "/assess") {
      const body = await readJson(req);
      const assignmentText = String(body.assignmentText ?? "").trim();

      if (assignmentText.length < 50) {
        return sendJson(res, 400, {
          error: "assignmentText skal indeholde mindst 50 tegn."
        });
      }

      const assessment = await assessWithLlm(assignmentText);
      return sendJson(res, 200, assessment);
    }

    if (req.method === "GET") {
      return serveStatic(req, res);
    }

    sendJson(res, 404, { error: "Endpoint findes ikke." });
  } catch (error) {
    sendJson(res, 500, {
      error: "Serverfejl",
      message: error instanceof Error ? error.message : String(error)
    });
  }
});

server.listen(port, host, () => {
  console.log(`AI rubric assessor kører på http://${host}:${port}`);
});

async function readJson(req) {
  let raw = "";
  for await (const chunk of req) {
    raw += chunk;
  }
  return raw ? JSON.parse(raw) : {};
}

function sendJson(res, status, payload) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload, null, 2));
}

async function serveStatic(req, res) {
  const path = req.url === "/" ? "/index.html" : req.url;
  const safePath = path.replaceAll("..", "");
  const filePath = join(publicDir, safePath);
  try {
    const content = await readFile(filePath);
    res.writeHead(200, {
      "Content-Type": mimeTypes[extname(filePath)] ?? "text/plain; charset=utf-8"
    });
    res.end(content);
  } catch (error) {
    if (error?.code === "ENOENT") {
      sendJson(res, 404, { error: "Filen findes ikke." });
      return;
    }

    throw error;
  }
}
