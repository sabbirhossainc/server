// Splits flexfastphysio/db.json (vendored snapshot of
// sabbirhossainc/flexfastphysio-server) into one static JSON file per
// top-level key under flexfastphysio/, served as-is (nested JSON preserved).
// Run: npm run sync-flexfastphysio
const fs = require('fs');
const path = require('path');

const DIR = path.join(__dirname, '..', 'flexfastphysio');
const SOURCE = path.join(DIR, 'db.json');
const EXPECTED = {
  global: 'object', // singleton object, not an array
  physioblogs: 'array',
  faqs: 'array',
};

function fail(msg) {
  console.error('sync-flexfastphysio: ' + msg);
  process.exit(1);
}

let db;
try {
  db = JSON.parse(fs.readFileSync(SOURCE, 'utf8'));
} catch (e) {
  fail(`flexfastphysio/db.json: invalid JSON — ${e.message}`);
}

for (const key of Object.keys(db)) {
  if (!(key in EXPECTED)) fail(`unexpected top-level key "${key}" in db.json`);
}
for (const [key, kind] of Object.entries(EXPECTED)) {
  if (!(key in db)) fail(`missing top-level key "${key}" in db.json`);
  const isArray = Array.isArray(db[key]);
  if (kind === 'array' && !isArray) fail(`"${key}" must be an array`);
  if (kind === 'object' && (isArray || db[key] === null || typeof db[key] !== 'object')) {
    fail(`"${key}" must be an object`);
  }
  const out = path.join(DIR, `${key}.json`);
  fs.writeFileSync(out, JSON.stringify(db[key], null, 2) + '\n', 'utf8');
  console.log(`${key}.json written (${isArray ? db[key].length + ' records' : Object.keys(db[key]).length + ' keys'})`);
}
