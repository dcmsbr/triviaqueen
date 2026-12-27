// Answer checking, scheduling and session planning. No page code in here.
const INTERVALS = [1, 3, 7, 14, 30, 60, 120, 240]; // days until the next review, by level
const PASS_SHARE = 0.85;  // share of a block to get right on a later day before the next block opens
const NEW_PER_DAY = 5;
const LEARN_TIMES = 3;    // correct recalls needed on the first day
const ACTIVE_SUBJECTS = 2; // subjects that can give new facts at the same time
const MODES = {
  full:   { name: 'Full session', secs: 600, reviews: 24, fresh: 5 },
  short:  { name: 'Short session', secs: 300, reviews: 10, fresh: 3 },
  review: { name: 'Reviews only', secs: 600, reviews: 40, fresh: 0 }
};

const Core = (() => {
  const FACTS = {};
  TRACKS.forEach(t => t.blocks.forEach(b => b.facts.forEach(f => { FACTS[f.id] = { ...f, track: t.id, block: b.id }; })));

  // ---- answers ----
  const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/['’‘.]/g, '')
    .replace(/[^a-z0-9]+/g, ' ').trim().replace(/^(what|who|where) (is|are|was|were) /, '').replace(/^(the|a|an) (?=.)/, '');
  const squash = s => norm(s).replace(/ /g, '');
  function dist(a, b) {
    let p = [...Array(b.length + 1).keys()];
    for (let i = 1; i <= a.length; i++) {
      const c = [i];
      for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      p = c;
    }
    return p[b.length];
  }
  const names = f => [f.a, ...(f.alts || [])];
  const exact = (typed, f) => names(f).some(x => squash(x) === squash(typed));
  // Another fact whose name was typed exactly (e.g. Charlotte when the answer is Emily).
  const otherFact = (typed, f) => squash(typed) && !exact(typed, f) ? Object.values(FACTS).find(o => o.id !== f.id && exact(typed, o)) || null : null;
  function matches(typed, f) {
    const t = norm(typed), tc = squash(typed);
    if (!t) return false;
    if (exact(typed, f)) return true;
    if ((f.no || []).some(x => squash(x) === tc) || otherFact(typed, f)) return false;
    return names(f).some(x => {
      const a = norm(x), ac = squash(x), n = ac.length;
      if (n >= 4 && (' ' + t + ' ').includes(' ' + a + ' ')) return true;
      if (/\d/.test(ac)) return false;
      const d = dist(tc, ac);
      return d <= (n >= 12 ? 3 : n >= 8 ? 2 : n >= 5 ? 1 : 0) && (d < 2 || tc[0] === ac[0]);
    });
  }

  // ---- days ---- (local time; a day ends at 3 am so late sessions count for the evening before)
  const pad = n => String(n).padStart(2, '0');
  const fmt = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const dayKey = ts => { const d = new Date(ts); d.setHours(d.getHours() - 3); return fmt(d); };
  const addDays = (day, n) => { const [y, m, d] = day.split('-').map(Number); return fmt(new Date(y, m - 1, d + n)); };

  // ---- scheduling ----
  const newCard = (now, extra) => ({ lv: 0, due: addDays(dayKey(now), 1), intro: dayKey(now), it: now, n: 0, ok: 0, miss: 0, pass: false, ts: now, ...extra });
  function review(card, right, conf, now) {
    const today = dayKey(now), c = { ...card, n: card.n + 1, ts: now };
    if (right) {
      c.ok++; c.pass = true;
      if (conf !== 'blind') c.lv = Math.min(card.lv + 1, INTERVALS.length - 1); // a lucky guess repeats the same gap
      c.due = addDays(today, INTERVALS[c.lv]);
    } else {
      c.miss++; c.pass = false; c.lv = Math.max(0, card.lv - 2); c.due = addDays(today, 1);
    }
    return c;
  }

  const factOf = (S, id) => FACTS[id] || (S.custom[id] && !S.custom[id].del ? { id, ...S.custom[id], block: 'mine', track: 'mine' } : null);
  // A flagged fact is held back until its text on the site changes, or you say it's fine.
  const sig = f => { let h = 7; for (const c of f.a + '|' + f.q.join('|') + '|' + f.why) h = (h * 31 + c.charCodeAt(0)) | 0; return h; };
  const held = (S, id) => { const g = S.flags[id], f = FACTS[id]; return !!(g && f && !g.done && g.sig === sig(f)); };
  const dueList = (S, today) => Object.keys(S.cards).filter(id => factOf(S, id) && !held(S, id) && S.cards[id].due <= today)
    .sort((a, b) => S.cards[a].due < S.cards[b].due ? -1 : S.cards[a].due > S.cards[b].due ? 1 : S.cards[a].lv - S.cards[b].lv);

  function blockInfo(S, b) {
    const facts = b.facts.filter(f => !held(S, f.id)), learned = facts.filter(f => S.cards[f.id]).length, passed = facts.filter(f => S.cards[f.id]?.pass).length;
    return { learned, passed, total: facts.length, need: Math.ceil(facts.length * PASS_SHARE), started: !!S.blocks[b.id] || learned > 0 };
  }
  function trackInfo(S, t) {
    let open = true;
    for (const b of t.blocks) {
      const i = blockInfo(S, b);
      if (!open && !i.started) return { state: 'waiting', block: b };
      if (i.learned < i.total) return { state: 'ready', block: b, info: i };
      open = i.passed >= i.need;
    }
    return { state: open ? 'done' : 'waiting' };
  }
  const ordered = S => { const o = S.settings.order?.v || [], at = t => { const i = o.indexOf(t.id); return i < 0 ? 99 : i; }; return TRACKS.map((t, i) => [t, at(t), i]).sort((a, b) => a[1] - b[1] || a[2] - b[2]).map(x => x[0]); };
  // Two subjects at a time. A block you've begun is always finished before another subject takes its place.
  function active(S) {
    const open = ordered(S).map(t => ({ t, i: trackInfo(S, t) })).filter(x => x.i.state !== 'done');
    const begun = open.filter(x => x.i.state === 'ready' && x.i.info.started);
    return [...begun, ...open.filter(x => !begun.includes(x))].slice(0, ACTIVE_SUBJECTS).map(x => x.t);
  }
  const unlearned = S => Object.keys(FACTS).filter(id => !S.cards[id] && !held(S, id)).length;
  const freshFacts = (S, b) => b.facts.filter(f => !S.cards[f.id] && !held(S, f.id));
  const lastFresh = (S, t) => Math.max(0, ...t.blocks.flatMap(b => b.facts).map(f => S.cards[f.id]?.it || 0), ...t.blocks.map(b => S.blocks[b.id]?.ts || 0));

  function plan(S, mode, now) {
    const m = MODES[mode], today = dayKey(now), due = dueList(S, today), reviews = due.slice(0, m.reviews);
    const out = { mode, reviews, due: due.length, fresh: 0, block: null, pretest: false };
    if (!m.fresh || due.length > 30) return out;
    const freshToday = Object.entries(S.cards).filter(([id, c]) => FACTS[id] && c.intro === today && !c.known).length;
    const ready = active(S).map(t => ({ t, i: trackInfo(S, t) })).filter(x => x.i.state === 'ready').sort((a, b) => lastFresh(S, a.t) - lastFresh(S, b.t))[0];
    if (!ready) return out;
    const pre = !S.blocks[ready.i.block.id], left = m.secs - reviews.length * 15 - (pre ? 120 : 0);
    const n = Math.min(m.fresh, NEW_PER_DAY - freshToday, Math.floor(left / 70), ready.i.info.total - ready.i.info.learned);
    if (n < 1) return out;
    return { ...out, fresh: n, block: ready.i.block.id, pretest: pre };
  }
  const minutes = p => Math.max(1, Math.round((p.reviews.length * 15 + p.fresh * 70 + (p.pretest ? 120 : 0)) / 60));

  // Order for new facts: teach two, recall both, then teach one and recall it plus an earlier one.
  function learnQueue(ids) {
    const q = [], T = id => q.push({ t: 'teach', id }), A = id => q.push({ t: 'ask', id, k: 'learn' });
    ids.forEach((id, i) => {
      T(id);
      if (i === 0 && ids.length > 1) return;
      if (i === 1) { A(ids[0]); A(id); return; }
      A(id); if (i > 1) A(ids[i - 2]);
    });
    return q;
  }
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  const findBlock = id => TRACKS.flatMap(t => t.blocks).find(b => b.id === id);
  // Newest copy of each item wins, so two devices can both be used.
  function merge(mine, theirs) { let changed = false; for (const k in theirs) if (!mine[k] || (theirs[k].ts || 0) > (mine[k].ts || 0)) { mine[k] = theirs[k]; changed = true; } return changed; }

  return { FACTS, norm, matches, otherFact, dayKey, addDays, newCard, review, factOf, held, sig, ordered, active, unlearned, freshFacts, dueList, blockInfo, trackInfo, plan, minutes, learnQueue, shuffle, findBlock, merge };
})();
if (typeof module !== 'undefined') module.exports = { Core, INTERVALS };
