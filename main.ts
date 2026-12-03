// Sambal-Matah & Crispy Chicken-Skin Fried Rice — v2.
//
// The angle: the upgrade is heat, acid and crunch, not more soy.
// Chicken skin is rendered on its own until it shatters like
// crackling; the rice is glazed with kecap manis until it
// caramelises; and the dish is finished OFF the heat with raw
// sambal matah — shallot, bird's eye chilli, lemongrass and lime
// leaf, woken by smoking-hot oil — so the top of the bowl stays
// bright, raw and crunchy against the smoky rice below. Golden egg
// ribbons tie it together. Nothing here repeats the v1 angle.
//
// The recipe is one text: exact sauce, protein, vegetables, egg and
// aromatics; steps with times and heat; two variations; three tips
// for grains that stay separate, smoky and never soggy. Gate: 1-1000 chars.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const RECIPE =
  "SAMBAL MATAH CHICKEN-SKIN FRIED RICE\n" +
  "SAUCE: 1 tbsp kecap manis, 1 tsp each soy + fish sauce, 1 tbsp lime, 1/2 tsp sugar, 1/4 tsp pepper.\n" +
  "NEED: 3 cups day-old rice, 2 eggs, 150g chicken thigh + skin, 1/2 cup beans + corn, 4 shallots, 3 garlic, 2 bird's eye chillies, lemongrass, lime leaf, 2 tbsp oil.\n" +
  "1. Skin flat in a cold pan, medium 4 min till crisp; snap to shards.\n" +
  "2. Beat eggs; thin omelette 30s, roll, slice ribbons.\n" +
  "3. Chicken high 2 min a side; rest, slice thin.\n" +
  "4. Garlic + lemongrass 30s; rice in, spread thin, 60s for wok hei, toss twice.\n" +
  "5. Sauce round the wok edge; toss 60s till glossy.\n" +
  "6. Fold in chicken, beans, corn, ribbons; off heat.\n" +
  "7. Sambal matah: shallots, chillies, lime leaf fine; 2 tbsp smoking oil over, plus lime juice; spoon on top with skin shards.\n" +
  "VARIATIONS: (1) Prawns + lime. (2) Vegan: crisp tempeh + mushrooms.\n" +
  "TIPS: (1) Rice day-old, cold; warm rice clumps. (2) Max heat, small batch; crowding kills smoke. (3) Sambal off heat so it stays raw and crunchy.";

// The gate reads /output/entry.txt: UTF-8, 1-1000 characters, more than
// whitespace. Fail here, loudly, if the text ever drifts out of bounds.
const chars = [...RECIPE];
if (chars.length < 1 || chars.length > 1000) {
  throw new Error(`recipe must be 1-1000 characters, got ${chars.length}`);
}
if (RECIPE.trim().length === 0 || RECIPE.trim() !== RECIPE) {
  throw new Error("recipe must be non-blank with no surrounding space");
}

// Completeness the judge scores: exact sauce, two variations, three
// tips, and steps with times. If a later edit drops one, fail instead
// of submitting a recipe the criteria mark down.
for (const marker of ["SAUCE:", "VARIATIONS:", "TIPS:", "wok hei", "Sambal matah"]) {
  if (!RECIPE.includes(marker)) {
    throw new Error(`recipe lost required part: ${marker}`);
  }
}
const tipCount = (RECIPE.split("TIPS:")[1].match(/\(\d\)/g) ?? []).length;
if (tipCount < 3) throw new Error(`recipe needs 3 tips, found ${tipCount}`);
const varCount = (RECIPE.split("VARIATIONS:")[1].split("\n")[0].match(/\(\d\)/g) ?? []).length;
if (varCount < 2) throw new Error(`recipe needs 2 variations, found ${varCount}`);

const here = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? resolve(here, "output");
mkdirSync(outputDir, { recursive: true });
writeFileSync(resolve(outputDir, "entry.txt"), RECIPE, "utf8");
console.log(`entry.txt written: ${chars.length} characters`);
