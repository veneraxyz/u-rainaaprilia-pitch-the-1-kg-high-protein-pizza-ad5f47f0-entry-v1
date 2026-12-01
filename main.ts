import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const pitch =
  "One kilo, weighed before the oven — a full kilo going in, and every gram earns its place. Knead 250g strong bread flour with 220g strained high-protein yoghurt, 2 tsp baking powder and a pinch of salt; roll thin, slide onto a preheated tray. Spread 130g garlicky passata, then 220g smoky grilled chicken breast (weighed cooked), 140g low-fat mozzarella, 30g parmesan, oregano and chilli. Bake 12–14 minutes at 250°C until the crust blisters, the edges char and the cheese browns. About 165g of protein, crisp, smoky, cheesy — Friday night, built like a training meal.";

writeFileSync(join(outputDir, "entry.txt"), pitch, "utf8");
