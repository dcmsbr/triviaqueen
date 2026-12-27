// Content checker. Run "node check.js" in this folder before uploading new content. The website never loads this file.
// It finds format mistakes, duplicates and clashes. It can't tell whether a fact is true.
const fs = require('fs'), vm = require('vm'), path = require('path');
const errors = [], notes = [], ctx = { CONTENT_PROBLEMS: [], TRACKS: [], CLUES: [] };
ctx.window = ctx; vm.createContext(ctx);
const read = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
vm.runInContext(read('blocks.js'), ctx);
vm.runInContext(read('boot.js').split('(() => {')[0], ctx);
for (const f of ctx.CONTENT_FILES) {
  try { vm.runInContext(read(f), ctx, { filename: f }); } catch (e) { errors.push(f + ': ' + e.message); }
}
for (const f of fs.readdirSync(__dirname)) if (/^content-.*\.js$/.test(f) && !ctx.CONTENT_FILES.includes(f)) errors.push(f + ' exists but isn’t listed in blocks.js');
vm.runInContext(read('clues.js') + read('core.js') + ';globalThis.Core = Core', ctx);
const { TRACKS, Core, CLUES } = ctx, all = [], ids = new Set(), n = Core.norm;
errors.push(...ctx.CONTENT_PROBLEMS);
const has = (text, name) => (' ' + n(text) + ' ').includes(' ' + n(name) + ' ');
for (const t of TRACKS) for (const b of t.blocks) {
  if (b.facts.length !== 12) notes.push(`${b.id} has ${b.facts.length} facts, not 12`);
  b.facts.forEach((f, i) => {
    const at = f.id || `${b.id} fact ${i + 1}`;
    if (ids.has(f.id)) errors.push(at + ': id used twice'); ids.add(f.id); all.push(f);
    if (!f.id?.startsWith(b.id + '-')) errors.push(at + ': id should start with ' + b.id + '-');
    for (const k of ['a', 'kind', 'why']) if (!f[k]) errors.push(`${at}: missing ${k}`);
    if (!Array.isArray(f.alts)) errors.push(at + ': alts must be a list');
    if (f.q?.length !== 3) errors.push(at + ': needs 3 clues');
    for (const q of f.q || []) {
      if (q.length > 135) notes.push(`${at}: long clue (${q.length} characters)`);
      for (const x of [f.a, ...(f.alts || [])]) if (n(x).length > 2 && has(q, x)) errors.push(`${at}: clue contains the accepted answer “${x}”: ${q}`);
    }
    if (f.pair) {
      const j = b.facts.findIndex(x => x.id === f.pair);
      if (j > i) errors.push(at + ': its pair comes later in the block');
      if (j >= 0 && i - j < 2) notes.push(at + ': very close to its pair');
      if (j >= 0 && Math.floor(i / 5) === Math.floor(j / 5)) notes.push(at + ': taught in the same session as its pair');
    }
  });
}
for (const f of all) {
  if (f.pair && !ids.has(f.pair)) errors.push(f.id + ': pair ' + f.pair + ' doesn’t exist');
  for (const x of [f.a, ...f.alts]) if (!Core.matches(x, f)) errors.push(`${f.id}: “${x}” isn’t accepted`);
  for (const x of f.no || []) if (Core.matches(x, f)) errors.push(`${f.id}: “${x}” is accepted but shouldn’t be`);
  for (const g of all) if (g !== f) {
    if (n(g.a) === n(f.a)) { if (f.id < g.id) errors.push(`${f.id} and ${g.id} have the same answer`); }
    else for (const x of [g.a, ...g.alts]) if (Core.matches(x, f)) errors.push(`${f.id} (${f.a}) also accepts “${x}”, which belongs to ${g.id}`);
  }
}
for (const c of CLUES) { if (!Core.matches(c.a, c)) errors.push(c.id + ': answer not accepted'); for (const g of c.give) if (!c.clue.includes(g)) errors.push(`${c.id}: “${g}” isn’t in the clue`); }
notes.forEach(x => console.log('note   ' + x)); errors.forEach(x => console.log('ERROR  ' + x));
console.log(`${all.length} facts in ${TRACKS.flatMap(t => t.blocks).length} blocks. ${errors.length ? errors.length + ' errors' : 'No errors'}.`);
process.exit(errors.length ? 1 : 0);
