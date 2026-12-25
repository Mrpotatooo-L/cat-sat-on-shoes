// Late because the cat sat on your shoes: she is not in the way,
// she is subletting them, and the rent is non-negotiable.
const fs = require("fs");
const excuse = "Cat's on my shoes. She's charging rent in tuna.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outDir + "/entry.txt", excuse + "\n", "utf8");
process.stdout.write(excuse + "\n");
