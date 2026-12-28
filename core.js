// Answer checking, scheduling and session planning. No page code in here.
const INTERVALS = [1, 3, 7, 14, 30, 60, 120, 240]; // days until the next review, by level
const PASS_SHARE = 0.85;  // share of a block to get right on a later day before the next block opens
const LEARN_TIMES = 3;    // correct recalls needed on the first day
const ACTIVE_SUBJECTS = 2; // subjects that can give new facts at the same time
const TURN = 2;           // blocks a subject gives before its place goes to the subject furthest behind
// Daily time, in minutes. Reviews, new facts and the backlog limit grow together, so more time never means a pile-up.
const TIMES = {
  10: { reviews: 24, fresh: 5, pause: 30, cap: 40 },
  20: { reviews: 48, fresh: 8, pause: 60, cap: 60 },
  30: { reviews: 72, fresh: 12, pause: 90, cap: 90 }
};

const Core = (() => {
  // ---- content ---- (site files, plus blocks and corrections made on the site)
  const FACTS = {}, BASE = {}, SITE = TRACKS.map(t => ({ t, blocks: [...t.blocks] }));
  const sig = f => { let h = 7; for (const c of f.a + '|' + f.q.join('|') + '|' + f.why) h = (h * 31 + c.charCodeAt(0)) | 0; return h; };
  const okPack = p => p && !p.del && p.track && Array.isArray(p.facts) && p.facts.length > 0 && p.facts.every(f => f && f.id && f.a && Array.isArray(f.q) && f.q.length);
  function setup(S) {
    TRACKS.length = 0;
    for (const x of SITE) { x.t.blocks = [...x.blocks]; TRACKS.push(x.t); }
    Object.entries(S.packs || {}).filter(([, p]) => okPack(p)).sort((a, b) => a[1].made - b[1].made).forEach(([id, p]) => {
      let t = TRACKS.find(x => x.id === p.track); if (!t) TRACKS.push(t = { id: p.track, name: p.trackName || p.track, blocks: [] });
      t.blocks.push({ id, name: p.name, mine: true, facts: p.facts.map(f => ({ alts: [], no: [], why: '', ...f })) });
    });
    for (const id in FACTS) delete FACTS[id];
    for (const t of TRACKS) for (const b of t.blocks) for (const f of b.facts) {
      BASE[f.id] ||= { ...f }; if (b.mine) BASE[f.id] = { ...f };
      Object.assign(f, BASE[f.id], { track: t.id, block: b.id, edited: false }); FACTS[f.id] = f;
      if (edit(S, f.id)) { const e = S.edits[f.id]; Object.assign(f, { a: e.a, alts: e.alts, q: e.q, why: e.why, edited: true }); }
    }
  }
  // A correction applies only while the site still has the text it corrected, so a later fixed file wins.
  const edit = (S, id) => { const e = S.edits?.[id]; return !!(e && !e.off && BASE[id] && e.sig === sig(BASE[id]) && e.a && Array.isArray(e.q) && e.q.length); };
  const limits = S => TIMES[S.settings.time?.v] || TIMES[10];
  const timeOf = S => TIMES[S.settings.time?.v] ? Number(S.settings.time.v) : 10;
  const modes = S => { const l = limits(S), secs = timeOf(S) * 60; return {
    full:   { name: 'Full session', secs, reviews: l.reviews, fresh: l.fresh },
    short:  { name: 'Short session', secs: 300, reviews: 10, fresh: 3 },
    review: { name: 'Reviews only', secs, reviews: l.cap, fresh: 0 }
  }; };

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
  const held = (S, id) => { const g = S.flags[id], f = FACTS[id]; return !!(g && f && !g.done && g.sig === sig(f)); };
  const dueList = (S, today) => Object.keys(S.cards).filter(id => factOf(S, id) && !held(S, id) && S.cards[id].due <= today)
    .sort((a, b) => S.cards[a].due < S.cards[b].due ? -1 : S.cards[a].due > S.cards[b].due ? 1 : S.cards[a].lv - S.cards[b].lv);

  function blockInfo(S, b) {
    const facts = b.facts.filter(f => !held(S, f.id)), learned = facts.filter(f => S.cards[f.id]).length, passed = facts.filter(f => S.cards[f.id]?.pass).length;
    return { learned, passed, total: facts.length, need: Math.ceil(facts.length * PASS_SHARE), started: !!S.blocks[b.id] || learned > 0, done: !!S.blocks[b.id]?.done };
  }
  // A pass is kept: forgetting a fact later brings back that fact, not the whole block.
  function markPassed(S, now) {
    let changed = false;
    for (const t of TRACKS) t.blocks.forEach((b, k) => {
      const i = blockInfo(S, b); if (i.done || !i.started || i.learned < i.total) return;
      if (i.passed < i.need && !t.blocks.slice(k + 1).some(x => blockInfo(S, x).started)) return;
      const old = S.blocks[b.id]; S.blocks[b.id] = { ...old, at: old?.at || old?.ts || now, ts: now, done: now }; changed = true;
    });
    return changed;
  }
  // The block a subject is on: 'ready' has facts to learn, 'waiting' still has to be passed.
  function trackInfo(S, t) {
    const done = t.blocks.filter(b => blockInfo(S, b).done).length;
    for (const b of t.blocks) {
      const i = blockInfo(S, b);
      if (i.learned < i.total) return { state: 'ready', block: b, info: i, done };
      if (!i.done && i.total) return { state: 'waiting', block: b, info: i, done };
    }
    return { state: 'done', done };
  }
  const ordered = S => { const o = S.settings.order?.v || [], at = t => { const i = o.indexOf(t.id); return i < 0 ? 99 : i; }; return TRACKS.map((t, i) => [t, at(t), i]).sort((a, b) => a[1] - b[1] || a[2] - b[2]).map(x => x[0]); };
  // Everything still open, in the order it gets a place. A subject keeps its place until it has given TURN blocks.
  // Then comes the one you asked for, then whichever has passed the smallest share of its blocks.
  const chosen = (S, t) => S.settings.next?.v === t.id && S.settings.next.n === trackInfo(S, t).done;
  function queue(S) {
    const rank = x => x.i.info.started && !x.i.info.done ? 0 : x.i.done % TURN ? 1 : chosen(S, x.t) ? 2 : 3;
    return ordered(S).map((t, k) => ({ t, k, i: trackInfo(S, t) })).filter(x => x.i.state !== 'done')
      .map(x => ({ ...x, r: rank(x), share: x.i.done / x.t.blocks.length }))
      .sort((a, b) => a.r - b.r || (a.r === 3 ? a.share - b.share : 0) || a.k - b.k).map(x => x.t);
  }
  const active = S => queue(S).slice(0, ACTIVE_SUBJECTS);
  const unlearned = S => Object.keys(FACTS).filter(id => !S.cards[id] && !held(S, id)).length;
  const freshFacts = (S, b) => b.facts.filter(f => !S.cards[f.id] && !held(S, f.id));
  const lastFresh = (S, t) => Math.max(0, ...t.blocks.flatMap(b => b.facts).map(f => S.cards[f.id]?.it || 0), ...t.blocks.map(b => S.blocks[b.id]?.at || S.blocks[b.id]?.ts || 0));

  function plan(S, mode, now) {
    const m = modes(S)[mode], lim = limits(S), today = dayKey(now), due = dueList(S, today), reviews = due.slice(0, m.reviews);
    const out = { mode, reviews, due: due.length, fresh: 0, block: null, pretest: false };
    if (!m.fresh || due.length > lim.pause) return out;
    const freshToday = Object.entries(S.cards).filter(([id, c]) => FACTS[id] && c.intro === today && !c.known).length;
    const ready = active(S).map(t => ({ t, i: trackInfo(S, t) })).filter(x => x.i.state === 'ready').sort((a, b) => lastFresh(S, a.t) - lastFresh(S, b.t))[0];
    if (!ready) return out;
    const pre = !S.blocks[ready.i.block.id], left = m.secs - reviews.length * 15 - (pre ? 120 : 0);
    const n = Math.min(m.fresh, lim.fresh - freshToday, Math.floor(left / 70), ready.i.info.total - ready.i.info.learned);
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

  // One fact per line: clue | answer | other answers, separated by commas | why. Tabs from a spreadsheet work too.
  // Lines with the same answer become extra clues for one fact.
  function parseLines(text) {
    const facts = [], bad = [];
    String(text).split(/\r?\n/).forEach((line, i) => {
      if (!line.trim()) return;
      const [q, a, alts, why] = line.split(line.includes('\t') ? '\t' : '|').map(x => x.trim());
      if (!q || !a) { bad.push(i + 1); return; }
      const more = (alts || '').split(',').map(x => x.trim()).filter(Boolean), same = facts.find(f => norm(f.a) === norm(a));
      if (same) { same.q.push(q); same.alts.push(...more.filter(x => !same.alts.includes(x))); same.why ||= why || ''; }
      else facts.push({ a, alts: more, q: [q], why: why || '' });
    });
    return { facts, bad };
  }

  return { BASE, setup, edit, limits, timeOf, modes, markPassed, queue, chosen, parseLines, FACTS, norm, matches, otherFact, dayKey, addDays, newCard, review, factOf, held, sig, ordered, active, unlearned, freshFacts, dueList, blockInfo, trackInfo, plan, minutes, learnQueue, shuffle, findBlock, merge };
})();
if (typeof module !== 'undefined') module.exports = { Core, INTERVALS };
