import { cp, mkdir, readdir, readFile, rm, stat, utimes } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { dirname, join, resolve } from 'node:path';

const execFileAsync = promisify(execFile);
const root = resolve(new URL('..', import.meta.url).pathname);
const output = join(root, 'dist', 'cyberpunk-theme.zip');
const staging = join(root, '.archive-staging');
const epoch = new Date('1980-01-01T00:00:00Z');
const included = [
  'or3.manifest.json', 'theme.ts', 'app.config.ts', 'icons.config.ts', 'styles.css',
  'styles/chat.ts', 'styles/dashboard.ts', 'styles/documents.ts', 'styles/sidebar.ts',
  'assets/cyberpunk.png', 'assets/cybersb2.png', 'assets/lightmode-cyberpunk-bg.png'
];

async function ensureFiles() {
  const missing = [];
  for (const rel of included) {
    try {
      const info = await stat(join(root, rel));
      if (!info.isFile()) missing.push(rel);
    } catch { missing.push(rel); }
  }
  if (missing.length) throw new Error(`Theme archive is missing: ${missing.join(', ')}`);
}

async function setStableTimes(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  for (const entry of entries) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) await setStableTimes(path);
    else await utimes(path, epoch, epoch);
  }
  await utimes(directory, epoch, epoch);
}

async function validateArchive() {
  const { stdout } = await execFileAsync('unzip', ['-Z1', output]);
  const actual = stdout.trim().split('\n').filter(Boolean).sort();
  const expected = [...included].sort();
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    throw new Error(`Archive entries differ from the reviewed manifest:\n${stdout}`);
  }
  const manifest = JSON.parse(await readFile(join(root, 'or3.manifest.json'), 'utf8'));
  if (manifest.kind !== 'theme' || manifest.id !== 'cyberpunk' || manifest.version !== '1.0.0') {
    throw new Error('or3.manifest.json does not describe the expected Cyberpunk theme.');
  }
  const digest = createHash('sha256').update(await readFile(output)).digest('hex');
  return { digest, entries: actual.length };
}

await ensureFiles();
if (process.argv.includes('--check-only')) {
  const result = await validateArchive();
  console.log(`Validated ${output} (${result.entries} entries, sha256:${result.digest})`);
  process.exit(0);
}

await rm(staging, { recursive: true, force: true });
await mkdir(dirname(output), { recursive: true });
await mkdir(staging, { recursive: true });
for (const rel of [...included].sort()) {
  const destination = join(staging, rel);
  await mkdir(dirname(destination), { recursive: true });
  await cp(join(root, rel), destination);
}
await setStableTimes(staging);
await rm(output, { force: true });
await execFileAsync('zip', ['-X', '-q', '-9', output, ...[...included].sort()], { cwd: staging });
const result = await validateArchive();
await rm(staging, { recursive: true, force: true });
console.log(`Wrote ${output} (${result.entries} entries, sha256:${result.digest})`);
