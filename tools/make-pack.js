// Lists every model and picture the game can download for offline play, with sizes and a
// fingerprint, into pack.json. Run it after adding or changing a file:  node tools/make-pack.js
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const root = path.join(__dirname, '..'), out = [];
for (const dir of ['models', 'assets', 'sounds']) {
  if (!fs.existsSync(path.join(root, dir))) continue;
  for (const name of fs.readdirSync(path.join(root, dir)).sort()) {
    if (name.startsWith('.') || /\.(txt|md)$/i.test(name)) continue;
    const buf = fs.readFileSync(path.join(root, dir, name));
    out.push([dir + '/' + name, buf.length, crypto.createHash('sha1').update(buf).digest('hex').slice(0, 10)]);
  }
}
fs.writeFileSync(path.join(root, 'pack.json'), JSON.stringify(out));
console.log(out.length + ' files, ' + Math.round(out.reduce((a, f) => a + f[1], 0) / 1048576) + ' MB');
