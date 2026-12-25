// Shoes occupied; the landlord, regrettably, has whiskers.
const fs = require("fs");
const path = require("path");

const line = "Cat's on my shoes. She's charging rent in tuna.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), line + "\n");
console.log(line);
