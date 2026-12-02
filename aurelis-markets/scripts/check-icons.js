const fs = require('fs');
const app = fs.readFileSync('js/app.js', 'utf8');
const html = fs.readFileSync('index.html', 'utf8');
const used = new Set([...app.matchAll(/icon\('([a-z0-9-]+)'/g)].map(m => m[1]));
const have = new Set([...html.matchAll(/id="i-([a-z0-9-]+)"/g)].map(m => m[1]));
const missing = [...used].filter(x => !have.has(x)).sort();
console.log('icons used', used.size, 'sprite', have.size);
console.log('missing:', missing.join(', ') || 'none');
