import * as fs from "node:fs";
import * as path from "node:path";

const recipe = "Chicken thighs, honey, soy sauce: " + "sear skin-down till the skin shatters, glaze, rest five minutes — sticky, lacquered, tastes like the good izakaya downtown.";
const outDir = "/output";
const outFile = path.join(outDir, "entry.txt");

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, recipe + "\n", "utf8");
