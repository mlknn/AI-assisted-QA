import { readdir, readFile, mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const check = process.argv.includes('--check');
const source = path.join(root, 'skills');
const target = path.join(root, '.cursor', 'skills');
let mismatches = 0;
const entries = (await readdir(source, { withFileTypes: true }))
  .filter((entry) => entry.isDirectory()).sort((a, b) => a.name.localeCompare(b.name));
for (const entry of entries) {
  const content = await readFile(path.join(source, entry.name, 'SKILL.md'), 'utf8');
  // Cursor gets portable discovery metadata; source-only optional fields are omitted.
  const match = content.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error(`Missing frontmatter: ${entry.name}`);
  const metadata = match[1].split('\n').filter((line) =>
    /^(name|description|disable-model-invocation):/.test(line)).join('\n');
  const expected = `---\n${metadata}\n---\n${match[2]}`;
  const destination = path.join(target, entry.name, 'SKILL.md');
  let actual;
  try { actual = await readFile(destination, 'utf8'); }
  catch (error) { if (error.code !== 'ENOENT') throw error; }
  if (actual !== expected) {
    if (check) { console.error(`Out of sync: ${entry.name}`); mismatches++; }
    else { await mkdir(path.dirname(destination), { recursive: true }); await writeFile(destination, expected); }
  }
}
let installed = [];
try { installed = await readdir(target, { withFileTypes: true }); }
catch (error) { if (error.code !== 'ENOENT') throw error; }
for (const entry of installed) {
  if (entry.isDirectory() && !entries.some((sourceEntry) => sourceEntry.name === entry.name)) {
    console.error(`Unmanaged Cursor skill preserved: ${entry.name}`);
    mismatches++;
  }
}
if (mismatches) process.exitCode = 1;
else console.log(`${check ? 'Verified' : 'Synchronized'} ${entries.length} Cursor skills.`);
