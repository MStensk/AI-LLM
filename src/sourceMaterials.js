import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const dataDir = join(__dirname, "..", "data");

const sourceFiles = [
  {
    id: "dare-share-care",
    title: "Dare-Share-Care metoden",
    path: "dare-share-care.md"
  },
  {
    id: "requirements-for-report",
    title: "Krav til praktikrapport",
    path: "requirements-for-report.md"
  },
  {
    id: "teaching-goals",
    title: "Laeringsmaal for praktik",
    path: "Teaching-goals.md"
  }
];

export async function loadSourceMaterials() {
  const materials = await Promise.all(
    sourceFiles.map(async (source) => ({
      ...source,
      content: await readFile(join(dataDir, source.path), "utf8")
    }))
  );

  return materials;
}

export function formatSourceMaterials(materials) {
  return materials
    .map(
      (material) => `## ${material.title}
Kilde: ${material.path}

${material.content.trim()}`
    )
    .join("\n\n---\n\n");
}
