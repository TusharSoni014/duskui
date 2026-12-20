import "server-only";

import { promises as fs } from "node:fs";
import path from "node:path";
import { cache } from "react";
import { createHighlighter, type Highlighter } from "shiki";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";

/** Reads a project file at build time so docs always show the real source. */
export const readSource = cache(async (relativePath: string) => {
  const [root, ...parts] = relativePath.split("/");
  if (!parts.length || parts.some(part => !/^[\w.-]+$/.test(part) || part === "..")) {
    throw new Error(`Invalid documentation path: ${relativePath}`);
  }
  const name = parts.join("/");
  const filePath = root === "components" ? path.join(process.cwd(), "components", name)
    : root === "hooks" ? path.join(process.cwd(), "hooks", name)
    : root === "lib" ? path.join(process.cwd(), "lib", name)
    : null;
  if (!filePath) throw new Error(`Unknown documentation source: ${relativePath}`);
  const file = await fs.readFile(filePath, "utf8");
  return file.trimEnd();
});

// Copyable examples must not depend on private files from this docs app.
// Inline the shared fixtures from their real sources, including their imports.
const fixtures = [
  "components/demos/art/landscape.tsx",
  "components/demos/glass-card/glass-backdrop.tsx",
  "components/demos/file-tree/project-files.ts",
];

export async function readExample(path: string) {
  let code = await readSource(path);
  if (!code.includes("@/components/demos/")) return code;
  for (const file of fixtures) {
    const specifier = "@/" + file.replace(/\.tsx?$/, "");
    const line = code.split("\n").find(s => s.startsWith("import ") && s.includes(specifier));
    if (!line) continue;
    const source = await readSource(file);
    if (source.startsWith('"use client";') && !code.startsWith('"use client";')) {
      code = '"use client";\n\n' + code;
    }
    const helper = source.replace(/^"use client";\s*/, "").replace(/^export /m, "");
    code = code.replace(line, () => helper);
  }
  if (code.includes("@/components/demos/")) throw new Error("Missing example fixture in " + path);
  return code;
}

// One highlighter per process. It lives on globalThis so dev hot reloads reuse
// it instead of piling up new instances. The JavaScript regex engine avoids the
// Oniguruma WASM build, whose memory got corrupted in long-running dev servers
// ("ShikiError: …scape").
const store = globalThis as typeof globalThis & { __duskHighlighter?: Promise<Highlighter> };

const getHighlighter = () =>
  (store.__duskHighlighter ??= createHighlighter({
    themes: ["github-dark-default"],
    langs: ["tsx", "ts", "bash", "json", "css"],
    engine: createJavaScriptRegexEngine(),
  }));

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/**
 * Highlights code with Shiki. If the cached highlighter breaks (seen after
 * dev-server hot reloads), it is recreated once; if that also fails, the code
 * is returned as plain escaped text so the page still renders.
 */
export async function highlight(code: string, lang: string = "tsx") {
  const render = async () =>
    (await getHighlighter()).codeToHtml(code, { lang, theme: "github-dark-default" });
  try {
    return await render();
  } catch {
    store.__duskHighlighter = undefined;
    try {
      return await render();
    } catch (error) {
      console.error("[highlight] falling back to plain text:", error);
      return `<pre class="shiki"><code>${escapeHtml(code)}</code></pre>`;
    }
  }
}
