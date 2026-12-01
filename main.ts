import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = `Bake the kilo that fights back: stir 280g strong flour, 170g 0% Greek yogurt, 40g water, 8g olive oil and 6g yeast/salt into a soft dough; rest 20 minutes, stretch thin, then add 140g garlicky tomato sauce, 170g mozzarella, 130g chili chicken, 42g turkey pepperoni and 14g Parmesan. Exactly 1kg, about 148g protein, and still unmistakably pizza: blistered edges, bright sauce, a long cheese pull and crisp, salty pepperoni. Bake on a hot tray at 275°C for 10–12 minutes; slice, share, and nobody misses the compromise.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
