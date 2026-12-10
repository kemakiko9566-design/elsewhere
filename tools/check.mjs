import { readdir, readFile, stat } from 'node:fs/promises';
import { resolve, dirname, extname, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Script } from 'node:vm';

const root=fileURLToPath(new URL('../',import.meta.url));
async function walk(directory) {
  const entries=await readdir(directory,{withFileTypes:true});
  return (await Promise.all(entries.map(entry => {
    const path=resolve(directory,entry.name);
    return entry.isDirectory() ? walk(path) : [path];
  }))).flat();
}
const files=[resolve(root,'index.html'),...(await Promise.all(['assets','examples','notes'].map(name=>walk(resolve(root,name))))).flat()];
const errors=[];
let pages=0,links=0,scripts=0;
const label=path=>relative(root,path).split(sep).join('/');
async function checkReference(file,reference) {
  if (/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(reference)) return;
  try {
    const url=new URL(reference,new URL(label(file),'https://check.invalid/elsewhere/'));
    if (!url.pathname.startsWith('/elsewhere/')) throw new Error('link escapes the Pages /elsewhere/ prefix');
    const targetPath=decodeURIComponent(url.pathname.slice('/elsewhere/'.length));
    let target=resolve(root,targetPath);
    if ((await stat(target)).isDirectory()) target=resolve(target,'index.html');
    await stat(target);
    if (url.hash && extname(target)==='.html') {
      const html=await readFile(target,'utf8'), anchor=decodeURIComponent(url.hash.slice(1));
      const ids=[...html.matchAll(/\bid\s*=\s*["']([^"']+)["']/g)].map(match=>match[1]);
      if (!ids.includes(anchor)) throw new Error(`missing anchor #${anchor}`);
    }
    links++;
  } catch (error) { errors.push(`${label(file)} → ${reference}: ${error.message}`); }
}
for (const file of files) {
  const source=await readFile(file,'utf8');
  if (extname(file)==='.html') {
    pages++;
    for (const match of source.matchAll(/\b(?:href|src|data-source)\s*=\s*["']([^"']+)["']/g)) await checkReference(file,match[1]);
    for (const match of source.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
      if (/\bsrc\s*=/.test(match[1]) || /\btype\s*=\s*["'](?:application\/ld\+json|application\/json)["']/.test(match[1])) continue;
      try { new Script(match[2],{filename:label(file)}); scripts++; }
      catch (error) { errors.push(`${label(file)}: ${error.message}`); }
    }
  } else if (extname(file)==='.js') {
    try { new Script(source,{filename:label(file)}); scripts++; }
    catch (error) { errors.push(`${label(file)}: ${error.message}`); }
  }
}
if (errors.length) { console.error(errors.join('\n')); process.exitCode=1; }
else console.log(`Passed: ${pages} pages, ${links} local references, ${scripts} scripts. Pages /elsewhere/ paths are valid.`);
