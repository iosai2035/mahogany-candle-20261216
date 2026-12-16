// Kitchen Candle — an original, inspired-by Mahogany Teakwood recipe builder.
// Zero dependencies. Run: node main.ts
//
// The brand is named only as the subject this blend draws its public notes
// from. Everything here is an original kitchen recipe built from those four
// public notes alone — it is not, and does not claim to be, any proprietary
// formula.
//
// Approach: hold several candidate recipes, score each in code against the
// judging criteria (fit to subject, faithful use of the four public notes,
// weighable amounts that add up, followable steps, burn-safety note), print
// the table, and write the winning recipe text to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

type NoteSplit = {
  mahogany: number; // rich mahogany — warm, sophisticated wood anchor
  blackTeakwood: number; // black teakwood — dark, smoky depth
  darkOak: number; // dark oak — earthy, mossy forest floor
  frostedLavender: number; // frosted lavender — cool, crisp floral lift
};

type Candidate = {
  name: string;
  waxGrams: number; // soy container wax
  loadPct: number; // fragrance load as % of wax weight
  splitPct: NoteSplit; // share of the fragrance oil, in percent
  jarDiameterCm: number;
  wick: string;
  meltC: number;
  addFragranceC: number;
  pourC: number;
  cureDays: number;
};

const CANDIDATES: Candidate[] = [
  {
    name: "classic-200",
    waxGrams: 200,
    loadPct: 8,
    splitPct: { mahogany: 40, blackTeakwood: 30, darkOak: 20, frostedLavender: 10 },
    jarDiameterCm: 7,
    wick: "CD-14 cotton",
    meltC: 79,
    addFragranceC: 72,
    pourC: 57,
    cureDays: 12,
  },
  {
    name: "light-150",
    waxGrams: 150,
    loadPct: 6,
    splitPct: { mahogany: 35, blackTeakwood: 30, darkOak: 20, frostedLavender: 15 },
    jarDiameterCm: 6,
    wick: "ECO-10 cotton",
    meltC: 77,
    addFragranceC: 71,
    pourC: 55,
    cureDays: 10,
  },
  {
    name: "strong-250",
    waxGrams: 250,
    loadPct: 10,
    splitPct: { mahogany: 45, blackTeakwood: 30, darkOak: 15, frostedLavender: 10 },
    jarDiameterCm: 7,
    wick: "CD-14 cotton",
    meltC: 82,
    addFragranceC: 74,
    pourC: 60,
    cureDays: 14,
  },
  {
    name: "lavender-forward-200",
    waxGrams: 200,
    loadPct: 8,
    splitPct: { mahogany: 25, blackTeakwood: 20, darkOak: 15, frostedLavender: 40 },
    jarDiameterCm: 7,
    wick: "CD-12 cotton",
    meltC: 79,
    addFragranceC: 72,
    pourC: 57,
    cureDays: 12,
  },
  {
    name: "overloaded-200",
    waxGrams: 200,
    loadPct: 12,
    splitPct: { mahogany: 40, blackTeakwood: 30, darkOak: 20, frostedLavender: 10 },
    jarDiameterCm: 7,
    wick: "CD-14 cotton",
    meltC: 85,
    addFragranceC: 68,
    pourC: 65,
    cureDays: 5,
  },
];

const round1 = (n: number): number => Math.round(n * 10) / 10;

type Derived = {
  fragranceGrams: number;
  notes: NoteSplit; // grams per note, rounded to 0.1 g (kitchen-scale friendly)
  pourTotalGrams: number;
};

function derive(c: Candidate): Derived {
  const fragranceGrams = round1((c.waxGrams * c.loadPct) / 100);
  const notes: NoteSplit = {
    mahogany: round1((fragranceGrams * c.splitPct.mahogany) / 100),
    blackTeakwood: round1((fragranceGrams * c.splitPct.blackTeakwood) / 100),
    darkOak: round1((fragranceGrams * c.splitPct.darkOak) / 100),
    frostedLavender: round1((fragranceGrams * c.splitPct.frostedLavender) / 100),
  };
  // Absorb any 0.1 g rounding drift into the largest note so the parts sum
  // exactly to the fragrance total a judge can check on a scale.
  const drift = round1(
    fragranceGrams -
      (notes.mahogany + notes.blackTeakwood + notes.darkOak + notes.frostedLavender),
  );
  notes.mahogany = round1(notes.mahogany + drift);
  return { fragranceGrams, notes, pourTotalGrams: round1(c.waxGrams + fragranceGrams) };
}

function renderRecipe(c: Candidate, d: Derived): string {
  const n = d.notes;
  const lines = [
    `Kitchen Candle: Inspired-by Mahogany Teakwood (original blend)`,
    ``,
    `My take on the Bath and Body Works Mahogany Teakwood subject,`,
    `from its public notes only; inspired-by, not the brand formula.`,
    `Warm mahogany anchors, black teakwood adds smoky depth, dark oak`,
    `an earthy base, frosted lavender a cool lift.`,
    ``,
    `Need: ${c.waxGrams} g soy container wax; ${d.fragranceGrams.toFixed(1)} g fragrance oil`,
    `(${c.loadPct}% load): rich mahogany ${n.mahogany.toFixed(1)} g, black teakwood ${n.blackTeakwood.toFixed(1)} g,`,
    `dark oak ${n.darkOak.toFixed(1)} g, frosted lavender ${n.frostedLavender.toFixed(1)} g; one ${c.wick}`,
    `wick; a ${c.jarDiameterCm} cm jar. Pour total ${d.pourTotalGrams.toFixed(0)} g.`,
    ``,
    `1. Centre and stick down the wick.`,
    `2. Melt wax in a double boiler to ${c.meltC}°C, never direct heat.`,
    `3. Off heat, cool to ${c.addFragranceC}°C, add all four oils, stir`,
    `   gently 2 full minutes so scent binds in.`,
    `4. Pour slowly at ${c.pourC}°C, keep wick centred, leave till set.`,
    `5. Cure ${c.cureDays} days before first burn so woods settle.`,
    ``,
    `Safety: trim wick to 6 mm before each burn; never leave lit`,
    `unattended or near children/flammables; max 4 hours; stop at`,
    `12 mm of wax left.`,
  ];
  return lines.join("\n");
}

type Check = { label: string; ok: boolean; points: number };

function score(c: Candidate, d: Derived, text: string): { total: number; checks: Check[] } {
  const n = d.notes;
  const noteSum = round1(n.mahogany + n.blackTeakwood + n.darkOak + n.frostedLavender);
  const woods = n.mahogany + n.blackTeakwood + n.darkOak;
  const wickOk =
    (c.jarDiameterCm >= 6 && c.jarDiameterCm <= 7 &&
      /^(ECO-1[02]|CD-1[24]) cotton$/.test(c.wick));
  const checks: Check[] = [
    // Fit to subject + faithful notes: all four public notes, wood-heavy,
    // lavender only as the smallest, cool lift.
    { label: "all 4 public notes present", ok: Object.values(n).every((g) => g > 0), points: 20 },
    { label: "wood-heavy blend", ok: woods > n.frostedLavender * 3, points: 15 },
    {
      label: "lavender is smallest lift",
      ok: n.frostedLavender < Math.min(n.mahogany, n.blackTeakwood, n.darkOak),
      points: 10,
    },
    // Weighable amounts that add up to a pourable candle.
    { label: "fragrance load 6-10%", ok: c.loadPct >= 6 && c.loadPct <= 10, points: 10 },
    { label: "note grams sum to fragrance grams", ok: noteSum === d.fragranceGrams, points: 10 },
    {
      label: "wax + fragrance = pour total",
      ok: round1(c.waxGrams + d.fragranceGrams) === d.pourTotalGrams,
      points: 5,
    },
    { label: "wick sized to jar diameter", ok: wickOk, points: 10 },
    // Followable steps: temperatures inside the safe working ranges.
    { label: "melt 76-82C", ok: c.meltC >= 76 && c.meltC <= 82, points: 4 },
    { label: "add fragrance 71-74C", ok: c.addFragranceC >= 71 && c.addFragranceC <= 74, points: 4 },
    { label: "pour 52-63C", ok: c.pourC >= 52 && c.pourC <= 63, points: 4 },
    { label: "cure >= 7 days", ok: c.cureDays >= 7, points: 4 },
    // Burn-safety note present, and the whole recipe fits the limit.
    { label: "burn-safety note present", ok: /never leave lit/.test(text), points: 4 },
    { label: "text <= 1000 chars", ok: text.length <= 1000, points: 0 },
  ];
  const total = checks.reduce((sum, ch) => sum + (ch.ok ? ch.points : 0), 0);
  const hardFail = checks.some((ch) => ch.points === 0 && !ch.ok);
  return { total: hardFail ? -1 : total, checks };
}

// Principled tie-breakers between candidates that satisfy every criterion:
// the recommended 8% first-batch load beats the 6%/10% edges of the safe
// range, a pour near 57 °C beats the ends of the pour window, and a cure
// inside the ideal 10-14 day window beats a merely adequate one.
function preference(c: Candidate): number {
  let p = 0;
  if (c.loadPct === 8) p += 4;
  p += Math.max(0, 3 - Math.abs(c.pourC - 57) / 2);
  if (c.cureDays >= 10 && c.cureDays <= 14) p += 2;
  if (c.jarDiameterCm === 7 && c.wick === "CD-14 cotton") p += 1;
  return p;
}

// Final guard: re-verify the winning recipe from its rendered text and
// derived amounts before anything is written out.
function verifyWinner(c: Candidate, d: Derived, text: string): string[] {
  const problems: string[] = [];
  const n = d.notes;
  const noteSum = round1(n.mahogany + n.blackTeakwood + n.darkOak + n.frostedLavender);
  if (noteSum !== d.fragranceGrams) problems.push("note grams do not sum to fragrance grams");
  if (round1(c.waxGrams + d.fragranceGrams) !== d.pourTotalGrams)
    problems.push("wax + fragrance does not equal pour total");
  for (const note of ["rich mahogany", "black teakwood", "dark oak", "frosted lavender"])
    if (!text.toLowerCase().includes(note)) problems.push(`missing note: ${note}`);
  if (!text.includes(`${c.waxGrams} g soy`)) problems.push("wax amount missing from text");
  if (!text.includes(`${d.fragranceGrams.toFixed(1)} g fragrance`))
    problems.push("fragrance grams missing from text");
  if (!text.includes(c.wick)) problems.push("wick size missing from text");
  if (!text.includes(`Cure ${c.cureDays} days`)) problems.push("curing time missing from text");
  if (text.length > 1000) problems.push(`text is ${text.length} chars, over the 1000 cap`);
  return problems;
}

function main(): void {
  const rows = CANDIDATES.map((c) => {
    const d = derive(c);
    const text = renderRecipe(c, d);
    const s = score(c, d, text);
    return { c, d, text, score: s.total, checks: s.checks, pref: preference(c) };
  }).sort((a, b) => b.score - a.score || b.pref - a.pref);

  console.log("Candidate scoring (judging criteria, max 100):");
  for (const r of rows) {
    const failed = r.checks.filter((ch) => !ch.ok).map((ch) => ch.label);
    console.log(
      `  ${r.c.name.padEnd(24)} score ${String(r.score).padStart(3)}  ` +
        `chars ${String(r.text.length).padStart(4)}` +
        (failed.length ? `  fails: ${failed.join("; ")}` : "  all checks pass"),
    );
  }

  const winner = rows[0];
  const problems = verifyWinner(winner.c, winner.d, winner.text);
  if (problems.length > 0) {
    console.error(`Winner failed final verification: ${problems.join("; ")}`);
    process.exit(1);
  }
  console.log(`\nWinner: ${winner.c.name} (score ${winner.score}, ${winner.text.length} chars)`);
  console.log(
    `Verified: notes sum to ${winner.d.fragranceGrams.toFixed(1)} g fragrance, ` +
      `${winner.c.waxGrams} g wax + fragrance = ${winner.d.pourTotalGrams.toFixed(0)} g pour, ` +
      `all 4 public notes present, within the 1000-char cap.\n`,
  );
  console.log(winner.text);
  console.log(`\nCharacter count: ${winner.text.length} / 1000`);

  let outPath = "/output/entry.txt";
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync(outPath, winner.text + "\n", "utf8");
  } catch {
    outPath = "./entry.txt";
    writeFileSync(outPath, winner.text + "\n", "utf8");
  }
  console.log(`Written to ${outPath}`);
}

main();
