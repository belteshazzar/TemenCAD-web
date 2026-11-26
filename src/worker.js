/**
 * The real TemenCAD engine, for the live demo: the TemenCAD core (one wasm module, fonts included) and
 * the runner from the app package.
 * Same protocol as the app's worker: { type: 'run', id, files } -> { type: 'result' | 'error' }.
 */
import coreWasmUrl from 'temencad/core/wasm/dist/temencore.wasm?url';
import { initCore, runScriptCore } from 'temencad/src/core-runner.js';

const queue = [];
let ready = false;
self.onmessage = (e) => { if (ready) handle(e.data); else queue.push(e.data); };

initCore({ locateFile: () => coreWasmUrl })
  .then(() => { ready = true; self.postMessage({ type: 'ready' }); for (const m of queue.splice(0)) handle(m); })
  .catch((err) => self.postMessage({ type: 'error', id: null, message: `Engine failed to load: ${err?.message ?? err}` }));

async function handle({ type, id, files }) {
  if (type !== 'run') return;
  try {
    const { meshes, tris, ms } = await runScriptCore(files, () => {});
    self.postMessage({ type: 'result', id, meshes, tris, ms }, meshes.flatMap((m) => [m.positions.buffer, m.indices.buffer]));
  } catch (err) {
    self.postMessage({ type: 'error', id, message: err.message ?? String(err) });
  }
}
