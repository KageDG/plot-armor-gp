// Builds everything into site/: the arcade as the start page and each game in its own folder.
//   node scripts/build-site.mjs          all games
//   node scripts/build-site.mjs kontur   only this one (plus the arcade)
import { execSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { GAMES } from '../launcher/games.js';
const root = new URL('..', import.meta.url).pathname, out = root + 'site/', only = process.argv.slice(2), SKIP = /(^|\/)(README\.md|\.DS_Store|blender|docs|lab\.html)$/;
if (!only.length) rmSync(out, { recursive: true, force: true }); mkdirSync(out, { recursive: true });
cpSync(root + 'launcher', out, { recursive: true });
for (const { id, title } of GAMES) {
  if (only.length && !only.includes(id)) continue;
  const dir = `${root}games/${id}/`, pkg = existsSync(dir + 'package.json') && JSON.parse(readFileSync(dir + 'package.json', 'utf8')), run = c => execSync(c, { cwd: dir, stdio: 'inherit' });
  if (pkg) { // needs a build step
    if (!existsSync(dir + 'node_modules')) run('npm ci'); if (pkg.scripts.test && process.env.CI) run('npm test'); run(`npm run ${pkg.scripts['build:pages'] ? 'build:pages' : 'build'}`); cpSync(dir + 'dist', out + id, { recursive: true });
  } else cpSync(dir, out + id, { recursive: true, filter: f => !SKIP.test(f) });
  if (!existsSync(`${out}${id}/index.html`)) throw new Error(`${title}: no index.html`); console.log('✓', title);
}
writeFileSync(out + '.nojekyll', ''); console.log('Site ready in site/');
