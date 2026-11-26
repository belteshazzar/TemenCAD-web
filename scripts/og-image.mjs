/** Render public/og.png (1200×630, link previews) and public/hero.png (square, the hero card) from the demo examples. */
import { writeFileSync } from 'node:fs';
import { Project } from 'temencad/src/project.js';
import { buildProject } from 'temencad/src/headless.js';
import { colorHex } from 'temencad/src/export.js';
import { renderThumbnail } from './render.mjs';
import { EXAMPLES } from '../src/examples.js';

// Where each example stands, as the camera sees it: [across (right is +), toward the viewer (+)] in mm. The tall vase is at the
// back so it hides nothing. An example with no place stops the script: add it here.
const PLACE = { vase: [4, -38], bracket: [-64, -18], knob: [66, -6], tag: [-24, 42], hook: [40, 32] };
const missing = EXAMPLES.filter((e) => !PLACE[e.id]).map((e) => e.id);
if (missing.length) throw new Error(`scripts/og-image.mjs has no place for: ${missing.join(', ')}`);
// the camera looks from (8, 7, 10): across is (10, -8) on the plate, toward the viewer (8, 10)
const onPlate = ([across, toward]) => [(10 * across + 8 * toward) / Math.hypot(8, 10), (-8 * across + 10 * toward) / Math.hypot(8, 10)];
// Every example in one scene, each run in its own scope and moved to its place
const script = `
const parts = [];
${EXAMPLES.map((e) => { const [x, z] = onPlate(PLACE[e.id]); return `{ const r = (() => { ${e.code} })(); parts.push(...[r].flat().flatMap((x) => x instanceof Shape ? [x] : Object.values(x)).map((s) => s.translate(${x.toFixed(2)}, 0, ${z.toFixed(2)}))); }`; }).join('\n')}
return parts;
`;
const { meshes } = await buildProject(Project.fromScript(script));
writeFileSync(new URL('../public/og.png', import.meta.url), renderThumbnail(meshes, { width: 1200, height: 630, colorHex, supersample: 2 }));
writeFileSync(new URL('../public/hero.png', import.meta.url), renderThumbnail(meshes, { width: 900, height: 900, colorHex, supersample: 2 }));
console.log('wrote public/og.png and public/hero.png');
