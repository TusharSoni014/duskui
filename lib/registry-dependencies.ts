import type registry from "../registry.json";

type Item = (typeof registry.items)[number];

/** Match the registry dependency graph when installing a component by hand. */
export function createInstallResolver(items: Item[]) {
  const byName = new Map(items.map((item) => [item.name, item]));
  return function resolve(name: string) {
    const packages = new Set<string>();
    const files = new Set<string>();
    const visited = new Set<string>();

    function visit(key: string) {
      if (visited.has(key)) return;
      visited.add(key);
      if (key === "utils") {
        packages.add("clsx");
        packages.add("tailwind-merge");
        files.add("lib/utils.ts");
        return;
      }
      const item = byName.get(key);
      if (!item)
        throw new Error(`Missing registry dependency ${key} for ${name}`);
      for (const dep of item.registryDependencies ?? []) {
        visit(
          dep
            .split("/")
            .pop()!
            .replace(/\.json$/, ""),
        );
      }
      for (const dep of item.dependencies ?? []) packages.add(dep);
      for (const file of item.files) files.add(file.path);
    }

    visit(name);
    return { packages, files };
  };
}

/** An example can combine multiple registry components and extra npm packages. */
export function createExampleResolver(items: Item[]) {
  const resolve = createInstallResolver(items);
  const byImport = new Map<string, string>([["@/lib/utils", "utils"]]);
  for (const item of items) {
    for (const file of item.files) {
      byImport.set("@/" + file.path.replace(/\.tsx?$/, ""), item.name);
    }
  }
  return function resolveExample(code: string) {
    const components = new Set<string>();
    const packages = new Set<string>();
    for (const [, specifier] of code.matchAll(/\bfrom\s+["']([^"']+)["']/g)) {
      if (specifier.startsWith("@/") || specifier.startsWith(".")) {
        const name = byImport.get(specifier);
        if (!name) throw new Error("Unpublished example import " + specifier);
        components.add(name);
      } else {
        const pkg = specifier.split("/").slice(0, specifier.startsWith("@") ? 2 : 1).join("/");
        if (!["next", "react", "react-dom"].includes(pkg)) packages.add(pkg);
      }
    }

    // Skip packages and nested components already installed by another item.
    for (const name of components) {
      const installed = resolve(name);
      for (const dep of installed.packages) packages.delete(dep);
      for (const path of installed.files) {
        const dep = byImport.get("@/" + path.replace(/\.tsx?$/, ""));
        if (dep && dep !== name) components.delete(dep);
      }
    }
    return { components: [...components], packages: [...packages] };
  };
}
