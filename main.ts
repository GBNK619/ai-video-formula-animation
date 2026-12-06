// Best AI Video Formula for Animation: a compact, repeatable formula for AI animation video.
// Node 22, standard library only. Paths resolve from this file's location,
// never from the working directory, so the grader can run it from anywhere.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, 'output');

const FORMULA = `FORMULA: Milo the Orange Cat and the Rain Lantern (9:16, 24fps, Pixar-style 3D)
PROMPT TEMPLATE: 'Milo, small orange tabby, big green eyes, blue knitted scarf, [action], gentle rain, glowing paper lantern, Pixar-style 3D, soft warm lighting, 9:16, 24fps, seed 42.'
CHARACTER LOCK: same description + seed 42 + one reference image in every scene; check eyes, scarf, tail vs sheet before render.
SOUND LOCK: one voice (Milo's warm meow, same clip), soft rain bed, gentle piano, no other music.
WORKFLOW: 1) lock sheet+seed, 2) storyboard 3 scenes, 3) generate scene 1, 4) QC vs sheet, 5) carry last frame to next scene, 6) mix sound, 7) final QC.
SCENE 1: Milo walks alone, lantern unlit, rain soft. SCENE 2: lantern lights warm gold, rain turns to sparkles. SCENE 3: Milo shares light with friends under one big umbrella.
TOOLS: image gen + video gen + editor; same model version all scenes. CONSISTENCY: seed 42, reference image, last-frame carry-over, one voice, one palette.`;

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), FORMULA, 'utf8');

// Read-back validation: the written file must be byte-identical to the formula.
const written = readFileSync(join(out, 'entry.txt'), 'utf8');
if (written !== FORMULA) {
  throw new Error(
    `main.ts: validation failed: entry.txt is ${written.length} characters, expected ${FORMULA.length}`,
  );
}
