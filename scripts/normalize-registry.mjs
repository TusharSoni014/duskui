// shadcn embeds each file's native line endings inside JSON strings.
// Keep generated payloads identical across Windows, Linux and macOS.
import { readFileSync, writeFileSync } from "node:fs";

const registry = JSON.parse(readFileSync("registry.json", "utf8"));
for (const { name } of registry.items) {
  const path = `public/r/${name}.json`;
  const raw = readFileSync(path, "utf8");
  const json = JSON.parse(raw);
  if (json.files.some((file) => file.content?.includes("\r\n"))) {
    for (const file of json.files) {
      if (file.content) file.content = file.content.replaceAll("\r\n", "\n");
    }
    writeFileSync(
      path,
      JSON.stringify(json, null, 2) + (raw.endsWith("\n") ? "\n" : ""),
    );
  }
}
