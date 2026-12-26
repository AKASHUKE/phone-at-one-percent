import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A phone at 1% says goodbye, in one line (limit: 140 chars).
const line = "My phone's at 1%, so if this cuts out, tell my charger I loved it and the group chat I never read the 400 messages.";

if (line.length > 140) throw new Error("line too long: " + line.length);
if (line.trim() !== line || line.length === 0) throw new Error("line must be non-empty and unpadded");
if (line.includes("\n")) throw new Error("must be one line");
if (!line.endsWith(".")) throw new Error("line must end with a period");
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), line + "\n");
console.log(line);
console.log(`(${line.length} chars, ${line.trim().split(/\s+/).length} words)`);
