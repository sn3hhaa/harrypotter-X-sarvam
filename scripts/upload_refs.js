// Uploads every PNG in references/cutouts to GMI storage via the Upload API
// and records the public URLs in references/cutouts/urls.json (skips files already uploaded).
// Usage: node scripts/upload_refs.js
const fs = require('fs');
const path = require('path');
const { ROOT, api } = require('./gmi');

(async () => {
  const dir = path.join(ROOT, 'references', 'cutouts');
  const urlFile = path.join(dir, 'urls.json');
  const urls = fs.existsSync(urlFile) ? JSON.parse(fs.readFileSync(urlFile, 'utf8')) : {};
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.png'));
  for (const f of files) {
    const name = path.basename(f, '.png');
    if (urls[name]) { console.log(`skip  ${name}`); continue; }
    const { upload_url, public_url } = await api('POST', '/upload-url', { file_type: 'png' });
    const put = await fetch(upload_url, {
      method: 'PUT', headers: { 'Content-Type': 'image/png' }, body: fs.readFileSync(path.join(dir, f)),
    });
    if (!put.ok) throw new Error(`upload ${f} failed: HTTP ${put.status}`);
    urls[name] = public_url;
    fs.writeFileSync(urlFile, JSON.stringify(urls, null, 2));
    console.log(`ok    ${name}`);
  }
  console.log(`\n${Object.keys(urls).length} URLs saved to references/cutouts/urls.json`);
})().catch((e) => { console.error(e.message); process.exit(1); });
