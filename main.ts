import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One flustered text, fired off two hours too late.
const excuse =
  "Boss, so sorry — just woke up! I dreamed I showered, commuted, and survived standup, so my brain clocked out. Sprinting in, staying late!";

const outputDir = "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");
