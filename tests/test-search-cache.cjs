// Run the real loader against successive manifests in one page session.
const fs = require('node:fs');
const assert = require('node:assert/strict');
const source = fs.readFileSync(require('node:path').join(__dirname, '../assets/js/search.js'), 'utf8');
const code = source.slice(source.indexOf('  async function loadIndex(){'), source.indexOf('  function highlight('));
let scope = 'title', input = { value: '' }, initialParams = new URLSearchParams();
const dialog = { dataset: { indexUrl: '/manifest.json' } };
const safeURL = value => value, normalize = value => value.toLowerCase();
const wordsFor = () => [], matches = () => true;
let generation = 0;
const dividedJSON = async path => [{ title: path === '/v0' ? 'Untitled' : 'Transforming Reciprocal Functions' }];
const fetch = async (path, options) => {
  assert.equal(options.cache, 'no-store');
  return { ok: true, json: async () => ({ version: 2, catalog: '/v' + generation }) };
};
const loadIndex = eval('(' + code.trim() + ')');
(async () => {
  assert.equal((await loadIndex())[0].title, 'Untitled');
  generation++;
  assert.equal((await loadIndex())[0].title, 'Transforming Reciprocal Functions');
  console.log('Passed: open search session adopts a regenerated index.');
})().catch(error => { console.error(error); process.exitCode = 1; });
