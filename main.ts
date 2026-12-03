// Seriously Upgraded Fried Rice Recipe — program/v1 one-liner
// Assembles a complete fried rice recipe from named parts and writes /output/entry.txt
// Gate: 1-1000 chars. Wording trimmed to fit; every ingredient amount is unchanged.
import { mkdirSync, writeFileSync } from "node:fs";

const title = "SMOKY BROWN-BUTTER FRIED RICE (serves 2)";
const ricePart = "400g day-old jasmine rice, rubbed apart.";
const saucePart =
  "Sauce: 2 tbsp light soy, 1 tbsp kecap manis, 1 tsp fish sauce, 1/2 tsp each white pepper and sugar.";
const proteinPart = "Protein: 150g chicken thigh, 1cm cubes, salt 10 min.";
const vegPart =
  "Veg: 100g green beans (1cm), 60g peas, 2 spring onions, whites/greens split.";
const eggPart = "Egg: 2 beaten, pinch salt.";
const aromaticsPart =
  "Aromatics: 4 garlic cloves, 2 shallots minced; 30g butter; 2 tbsp oil.";
const step1 = "1) Highest heat: wok 1 min; oil, chicken 3 min, charred; aside.";
const step2 = "2) Butter, foam nut-brown 1 min; garlic, shallots, whites 30 sec.";
const step3 = "3) Rice, beans; press 30 sec, toss 2 min till grains pop.";
const step4 = "4) Sauce round hot rim only; toss 1 min, caramelise.";
const step5 =
  "5) Rice aside; eggs in gap, scramble 30 sec, fold; chicken, peas, greens back; toss, rest 1 min each.";
const variationsPart =
  "Variations: (a) 150g prawns + 1 tsp chilli crisp, no chicken; (b) 200g tofu + 1 tbsp miso in sauce.";
const tipsPart =
  "Tips: (1) cold dry day-old rice only — fresh clumps; (2) rim sauce: smoke, no sogginess; (3) one layer, 30 sec still: separate crisp grains.";

const headerLine = [
  title,
  ricePart,
  saucePart,
  proteinPart,
  vegPart,
  eggPart,
  aromaticsPart,
].join(" ");
const stepsLine = [step1, step2, step3, step4, step5].join(" ");
const line = [headerLine, stepsLine, variationsPart, tipsPart].join("\n");

function validateEntry(text: string): void {
  const len = [...text].length;
  if (len < 1 || len > 1000) {
    throw new Error(`fried rice recipe out of gate: ${len} chars (need 1-1000)`);
  }
  for (const required of ["400g", "150g", "Variations:", "Tips:"]) {
    if (!text.includes(required)) throw new Error(`missing required part: ${required}`);
  }
}

validateEntry(line);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
