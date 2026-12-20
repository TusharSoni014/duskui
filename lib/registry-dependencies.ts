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
