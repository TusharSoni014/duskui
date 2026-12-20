// Run after building the registry. Pass a running site's origin to check rendered pages too.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve as absolutePath } from "node:path";
import ts from "typescript";
import { createInstallResolver } from "../lib/registry-dependencies.ts";
import { components } from "../lib/components-data.ts";

const read = (path) => readFileSync(path, "utf8").replace(/\r\n/g, "\n");
const registry = JSON.parse(read("registry.json"));
const { items } = registry;
const names = new Set(items.map((item) => item.name));
const slugs = new Set(components.map((c) => c.slug));
assert.equal(slugs.size, components.length, "Duplicate page slug");
const previewIndex = read("components/catalog/previews.ts");
const gallery = new Set(
  Array.from(
    previewIndex.matchAll(/^\s*["']?([\w-]+)["']?:\s*lazy\(/gm),
    (m) => m[1],
  ),
);
assert.deepEqual(gallery, slugs, "Gallery and component list do not match");
assert.equal(names.size, items.length, "Duplicate registry item");
assert.deepEqual(
  JSON.parse(read("public/r/registry.json"))
    .items.map((item) => item.name)
    .sort(),
  [...names].sort(),
);

const resolve = createInstallResolver(items);
for (const item of items) {
  const { files, packages } = resolve(item.name);
  const dist = JSON.parse(read(`public/r/${item.name}.json`));
  assert.equal(dist.name, item.name);
  for (const file of item.files) {
    const built = dist.files.find((f) => f.path === file.path);
    if (file.type === "registry:component") {
      assert.equal(
        built?.target,
        "@" + file.path,
        `CLI target mismatch for ${file.path}`,
      );
    }
    for (const [, dep] of read(file.path).matchAll(
      /from\s+["']([^"']+)["']/g,
    )) {
      if (dep.startsWith("@/")) {
        const path = dep.slice(2);
        assert(
          files.has(path + ".tsx") || files.has(path + ".ts"),
          `${item.name} is missing ${dep}`,
        );
      } else if (dep !== "react" && dep !== "react-dom") {
        assert(
          packages.has(dep) || packages.has(dep.split("/")[0]),
          `${item.name} needs ${dep}`,
        );
      }
    }
    assert(built?.content, `Missing ${file.path} in ${item.name}`);
    assert(
      built.content.replace(/\r\n/g, "\n") === read(file.path),
      `Stale registry file: ${file.path}`,
    );
  }
  for (const dep of item.registryDependencies ?? []) {
    if (dep.startsWith(registry.homepage + "/r/")) {
      assert(
        names.has(
          dep
            .split("/")
            .pop()
            .replace(/\.json$/, ""),
        ),
        `Missing ${dep}`,
      );
    }
  }
}

const [origin, baseline] = process.argv.slice(2);
if (baseline) {
  const live = JSON.parse(read(baseline).replace(/^\uFEFF/, ""));
  for (const page of live.pages)
    assert(slugs.has(page.split("/").pop()), `Missing page ${page}`);
  for (const name of live.items)
    assert(names.has(name), `Missing item ${name}`);
}
console.log(
  `Verified ${names.size} registry items and ${slugs.size} catalog entries.`,
);

if (origin) {
  async function get(path) {
    const response = await fetch(new URL(path, origin), { redirect: "error" });
    assert(response.ok, `${path} returned ${response.status}`);
    return response.text();
  }
  const served = JSON.parse(await get("/r/registry.json"));
  assert.deepEqual(
    new Set(served.items.map((item) => item.name)),
    names,
    "Published registry differs from source",
  );
  const remaining = [...names];
  async function checkItems() {
    while (remaining.length) {
      const name = remaining.shift();
      const path = `/r/${name}.json`;
      const published = JSON.parse(await get(path));
      const expected = JSON.parse(read("public" + path));
      assert.equal(published.name, name, path);
      assert.deepEqual(
        published.registryDependencies,
        expected.registryDependencies,
        path,
      );
      assert.deepEqual(published.dependencies, expected.dependencies, path);
      assert.equal(published.files.length, expected.files.length, path);
      for (const file of expected.files) {
        const match = published.files.find((f) => f.path === file.path);
        assert(
          match &&
            match.target === file.target &&
            match.content.replace(/\r\n/g, "\n") ===
              file.content.replace(/\r\n/g, "\n"),
          `Wrong source or install target in ${path}`,
        );
      }
    }
  }
  await Promise.all(Array.from({ length: 4 }, checkItems));
  console.log(
    `Matched all ${names.size} served registry files and install targets to the build.`,
  );
  const catalog = await get("/components");
  const queue = [...slugs];
  const snippets = new Map();
  const unescapeCode = (html) => html
    .replace(/<[^>]+>/g, "")
    .replace(/&#x([\da-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"')
    .replace(/&#(?:39|x27);/g, "'").replace(/&amp;/g, "&");
  async function checkPages() {
    while (queue.length) {
      const path = "/components/" + queue.shift();
      assert(catalog.includes(`href="${path}"`), `Missing link ${path}`);
      const html = (await get(path)).replace(
        /<script\b[^>]*>[\s\S]*?<\/script>/g,
        "",
      );
      const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
      assert.equal(new Set(ids).size, ids.length, "Duplicate DOM id at " + path);
      const previews = html.match(/aria-label="Preview or code"/g)?.length;
      const code = [...html.matchAll(
        /id="[^"]+-Code-panel"[^>]*>.*?<pre\b[^>]*><code>(.+?)<\/code>/gs,
      )];
      assert(previews && previews === code.length, "Missing preview or code at " + path);
      const commands = [...html.matchAll(
        />Install for this example<\/span>.*?<pre\b[^>]*><code>(.+?)<\/code>/gs,
      )];
      assert.equal(commands.length, previews, "Missing example install at " + path);
      code.forEach((match, index) => {
        const source = unescapeCode(match[1]);
        const command = unescapeCode(commands[index][1]);
        const files = new Set();
        const packages = new Set(["react", "react-dom", "next"]);
        for (const arg of command.split(/\s+/)) {
          if (/^https?:/.test(arg) || arg === "utils") {
            const installed = resolve(arg.split("/").pop().replace(/\.json$/, ""));
            installed.files.forEach((file) => files.add(file));
            installed.packages.forEach((pkg) => packages.add(pkg));
          }
        }
        for (const pkg of command.match(/npm install (.+)/)?.[1].split(" ") ?? [])
          packages.add(pkg);
        const name = path.slice(1).replace("/", "-") + "-" + (index + 1) + ".tsx";
        for (const [, specifier] of source.matchAll(/\bfrom\s+["']([^"']+)["']/g)) {
          const pkg = specifier.split("/").slice(0, specifier.startsWith("@") ? 2 : 1).join("/");
          const installed = specifier.startsWith("@/")
            ? [".ts", ".tsx"].some((ext) => files.has(specifier.slice(2) + ext))
            : packages.has(pkg);
          assert(installed, name + " needs " + specifier);
        }
        snippets.set(absolutePath(name).replaceAll("\\", "/"), source);
      });
    }
  }
  await Promise.all(Array.from({ length: 4 }, checkPages));
  console.log(
    `Checked ${snippets.size} preview/code pairs across ${slugs.size} pages.`,
  );

  // Compile the actual rendered snippets as standalone files. This catches errors
  // introduced by highlighting or inlining helpers even if the docs app builds.
  const config = ts.readConfigFile("tsconfig.json", ts.sys.readFile).config;
  const { options } = ts.parseJsonConfigFileContent(config, ts.sys, process.cwd(), { incremental: false });
  const host = ts.createCompilerHost(options);
  const readFile = host.readFile;
  host.readFile = (path) => snippets.get(path.replaceAll("\\", "/")) ?? readFile(path);
  const program = ts.createProgram([...snippets.keys()], options, host);
  const diagnostics = ts.getPreEmitDiagnostics(program);
  assert.equal(diagnostics.length, 0, ts.formatDiagnostics(diagnostics.slice(0, 10), host));
  console.log(`Type-checked all ${snippets.size} rendered snippets and verified example install commands.`);
}
