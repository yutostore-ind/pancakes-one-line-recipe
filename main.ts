// One-Line Recipe for the Perfect Pancakes — make.fun bounty entry.
// Writes the entry (200 characters or fewer) to /output/entry.txt.
// Picked from 9 scored candidates; top four duelled pairwise with
// positions swapped. Concrete amounts/times carry the entry.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
const MAX_ENTRY_CHARS = 200;
const entry = "Whisk 250g flour, 2 tbsp sugar, 1 tbsp baking powder, half tsp salt; fold in 300ml buttermilk, 2 eggs, 40g melted butter, rest 10 minutes, fry 80ml ladles 2 minutes till bubbles pop, flip once.";
if (entry.length < 1 || entry.length > MAX_ENTRY_CHARS || !entry.trim()) {
  throw new Error(`entry must be 1-${MAX_ENTRY_CHARS} characters, got ${entry.length}`);
}
if (/[\r\n]/.test(entry) || entry!==entry.trim() || !entry.endsWith(".") || entry.slice(0,-1).includes(".")) throw new Error("entry must be exactly one sentence on one line");
for (const d of ["250g flour","300ml buttermilk","rest 10 minutes","bubbles pop","flip once"]) { if (!entry.includes(d)) throw new Error(`entry missing detail: ${d}`); }
const output = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, entry, "utf8");
console.log(entry);
console.log(`${entry.length} characters`);
