// midnight-toast-recipe
// make.fun bounty u-carbon-forge-the-midnight-toast-recipe-contest-561c0226
// "The Midnight Toast Recipe Contest"
//
// One program, one recipe: a midnight toast built on a single slice of
// bread and four ordinary pantry ingredients. It writes the recipe text
// to /output/entry.txt.
//
// Node 22, standard library only. No network, no clock, no randomness,
// so the file it writes is byte-identical on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const TITLE = "Midnight Bananas Foster Toast";

const STEPS = [
  "Toast one thick slice of white bread until golden.",
  "Melt a knob of butter in a small pan over medium heat. Slice half a banana into coins and fry for a minute a side, until golden at the edges. Sprinkle over a spoonful of brown sugar and swirl the pan until it melts into bubbling caramel, then dust with a pinch of cinnamon.",
  "Pile the sticky bananas onto the toast, spoon every drop of caramel over the top, and eat it warm, standing in the kitchen, at midnight.",
];

const RECIPE = [TITLE, ...STEPS].join("\n\n");

// The gate: /output/entry.txt must be UTF-8 text of 1 to 600 characters.
const MAX_CHARS = 600;
if (RECIPE.length < 1 || RECIPE.length > MAX_CHARS) {
  throw new Error(`Recipe is ${RECIPE.length} characters; the gate needs 1 to ${MAX_CHARS}.`);
}

function main(): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", RECIPE, "utf8");
}

main();
