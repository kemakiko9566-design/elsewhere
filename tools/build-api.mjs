// 生成机器可读索引 api/index.json。用法：node tools/build-api.mjs
// 数据来源：index.html 首页卡片（published）、examples/ 与 notes/ 目录扫描。
// 首页没有卡片的案例自动标为 draft。勿手改生成的 JSON。
import { readdir, readFile, writeFile, mkdir, stat } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const BASE = 'https://kemakiko9566-design.github.io/elsewhere';
const exists = async p => { try { await stat(resolve(root, p)); return true; } catch { return false; } };
const strip = s => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

const index = await readFile(resolve(root, 'index.html'), 'utf8');
// 板块：<section ... id="x"><h2>名</h2>
const sections = [...index.matchAll(/<section class="section" id="([^"]+)"[^>]*>[\s\S]*?<h2[^>]*>([^<]+)<\/h2>/g)]
  .map(m => ({ id: m[1], title: strip(m[2]), url: `${BASE}/#${m[1]}` }));
// 首页卡片：封面图 + 标题 + 描述 + 案例链接
const cards = new Map();
for (const m of index.matchAll(/<a class="demo-art[^"]*" href="\.\/examples\/([^/]+)\/"[^>]*>\s*<img src="\.\/assets\/covers\/([^"]+)"/g)) {
  cards.set(m[1], { cover: `${BASE}/assets/covers/${m[2]}` });
}
for (const m of index.matchAll(/<h3>([^<]+)<\/h3>\s*<p>([\s\S]*?)<\/p>/g)) {
  const before = index.slice(0, m.index);
  const slug = [...before.matchAll(/href="\.\/examples\/([^/]+)\/"/g)].at(-1)?.[1];
  if (slug && cards.has(slug)) Object.assign(cards.get(slug), { title: strip(m[1]), description: strip(m[2]) });
}

const exampleDirs = (await readdir(resolve(root, 'examples'), { withFileTypes: true }))
  .filter(e => e.isDirectory()).map(e => e.name).sort();
const cases = [];
for (const slug of exampleDirs) {
  const published = cards.has(slug);
  const note = await exists(`notes/${slug}.html`);
  cases.push({
    slug,
    title: cards.get(slug)?.title ?? null,
    description: cards.get(slug)?.description ?? null,
    status: published ? 'published' : 'draft',
    url: `${BASE}/examples/${slug}/`,
    stage_url: `${BASE}/examples/${slug}/stage.html`,
    cover_url: published ? cards.get(slug).cover : null,
    note_url: note ? `${BASE}/notes/${slug}.html` : null,
  });
}
const noteFiles = (await readdir(resolve(root, 'notes'))).filter(f => f.endsWith('.html')).sort();
const notes = [];
for (const file of noteFiles) {
  const slug = file.replace(/\.html$/, '');
  const html = await readFile(resolve(root, 'notes', file), 'utf8');
  notes.push({
    slug,
    title: strip(html.match(/<h1>([\s\S]*?)<\/h1>/)?.[1] ?? slug),
    url: `${BASE}/notes/${file}`,
    case_slug: exampleDirs.includes(slug) ? slug : null,
  });
}
const api = {
  name: 'Elsewhere',
  base_url: BASE,
  generated_by: 'tools/build-api.mjs',
  sections, cases, notes,
};
await mkdir(resolve(root, 'api'), { recursive: true });
await writeFile(resolve(root, 'api/index.json'), JSON.stringify(api, null, 2) + '\n');
console.log(`api/index.json: ${sections.length} sections, ${cases.length} cases (${cases.filter(c => c.status === 'published').length} published), ${notes.length} notes`);
