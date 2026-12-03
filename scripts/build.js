// Builds the Seedance 2.5 request for one 15 s part from prompts/part<N>.txt.
// Reference images are attached in order: reference_images[0] = @image1, [1] = @image2, ...
// Usage: node scripts/build.js <1-4>      -> payloads/part<N>.json (git-ignored: contains asset URLs)
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const part = Number(process.argv[2]);

// @imageN order per part — one subject per image (see references/cutouts/).
const REFS = {
  1: ['harry_front', 'marv_front', 'sedan_hero', 'house_exterior_2', 'style_ref'],
  2: ['kevin_front', 'living_room', 'kevins_room', 'foyer_staircase', 'props_trio', 'harry_front', 'marv_front', 'style_ref'],
  3: ['harry_front', 'marv_front', 'foyer_staircase', 'props_trio', 'style_ref'],
  4: ['kevin_front', 'harry_front', 'marv_front', 'foyer_staircase', 'props_trio', 'style_ref'],
};
if (!REFS[part]) { console.error('usage: node scripts/build.js <1-4>'); process.exit(1); }

const urlFile = path.join(ROOT, 'references', 'cutouts', 'urls.json');
if (!fs.existsSync(urlFile)) { console.error('run `npm run upload` first (creates references/cutouts/urls.json)'); process.exit(1); }
const urls = JSON.parse(fs.readFileSync(urlFile, 'utf8'));
const missing = REFS[part].filter((f) => !urls[f]);
if (missing.length) { console.error(`not uploaded: ${missing.join(', ')}`); process.exit(1); }

const prompt = fs.readFileSync(path.join(ROOT, 'prompts', `part${part}.txt`), 'utf8').trim();
const body = {
  model: 'seedance-2-5-260628',
  payload: {
    prompt,
    duration: 15,
    resolution: '720p',
    ratio: '16:9',
    seed: 1225,
    watermark: false,
    generate_audio: true, // lip-synced dialogue + sound effects, no music
    web_search: false,
    reference_images: REFS[part].map((f) => urls[f]),
  },
};
fs.mkdirSync(path.join(ROOT, 'payloads'), { recursive: true });
const out = path.join(ROOT, 'payloads', `part${part}.json`);
fs.writeFileSync(out, JSON.stringify(body, null, 2));
REFS[part].forEach((f, i) => console.log(`@image${i + 1} = ${f}.png`));
console.log(`prompt: ${prompt.length} chars · wrote ${path.relative(ROOT, out)} · est. 15 s x $0.231 = $${(15 * 0.231).toFixed(2)}`);
