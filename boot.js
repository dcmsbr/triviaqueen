// Loads the content files listed in blocks.js, then the site. A broken or missing content file is skipped and reported.
window.TRACKS = []; window.CLUES = []; window.CLUE_TYPES = []; window.TESTS = []; window.CONTENT_PROBLEMS = [];
let added = 0;
// Every content file calls ADD once. Several files can add blocks to the same subject.
function ADD(t) {
  const have = TRACKS.find(x => x.id === t.track), known = new Set(TRACKS.flatMap(x => x.blocks.map(b => b.id)));
  const blocks = t.blocks.filter(b => { if (known.has(b.id)) { CONTENT_PROBLEMS.push('Block ' + b.id + ' is listed twice; the second copy was skipped.'); return false; } return true; });
  if (have) have.blocks.push(...blocks); else TRACKS.push({ id: t.track, name: t.name, blocks });
  added++;
}
(() => {
  const list = window.CONTENT_FILES || [];
  if (!list.length) CONTENT_PROBLEMS.push('blocks.js is missing or has a mistake in it, so no facts could be loaded.');
  let seen = 0;
  const load = (src, content) => {
    const s = document.createElement('script'); s.src = src; s.async = false;
    if (content) {
      s.onload = () => { if (added === seen) CONTENT_PROBLEMS.push(src + ' has a mistake in it and was skipped.'); seen = added; };
      s.onerror = () => CONTENT_PROBLEMS.push(src + ' is listed in blocks.js but isn’t on the site.');
    }
    document.body.append(s);
  };
  list.forEach(f => load(f, true));
  ['clues.js', 'tests.js', 'core.js', 'app.js'].forEach(f => load(f + '?v=2')); // raise this number (and the two in index.html) when these files change, so browsers fetch them together
})();
