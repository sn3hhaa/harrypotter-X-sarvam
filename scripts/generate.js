// Submits ONE part to Seedance 2.5 on GMI Cloud (paid), polls until done, downloads output/part<N>.mp4.
// Usage:
//   node scripts/generate.js <1-4>                      dry run — prints what would be sent
//   node scripts/generate.js <1-4> --confirm            paid: submit and wait
//   node scripts/generate.js <1-4> --confirm --resume   re-attach to an already-submitted job (no new charge)
const fs = require('fs');
const path = require('path');
const { ROOT, api } = require('./gmi');

const part = Number(process.argv[2]);
const confirm = process.argv.includes('--confirm');
if (![1, 2, 3, 4].includes(part)) { console.error('usage: node scripts/generate.js <1-4> [--confirm] [--resume]'); process.exit(1); }

(async () => {
  const payloadFile = path.join(ROOT, 'payloads', `part${part}.json`);
  if (!fs.existsSync(payloadFile)) throw new Error(`missing ${path.relative(ROOT, payloadFile)} — run: node scripts/build.js ${part}`);
  const body = JSON.parse(fs.readFileSync(payloadFile, 'utf8'));
  const p = body.payload;
  console.log(`part ${part}: ${body.model}, ${p.duration}s, ${p.resolution}, ${p.ratio}, audio=${p.generate_audio}, refs=${p.reference_images.length}`);
  if (!confirm) { console.log('dry run — add --confirm to submit (paid)'); return; }

  const outDir = path.join(ROOT, 'output');
  fs.mkdirSync(outDir, { recursive: true });
  const reqFile = path.join(outDir, `part${part}.request.json`);
  let id;
  if (process.argv.includes('--resume') && fs.existsSync(reqFile)) {
    id = JSON.parse(fs.readFileSync(reqFile, 'utf8')).request_id;
    console.log(`resuming: request_id=${id}`);
  } else {
    const sub = await api('POST', '/requests', body);
    id = sub.request_id || sub.id;
    console.log(`submitted: request_id=${id}`);
    fs.writeFileSync(reqFile, JSON.stringify(sub, null, 2));
  }

  let netErrors = 0;
  for (;;) {
    await new Promise((r) => setTimeout(r, 15000));
    let st;
    try { st = await api('GET', `/requests/${id}`); netErrors = 0; } catch (e) {
      if (/HTTP 4/.test(e.message) || ++netErrors > 20) throw e;
      console.log(`network hiccup (${netErrors}), retrying`);
      continue;
    }
    console.log(`${new Date().toLocaleTimeString()} status=${st.status}`);
    if (st.status === 'success') {
      fs.writeFileSync(path.join(outDir, `part${part}.result.json`), JSON.stringify(st, null, 2));
      const o = st.outcome || {};
      const first = (o.media_urls || [])[0];
      const url = o.video_url || (typeof first === 'string' ? first : first && first.url);
      if (!url) throw new Error(`no video url — see output/part${part}.result.json`);
      const vid = await fetch(url);
      fs.writeFileSync(path.join(outDir, `part${part}.mp4`), Buffer.from(await vid.arrayBuffer()));
      console.log(`saved output/part${part}.mp4`);
      return;
    }
    if (['failed', 'cancelled'].includes(st.status)) {
      fs.writeFileSync(path.join(outDir, `part${part}.result.json`), JSON.stringify(st, null, 2));
      throw new Error(`request ${st.status} — see output/part${part}.result.json`);
    }
  }
})().catch((e) => { console.error(e.message); process.exit(1); });
