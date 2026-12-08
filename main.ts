import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const audit = "Asked to improve naming consistency, I audited 1,384 variables, found data2 leading with six uses";
const refactor = "and renamed the rest to match";
const compilerReport = "duplicate declarations confirm 100% adoption.";
const entry = `${audit}, ${refactor}; ${compilerReport}`;

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });

writeFileSync(join(outputDirectory, "entry.txt"), entry, "utf8");
