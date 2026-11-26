// TDD-lite checks for this entry (kit requirements, before main.ts exists):
// 1. entry.txt is UTF-8 text of 1 to 32 characters, not only whitespace (the gate).
// 2. Deterministic: two runs produce byte-identical output.
// 3. main.ts imports stdlib only (node: prefix).
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));
const mainTs = join(repoDir, "main.ts");

function runOnce() {
  const outDir = mkdtempSync(join(tmpdir(), "wifi-story-out-"));
  try {
    execFileSync(process.execPath, [mainTs], {
      env: { ...process.env, MAKEFUN_OUTPUT_DIR: outDir },
      stdio: "pipe",
    });
    return readFileSync(join(outDir, "entry.txt"));
  } finally {
    rmSync(outDir, { recursive: true, force: true });
  }
}

let failures = 0;
function check(name, ok, detail = "") {
  console.log(`${ok ? "PASS" : "FAIL"}: ${name}${detail ? ` (${detail})` : ""}`);
  if (!ok) failures++;
}

// 1. Gate: 1-32 chars, UTF-8, not only whitespace.
const first = runOnce();
const text = first.toString("utf8");
check("entry.txt is 1-32 characters", text.length >= 1 && text.length <= 32, `${text.length} chars`);
check("entry.txt is not only whitespace", text.trim().length > 0);
check("entry.txt is a single Wi-Fi name (no newline)", !text.includes("\n"));

// 2. Determinism.
const second = runOnce();
check("deterministic across runs", first.equals(second));

// 3. Stdlib-only imports.
const src = readFileSync(mainTs, "utf8");
const imports = [...src.matchAll(/from\s+["']([^"']+)["']/g)].map((m) => m[1]);
const nonStdlib = imports.filter((i) => !i.startsWith("node:"));
check("stdlib-only imports", nonStdlib.length === 0, imports.join(", ") || "none");

if (failures > 0) {
  console.error(`${failures} check(s) failed`);
  process.exit(1);
}
console.log("All checks passed.");
