// The page itself: screens, sessions and saving.
{
const KEY = 'trivia-trainer', MAPS = ['cards', 'custom', 'blocks', 'clues', 'settings', 'flags', 'edits', 'packs', 'tests'];
const $main = document.getElementById('main'), $nav = document.getElementById('nav');
const h = (tag, props, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) e[k] = v; else if (k === 'class') e.className = v; else e.setAttribute(k, v === true ? '' : v);
  }
  e.append(...kids.flat(9).filter(x => x != null && x !== false && x !== '')); return e;
};
const btn = (text, onclick, cls, more) => h('button', { type: 'button', onclick, class: cls, ...more }, text);
const plural = (n, one, many) => n + ' ' + (n === 1 ? one : many || one + 's');
const rid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

// ---------- saving ----------
const blank = () => ({ v: 1, backup: 0, cards: {}, custom: {}, blocks: {}, clues: {}, settings: {}, flags: {}, edits: {}, packs: {}, tests: {}, log: {}, sess: null });
let S = blank(), storageOK = true, page = 'today', fog = null;
const read = k => { try { return { ...blank(), ...JSON.parse(localStorage.getItem(k)) }; } catch (e) { return blank(); } };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); storageOK = true; } catch (e) { storageOK = false; } };
S = read(KEY);
// Rebuild the content after anything that can change it, then record blocks that are passed.
function refresh() { Core.setup(S); if (Core.markPassed(S, Date.now())) save(); }
refresh();
function put(map, id, val) { S[map][id] = val; save(); }
function logIt(e) { const ts = Date.now(); S.log[rid('l')] = { ts, d: Core.dayKey(ts), ...e }; save(); }

// ---------- pages ----------
let live = false; // true while a session or worked clue is on screen
const PAGES = { today: ['Today', todayPage], progress: ['Progress', progressPage], clues: ['Clues', cluesPage], misses: ['Add', missesPage], data: ['Data', dataPage] };
function screen(...kids) { $main.replaceChildren(...kids.flat(9).filter(Boolean)); scrollTo(0, 0); }
function show(p) {
  live = false; page = p; $nav.hidden = false; $nav.style.display = '';
  $nav.replaceChildren(...Object.entries(PAGES).map(([k, [name]]) => btn(name, () => show(k), '', { 'aria-current': k === p ? 'page' : null })));
  screen(PAGES[p][1]());
}
function stage(...kids) { live = true; $nav.style.display = 'none'; screen(...kids); }

function cells(b) {
  return h('div', { class: 'cells', 'aria-hidden': 'true' }, b.facts.map(f => {
    const c = S.cards[f.id], e = h('i', { class: (c ? 'l' : '') + (Core.held(S, f.id) ? ' h' : '') });
    if (c) e.style.setProperty('--f', Math.min(100, (c.lv + (c.pass ? 1 : 0.6)) * 25) + '%');
    return e;
  }));
}
function blockLine(t, b, short) {
  const i = Core.blockInfo(S, b), ti = Core.trackInfo(S, t);
  const text = ti.block && ti.block !== b && t.blocks.indexOf(b) > t.blocks.indexOf(ti.block) && !i.started ? 'Opens when you pass the block before it'
    : !i.started ? 'Not started'
    : i.learned < i.total ? `${i.learned} of ${i.total} learned`
    : i.done ? `Passed: ${i.passed} of ${i.total} right at the last review`
    : `${i.passed} remembered on a later day (${i.need} needed to pass)`;
  return h('div', { class: 'blk' }, h('b', null, short ? b.name : `${t.name}: ${b.name}`), cells(b), h('span', { class: 'small' }, text));
}
const currentBlock = t => Core.trackInfo(S, t).block || t.blocks[t.blocks.length - 1];

function todayPage() {
  const now = Date.now(), today = Core.dayKey(now), plans = {}; const modes = Core.modes(S), lim = Core.limits(S); for (const m in modes) plans[m] = Core.plan(S, m, now);
  const saved = S.sess && S.sess.day === today && S.sess.q.length ? S.sess : null;
  const on = Core.active(S), left = Core.unlearned(S), later = Core.queue(S).slice(on.length);
  const due = plans.review.due, block = plans.full.block && Core.findBlock(plans.full.block);
  const say = p => [p.reviews.length && plural(p.reviews.length, 'review'), p.pretest && 'short pretest', p.fresh && plural(p.fresh, 'new fact')].filter(Boolean).join(', ');
  const pick = fog === 'foggy' ? 'review' : 'full';
  const modeBtn = m => { const p = plans[m], s = say(p); return btn([modes[m].name, h('span', null, s ? `${s} (about ${Core.minutes(p)} min)` : 'Nothing due')], () => begin(m), m === pick && s ? 'main' : '', { disabled: !s, id: 'go-' + m }); };
  const nothing = !say(plans.full) && !due;
  const next = Object.keys(S.cards).filter(id => Core.factOf(S, id)).map(id => S.cards[id].due).sort()[0];
  return [
    h('h1', null, saved ? 'Pick up where you left off' : nothing ? 'You’re done for today' : due ? plural(due, 'fact') + ' to review' : 'Ready for something new'),
    !storageOK && h('p', { class: 'miss' }, 'This browser isn’t letting the site save. Check that you’re not in a private window.'),
    saved && h('div', { class: 'pick' }, btn('Continue session', () => step(), 'main'), btn('Drop it and start fresh', () => { S.sess = null; save(); show('today'); })),
    !saved && nothing && h('p', null, next ? `Your next reviews are due ${when(next, today)}. Stopping here is part of the plan: the gap is what makes facts stick.` : 'Nothing is due.'),
    !saved && !nothing && [
      h('p', { id: 'fogq' }, 'How clear is your head?'),
      h('div', { class: 'row', role: 'group', 'aria-labelledby': 'fogq' }, [['foggy', 'Foggy'], ['ok', 'OK'], ['clear', 'Clear']].map(([k, t]) => btn(t, () => { fog = k; show('today'); }, '', { 'aria-pressed': String(fog === k) }))),
      fog === 'foggy' && h('p', { class: 'small' }, due ? 'Reviews only is enough today. No new facts.' : 'Nothing is due, so skipping today costs you nothing.'),
      h('div', { class: 'pick' }, modeBtn('full'), modeBtn('short'), modeBtn('review')),
      due > lim.pause && h('p', { class: 'small' }, `New facts are paused until you’re back to ${lim.pause} reviews or fewer.`),
      !block && due <= lim.pause && h('p', { class: 'small' }, newPauseReason(today))
    ],
    CONTENT_PROBLEMS.length > 0 && h('div', { class: 'box' }, h('b', { class: 'miss' }, 'Some content didn’t load'), CONTENT_PROBLEMS.map(p => h('p', { class: 'small' }, p)), h('p', { class: 'small' }, 'Your progress is safe.')),
    left > 0 && left <= 24 && h('p', { class: 'small' }, `Only ${plural(left, 'new fact')} left on the site. Upload the next pack, or write a block yourself under Add.`),
    on.length > 0 && h('h2', null, 'Where you are'),
    on.map(t => blockLine(t, currentBlock(t))),
    later.length > 0 && h('p', { class: 'small' }, `Next in line: ${later.slice(0, 2).map(t => t.name).join(', then ')}. You can pick another under Progress.`),
    h('p', { class: 'small' }, 'Each square is one fact. It fills up as you remember it across longer gaps.'),
    backupLine()
  ];
}
function newPauseReason(today) {
  const n = Object.entries(S.cards).filter(([id, c]) => Core.FACTS[id] && c.intro === today && !c.known).length;
  const max = Core.limits(S).fresh; if (n >= max) return `You’ve learned today’s ${max} new facts. More open up tomorrow.`;
  const states = Core.active(S).map(t => Core.trackInfo(S, t).state);
  if (!Core.unlearned(S)) return 'You’ve learned every fact on the site. Upload the next pack, or write a block yourself under Add.';
  if (states.includes('ready')) return '';
  return 'No new facts yet: the next block opens when you remember most of the current one on a later day.';
}
const when = (day, today) => day <= today ? 'today' : day === Core.addDays(today, 1) ? 'tomorrow' : 'on ' + new Date(day + 'T12:00').toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });

// ---------- session ----------
function begin(mode) {
  const p = Core.plan(S, mode, Date.now());
  const q = Core.shuffle(p.reviews).map(id => ({ t: 'ask', id, k: 'review' }));
  if (p.pretest) { q.push({ t: 'intro', block: p.block }); Core.freshFacts(S, Core.findBlock(p.block)).forEach(f => q.push({ t: 'ask', id: f.id, k: 'pre' })); q.push({ t: 'predone', block: p.block }); }
  if (p.fresh) q.push({ t: 'build', block: p.block, n: p.fresh });
  S.sess = { day: Core.dayKey(Date.now()), mode, fog, q, got: {}, tries: {}, used: 0, offered: false, rev: [0, 0], pre: [0, 0], learned: [], missed: [] };
  save(); step();
}
function step() {
  const s = S.sess, it = s?.q[0];
  if (!s) return show('today');
  if (!it) return finish();
  if (it.block && !Core.findBlock(it.block)) { s.q.shift(); return step(); } // the block was deleted
  if (it.t === 'build') {
    s.q.shift();
    const ids = Core.freshFacts(S, Core.findBlock(it.block)).slice(0, it.n).map(f => f.id);
    s.q.push(...Core.learnQueue(ids)); save(); return step();
  }
  if (it.t === 'predone') { s.q.shift(); put('blocks', it.block, { ts: Date.now(), at: Date.now() }); return step(); }
  if (!s.offered && s.used >= Core.modes(S)[s.mode].secs) return timeUp();
  if (it.t === 'intro') return introScreen(it);
  // Skip facts that were deleted, or already reviewed today on another device.
  if (!Core.factOf(S, it.id) || Core.held(S, it.id) || (it.k === 'review' && S.cards[it.id].due > Core.dayKey(Date.now()))) { s.q.shift(); return step(); }
  return it.t === 'teach' ? teach(it) : ask(it);
}
const spend = t0 => { S.sess.used += Math.min(120, Math.round((Date.now() - t0) / 1000)); };
function head(label) {
  const left = S.sess.q.filter(x => x.t === 'ask').length;
  return h('div', { class: 'top' }, h('span', null, label + (left > 1 ? ` (${left} to go)` : '')), btn('Pause', () => show('today')));
}
function introScreen(it) {
  const b = Core.findBlock(it.block);
  stage(h('h1', { tabindex: -1 }, 'New block: ' + b.name),
    h('p', null, `First, a quick pretest of ${plural(b.facts.length, 'clue')}. Anything you already know skips the lesson and comes back as a review in 3 days.`),
    h('p', null, 'Missing them is fine. Trying first makes the answer easier to learn.'),
    btn('Start', () => { S.sess.q.shift(); save(); step(); }, 'main wide', { id: 'next' }));
  document.getElementById('next').focus();
}
function versus(f) {
  const o = f.pair && Core.FACTS[f.pair]; if (!o || !S.cards[o.id]) return null;
  return h('div', { class: 'box' }, h('p', { class: 'small' }, 'Easy to mix up'), h('div', { class: 'vs' }, [f, o].map(x => h('div', null, h('b', null, x.a), h('p', null, x.q[0])))));
}
function teach(it) {
  const f = Core.factOf(S, it.id), t0 = Date.now();
  stage(head('New fact'), h('p', { class: 'clue' }, f.q[0]), h('p', { class: 'ans' }, f.a), h('p', null, f.why), versus(f),
    btn('Got it', () => { spend(t0); S.sess.q.shift(); save(); step(); }, 'main wide', { id: 'next' }), flagLink(f, () => teach(it)));
  document.getElementById('next').focus();
}
const LABEL = { review: 'Review', pre: 'Pretest', learn: 'Recall', retry: 'Second try' };
function clueFor(f, it) {
  const n = it.k === 'learn' ? S.sess.got[f.id] || 0 : it.k === 'pre' ? 0 : (S.cards[f.id]?.n || 0) + (it.k === 'retry' ? 0 : 1);
  return f.q[n % f.q.length];
}
function answerForm(onAnswer, opts) {
  let nudged = !opts.nudge;
  const input = h('input', { id: 'typed', type: 'text', 'aria-label': 'Your answer', placeholder: 'Type your answer', autocomplete: 'off', autocorrect: 'off', autocapitalize: 'off', spellcheck: 'false', enterkeyhint: 'done' });
  const hint = h('p', { class: 'small', id: 'hint', role: 'status' }, 'How sure are you? Tapping one submits your answer.');
  const send = conf => {
    const typed = input.value.trim();
    if (conf === 'none') { if (!nudged && !typed) { nudged = true; hint.textContent = (opts.nudge === true ? '' : `It wants ${opts.nudge}. `) + 'Any guess counts, even a wild one.'; input.focus(); return; } return onAnswer('', 'none', opts.nudge && nudged); }
    if (!typed) { hint.textContent = 'Type an answer first, or tap No idea.'; input.focus(); return; }
    onAnswer(typed, conf, !!opts.nudge && nudged);
  };
  const sure = btn('Sure', () => send('sure'), '', { 'data-c': 'sure' });
  input.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); sure.focus(); } };
  return { input, el: h('div', null, input, hint, h('div', { class: 'row' }, sure, btn('Educated guess', () => send('educated'), '', { 'data-c': 'educated' }), btn('Blind guess', () => send('blind'), '', { 'data-c': 'blind' })), btn('No idea', () => send('none'), 'wide', { 'data-c': 'none' })) };
}
function ask(it) {
  const f = Core.factOf(S, it.id), clue = clueFor(f, it), t0 = Date.now();
  const form = answerForm((typed, conf, hinted) => {
    const secs = Math.min(120, Math.round((Date.now() - t0) / 1000));
    reveal(it, f, clue, { typed, conf, hinted, secs, right: conf !== 'none' && Core.matches(typed, f), auto: null }, t0);
  }, { nudge: it.k === 'pre' ? false : f.kind || true });
  stage(head(LABEL[it.k]), h('p', { class: 'clue' }, clue), form.el);
  form.input.focus();
}
function reveal(it, f, clue, r, t0) {
  if (r.auto === null) r.auto = r.right;
  const other = !r.right && r.typed ? Core.otherFact(r.typed, f) : null, pre = it.k === 'pre';
  stage(head(LABEL[it.k]), h('p', { class: 'clue' }, clue),
    h('b', { class: r.right ? '' : 'miss', role: 'status' }, r.right ? 'Right' : pre ? 'Not yet. This one is in your lessons.' : 'Not this time'),
    h('p', { class: 'ans' }, f.a),
    r.typed && Core.norm(r.typed) !== Core.norm(f.a) && h('p', null, 'You typed: ' + r.typed),
    !pre && f.why && h('p', null, f.why),
    !pre && other && h('div', { class: 'box' }, h('b', null, other.a), h('p', null, other.q[0])),
    btn('Next', () => commit(it, f, r, t0), 'main wide', { id: 'next' }),
    r.typed && h('p', null, btn(r.right ? 'Mark as wrong' : 'I was right, count it', () => { r.right = !r.right; reveal(it, f, clue, r, t0); })), flagLink(f, () => reveal(it, f, clue, r, t0)));
  document.getElementById('next').focus();
}
// Report a mistake in a fact. It stops being asked until the fact changes on the site.
const flagLink = (f, back) => Core.FACTS[f.id] && h('p', null, btn('Something’s wrong with this fact', () => flagScreen(f, back), 'link'));
function flagScreen(f, back) {
  const note = h('textarea', { id: 'f-note' });
  stage(h('h1', { tabindex: -1 }, 'What’s wrong?'), h('p', null, h('b', null, f.a), ': ' + f.q[0]),
    h('p', null, 'If you know the right version, correct it here.'), h('div', { class: 'wrap' }, btn('Correct it now', () => editScreen(f, back, step), 'main', { id: 'next' })),
    h('p', null, 'If you’re not sure, report it. You won’t be asked it again until it’s corrected.'),
    h('label', { for: 'f-note' }, 'Note (optional)'), note,
    h('div', { class: 'wrap' }, btn('Report and skip', () => {
      put('flags', f.id, { ts: Date.now(), sig: Core.sig(Core.FACTS[f.id]), note: note.value.trim(), done: false });
      drop(f.id); step();
    }), btn('Go back', back)));
  document.getElementById('next').focus();
}
const drop = id => { if (S.sess) { S.sess.q = S.sess.q.filter(x => x.id !== id); save(); } };
const field = (id, label, tag, v, more) => { const e = h(tag, { id, autocomplete: 'off', ...more }); e.value = v; return [h('label', { for: id }, label), e]; };
const get = id => document.getElementById(id).value.trim(), listOf = x => x.split(',').map(y => y.trim()).filter(Boolean);
// Your version replaces the site's text. If a later upload changes that fact, the upload wins.
function editScreen(f, back, after) {
  const msg = h('p', { role: 'status', id: 'e-msg' }), base = Core.BASE[f.id];
  const submit = e => {
    e.preventDefault(); const q = f.q.map((_, i) => get('e-q' + i)).filter(Boolean), a = get('e-a');
    if (!q.length || !a) { msg.textContent = 'It needs at least one clue and an answer.'; return; }
    const now = Date.now(), g = S.flags[f.id];
    put('edits', f.id, { ts: now, sig: Core.sig(base), a, alts: listOf(get('e-alts')), q, why: get('e-why') });
    if (g && !g.done) put('flags', f.id, { ...g, done: true, ts: now });
    refresh(); drop(f.id); after();
  };
  stage(h('h1', { tabindex: -1 }, 'Correct this fact'), h('p', null, 'Your results for it are kept. Check a source before you change it.'),
    h('form', { onsubmit: submit }, f.q.map((q, i) => field('e-q' + i, f.q.length > 1 ? 'Clue ' + (i + 1) : 'Clue', 'textarea', q)), field('e-a', 'Answer', 'input', f.a), field('e-alts', 'Other answers to accept, separated by commas', 'input', f.alts.join(', ')), field('e-why', 'Explanation', 'textarea', f.why || ''), msg,
      h('div', { class: 'wrap' }, h('button', { class: 'main', type: 'submit' }, 'Save correction'), btn('Cancel', back))));
  document.getElementById('e-q0').focus();
}
function commit(it, f, r, t0) {
  const s = S.sess, id = f.id, now = Date.now(); if (!s || s.q[0] !== it) return step();
  spend(t0); s.q.shift();
  const insert = (gap, k) => s.q.splice(Math.min(gap, s.q.length), 0, { t: 'ask', id, k });
  if (it.k === 'review') {
    s.rev[1]++; if (r.right) s.rev[0]++; else { s.missed.push(id); insert(4, 'retry'); }
    put('cards', id, Core.review(S.cards[id], r.right, r.conf, now));
  } else if (it.k === 'pre') {
    s.pre[1]++;
    if (r.right && r.conf !== 'blind') { s.pre[0]++; put('cards', id, Core.newCard(now, { known: true, pass: true, lv: 1, n: 1, ok: 1, due: Core.addDays(Core.dayKey(now), 3) })); }
  } else if (it.k === 'retry') {
    s.tries[id] = (s.tries[id] || 0) + 1; if (!r.right && s.tries[id] < 3) insert(3, 'retry');
  } else {
    if (r.right) {
      s.got[id] = (s.got[id] || 0) + 1;
      if (!S.cards[id]) { put('cards', id, Core.newCard(now)); s.learned.push(id); }
    }
    if ((s.got[id] || 0) < LEARN_TIMES && !s.q.some(x => x.t === 'ask' && x.id === id)) insert(r.right ? 3 : 2, 'learn');
  }
  logIt({ c: id, k: it.k, r: r.right ? 1 : 0, f: r.conf, s: r.secs, y: r.right ? '' : r.typed, fog: s.fog || '', h: r.hinted && it.k !== 'pre' ? 1 : 0, o: r.right !== r.auto ? 1 : 0 });
  if (Core.markPassed(S, now)) s.passed = true;
  save(); step();
}
function timeUp() {
  const s = S.sess, m = Core.modes(S)[s.mode].secs / 60; s.offered = true; save();
  stage(h('h1', { tabindex: -1 }, `That’s ${m} minutes`), h('p', null, 'Everything so far is saved. Whatever is left will come back in a later session.'),
    h('div', { class: 'pick' }, btn('Stop here', finish, 'main', { id: 'next' }), btn('Keep going', step)));
}
function finish() {
  const s = S.sess; S.sess = null;
  logIt({ k: 'session', m: s.mode, fog: s.fog || '', s: s.used, rev: s.rev.join('/'), new: s.learned.length, pre: s.pre.join('/') });
  const tomorrow = Core.dueList(S, Core.addDays(Core.dayKey(Date.now()), 1)).length, more = CLUES.find(c => !S.clues[c.id]);
  stage(h('h1', { tabindex: -1 }, 'Session done'),
    s.rev[1] > 0 && h('p', null, `Reviews: ${s.rev[0]} of ${s.rev[1]} right on the first try.`),
    s.pre[1] > 0 && h('p', null, `Pretest: you already knew ${s.pre[0]} of ${s.pre[1]}.`),
    s.learned.length > 0 && [h('h2', null, 'New today'), h('ul', null, s.learned.map(id => h('li', null, h('b', null, Core.factOf(S, id).a), ': ' + Core.factOf(S, id).q[0])))],
    s.passed && h('p', null, h('b', null, 'You passed a block today.')),
    s.missed.length > 0 && [h('h2', null, 'Coming back tomorrow'), h('ul', null, [...new Set(s.missed)].map(id => h('li', null, Core.factOf(S, id)?.a || '')))],
    h('p', null, tomorrow ? `Due tomorrow: ${plural(tomorrow, 'review')}.` : 'Nothing is due tomorrow.'),
    h('div', { class: 'pick' }, btn('Finish', () => show('today'), 'main', { id: 'next' }), more && s.fog !== 'foggy' && btn('One worked clue (1 min)', () => worked(more))));
}

// ---------- worked clues ----------
function cluesPage() {
  return [h('h1', null, 'Reading clues'),
    h('p', null, 'A clue usually gives you more than one way in. Before you pass, ask three things:'),
    h('ol', null, h('li', null, h('b', null, 'What does it want?'), ' Look for “this” or “its”: a person, a place, a number.'), h('li', null, h('b', null, 'Which words narrow it down?'), ' Dates, nationalities, names and odd word choices.'), h('li', null, h('b', null, 'What fits all of them?'), ' Run through a short list. A guess that fits beats a pass.')),
    h('h2', null, 'Eight kinds of clue'), h('ul', { class: 'list' }, CLUE_TYPES.map(t => {
      const all = CLUES.filter(c => c.type === t.id), did = all.filter(c => S.clues[c.id]).length;
      return h('li', null, h('b', null, t.name), h('p', null, t.tip), h('div', { class: 'wrap mid' }, btn(did < all.length ? 'Work through one' : 'Do one again', () => worked(nextClue(all)), did < all.length ? 'main' : '', { 'aria-label': (did < all.length ? 'Work through one: ' : 'Do one again: ') + t.name }), h('span', { class: 'small' }, `${did} of ${all.length} done`)));
    }))];
}
// The first one you haven't done, or else the one you did longest ago.
const nextClue = list => list.find(c => !S.clues[c.id]) || [...list].sort((a, b) => S.clues[a.id].ts - S.clues[b.id].ts)[0];
function worked(c) {
  const type = CLUE_TYPES.find(t => t.id === c.type);
  const top = () => h('div', { class: 'top' }, h('span', null, 'Worked clue'), btn('Close', () => show('clues')));
  const marked = () => { const out = []; let rest = c.clue; c.give.map(g => [c.clue.indexOf(g), g]).filter(x => x[0] >= 0).sort((a, b) => a[0] - b[0]).forEach(([, g]) => { const i = rest.indexOf(g); if (i < 0) return; out.push(rest.slice(0, i), h('mark', null, g)); rest = rest.slice(i + g.length); }); out.push(rest); return [cat(), h('p', { class: 'clue' }, out)]; };
  const cat = () => h('p', { class: 'cat' }, c.cat), plain = () => [cat(), h('p', { class: 'clue' }, c.clue)], go = (t, fn) => btn(t, fn, 'main wide', { id: 'next' }), focus = () => document.getElementById('next')?.focus();
  const one = () => { stage(top(), plain(), h('p', null, h('b', null, 'What does it want?'), ' Decide before you look.'), go('Show me', two)); focus(); };
  const two = () => { stage(top(), plain(), h('div', { class: 'box' }, c.asks), h('p', null, h('b', null, 'Which words narrow it down?')), go('Show me', three)); focus(); };
  const three = () => {
    const f = answerForm((typed, conf) => four(typed, conf), { nudge: true });
    stage(top(), marked(), h('p', null, h('b', null, 'What fits all of it?')), f.el); f.input.focus();
  };
  const four = (typed, conf) => {
    const right = conf !== 'none' && Core.matches(typed, c);
    put('clues', c.id, { ts: Date.now() }); logIt({ c: c.id, k: 'clue', r: right ? 1 : 0, f: conf, y: right ? '' : typed });
    const next = CLUES.find(x => !S.clues[x.id]);
    stage(top(), marked(), h('b', { class: right ? '' : 'miss', role: 'status' }, right ? 'Right' : 'Not this time'), h('p', { class: 'ans' }, c.a), !right && typed && h('p', null, 'You typed: ' + typed), h('p', null, c.think), type && h('p', { class: 'small' }, `${type.name}: ${type.tip}`),
      h('div', { class: 'pick' }, btn('Done', () => show('clues'), 'main', { id: 'next' }), next && btn('Another one', () => worked(next)))); focus();
  };
  one();
}

// ---------- misses from real games ----------
let editing = null;
function missesPage() {
  const cur = editing && S.custom[editing], val = k => cur ? k === 'alts' ? (cur.alts || []).join(', ') : k === 'q' ? cur.q[0] : cur[k] || '' : '';
  const msg = h('p', { role: 'status' });
  const submit = e => {
    e.preventDefault(); const q = get('m-q'), a = get('m-a');
    if (!q || !a) { msg.textContent = 'It needs at least a clue and an answer.'; return; }
    const id = editing || rid('my-'), now = Date.now();
    put('custom', id, { a, q: [q], alts: listOf(get('m-alts')), why: get('m-why'), ts: now });
    if (!S.cards[id]) put('cards', id, Core.newCard(now));
    const was = editing; editing = null; show('misses'); document.getElementById('m-msg').textContent = was ? 'Saved.' : `Added “${a}”. It comes up tomorrow.`; if (!was) document.getElementById('m-q').focus();
  };
  msg.id = 'm-msg';
  const mine = Object.entries(S.custom).filter(([, c]) => !c.del).sort((a, b) => b[1].ts - a[1].ts);
  return [h('h1', null, cur ? 'Edit fact' : 'Add facts'),
    !cur && h('h2', null, 'A clue you missed'),
    !cur && h('p', null, 'Play a game on ', h('a', { href: 'https://j-archive.com/', target: '_blank', rel: 'noopener' }, 'J! Archive'), ', then add the facts you wanted to know. Write the clue in your own words: that already helps you remember it.'),
    h('form', { onsubmit: submit }, field('m-q', 'Clue, in your own words', 'textarea', val('q')), field('m-a', 'Answer', 'input', val('a')), field('m-alts', 'Other answers to accept, separated by commas (optional)', 'input', val('alts')), field('m-why', 'Why, or a hook to remember it (optional)', 'input', val('why')),
      h('div', { class: 'wrap' }, h('button', { class: 'main', type: 'submit' }, cur ? 'Save' : 'Add to my reviews'), cur && btn('Cancel', () => { editing = null; show('misses'); }))), msg,
    h('p', { class: 'small' }, 'Three to five per game is plenty. Each one adds to your daily reviews.'),
    !cur && packBox(),
    mine.length > 0 && [h('h2', null, `Your single facts (${mine.length})`), h('ul', { class: 'list' }, mine.map(([id, c]) => {
      const del = btn('Delete', () => { if (del.dataset.sure) { put('custom', id, { ...c, del: true, ts: Date.now() }); if (editing === id) editing = null; show('misses'); } else { del.dataset.sure = 1; del.textContent = 'Really delete?'; } });
      return h('li', null, h('b', null, c.a), h('p', null, c.q[0]), h('div', { class: 'wrap' }, btn('Edit', () => { editing = id; show('misses'); }), del));
    }))]];
}

// ---------- whole blocks of your own ----------
function packBox() {
  const mine = Object.entries(S.packs).filter(([, p]) => !p.del).sort((a, b) => b[1].made - a[1].made);
  return h('div', null, h('h2', null, 'A whole block'), h('p', null, 'For a list of facts on one theme. You get a pretest and lessons, like the other blocks.'),
    h('div', { class: 'wrap' }, btn('Write a block', () => packScreen())),
    mine.length > 0 && h('ul', { class: 'list' }, mine.map(([id, p]) => {
      const del = btn('Delete', () => { if (!del.dataset.sure) { del.dataset.sure = 1; del.textContent = 'Really delete?'; return; } put('packs', id, { ...p, del: true, ts: Date.now() }); refresh(); show('misses'); }, '', { 'aria-label': 'Delete ' + p.name });
      return h('li', null, h('b', null, p.name), h('p', { class: 'small' }, `${p.trackName}, ${plural(p.facts.length, 'fact')}`), h('div', { class: 'wrap' }, del));
    })));
}
function packScreen(old = {}) {
  const SIZE = 12, msg = h('div', { role: 'status', id: 'p-msg' });
  const pick = h('select', { id: 'p-track', onchange: () => { box.hidden = pick.value !== 'new'; } }, TRACKS.map(t => h('option', { value: t.id }, t.name)), h('option', { value: 'new' }, 'A new subject')); pick.value = old.track || TRACKS[0]?.id || 'new';
  const box = h('div', null, field('p-new', 'Name of the new subject', 'input', old.sub || '')); box.hidden = pick.value !== 'new';
  const check = e => {
    e.preventDefault(); const name = get('p-name'), sub = get('p-new'), text = get('p-text'), { facts, bad } = Core.parseLines(text), wrong = [];
    if (!name) wrong.push('Give the block a name.');
    if (pick.value === 'new' && !Core.norm(sub)) wrong.push('Name the new subject.');
    if (bad.length) wrong.push(`${bad.length === 1 ? 'Line' : 'Lines'} ${bad.join(', ')}: a clue and an answer are needed, with | between them.`);
    if (!facts.length && !bad.length) wrong.push('Add at least one fact.');
    for (const f of facts) for (const x of [f.a, ...f.alts]) if (Core.norm(x).length > 2 && f.q.some(q => (' ' + Core.norm(q) + ' ').includes(' ' + Core.norm(x) + ' '))) { wrong.push(`A clue for “${f.a}” contains the answer “${x}”.`); break; }
    if (wrong.length) { msg.replaceChildren(...wrong.map(x => h('p', { class: 'miss' }, x))); return; }
    const old = TRACKS.find(t => Core.norm(t.name) === Core.norm(sub)), track = pick.value !== 'new' ? pick.value : old ? old.id : 'own-' + Core.norm(sub).replace(/ /g, '-');
    preview({ name, text, sub, track: pick.value }, facts, track, TRACKS.find(t => t.id === track)?.name || sub);
  };
  const preview = (typed, facts, track, trackName) => {
    const have = Object.values(Core.FACTS), again = facts.filter(f => have.some(x => Core.norm(x.a) === Core.norm(f.a))), parts = [];
    for (let i = 0; i < facts.length; i += SIZE) parts.push(facts.slice(i, i + SIZE));
    const add = () => {
      const now = Date.now();
      parts.forEach((p, k) => { const id = rid('own'); S.packs[id] = { ts: now, made: now + k, track, trackName, name: parts.length > 1 ? `${typed.name} (${k + 1})` : typed.name, facts: p.map((f, i) => ({ id: `${id}-${i + 1}`, ...f })) }; });
      refresh(); save(); show('misses'); document.getElementById('m-msg').textContent = `Added “${typed.name}” to ${trackName}.`;
    };
    stage(h('h1', { tabindex: -1 }, 'Check it'), h('p', null, `${plural(facts.length, 'fact')} for ${trackName}` + (parts.length > 1 ? `, split into ${parts.length} blocks of up to ${SIZE}.` : '.') + ' The site can’t tell whether a fact is true, so check a source first.'),
      again.length > 0 && h('div', { class: 'box' }, 'Already an answer on the site: ' + again.map(f => f.a).join(', ') + '. That’s fine if the clue teaches something new.'),
      h('ul', { class: 'list' }, facts.map(f => h('li', null, h('b', null, f.a), f.alts.length > 0 && h('span', { class: 'small' }, ' also: ' + f.alts.join(', ')), f.q.map(q => h('p', null, q)), f.why && h('p', { class: 'small' }, f.why)))),
      h('div', { class: 'wrap' }, btn('Add it', add, 'main', { id: 'next' }), btn('Change something', () => packScreen(typed))));
    document.querySelector('h1').focus();
  };
  stage(h('h1', { tabindex: -1 }, 'Write a block'), h('p', null, 'One fact per line, with | between the parts. Only the clue and the answer are required.'),
    h('div', { class: 'box' }, h('b', null, 'clue | answer | other answers | explanation'), h('p', { class: 'small' }, 'This river runs through Paris | Seine | River Seine | Notre-Dame stands on an island in it.')),
    h('p', { class: 'small' }, 'Use the same answer on two or three lines to give it more than one clue. You can also paste columns from a spreadsheet.'),
    h('form', { onsubmit: check }, field('p-name', 'Block name', 'input', old.name || ''), h('label', { for: 'p-track' }, 'Subject'), pick, box, field('p-text', 'Facts', 'textarea', old.text || '', { rows: 8, spellcheck: 'false' }), msg,
      h('div', { class: 'wrap' }, h('button', { class: 'main', type: 'submit' }, 'Check it'), btn('Cancel', () => show('misses')))));
  document.getElementById('p-name').focus();
}

// ---------- mock tests ----------
const testRuns = () => Object.entries(S.tests).filter(([, t]) => TESTS.some(x => x.id === t.test)).sort((a, b) => b[1].at - a[1].at);
const testScore = run => run.ans.filter(a => a.r).length;
function testBox() {
  if (!TESTS.length) return null;
  return h('div', null, h('h2', null, 'Mock tests'), h('p', { class: 'small' }, 'Fifty mixed clues against the clock. These clues never appear in your lessons.'),
    h('ul', { class: 'list' }, TESTS.map(t => {
      const runs = testRuns().filter(([, x]) => x.test === t.id);
      return h('li', null, h('b', null, t.name), runs.map(([id, x]) => h('p', { class: 'small' }, `${new Date(x.at).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}: ${testScore(x)} of ${x.ans.length}${x.secs ? '' : ', no time limit'} `, btn('See results', () => testResult(id), 'link'))), h('div', { class: 'wrap' }, btn(runs.length ? 'Take it again' : 'Take it', () => testIntro(t), runs.length ? '' : 'main')));
    })));
}
function testIntro(t) {
  const n = t.qs.length;
  stage(h('h1', { tabindex: -1 }, t.name), h('p', null, `${n} clues, 15 seconds each. It takes about ${Math.ceil(n / 4)} minutes, with no pause.`),
    h('ul', null, h('li', null, 'Type an answer and press Enter to move on.'), h('li', null, 'When time runs out, whatever you’ve typed counts. Guess if you can.'), h('li', null, 'You’ll see what was right at the end.')),
    testRuns().some(([, x]) => x.test === t.id) && h('p', { class: 'small' }, 'You’ve taken this one before, so expect a higher score from remembering it.'),
    h('div', { class: 'pick' }, btn('Start', () => testRun(t, 15), 'main', { id: 'next' }), btn('Start with no time limit', () => testRun(t, 0)), btn('Not now', () => show('progress'))));
  document.getElementById('next').focus();
}
function testRun(t, secs) {
  const order = Core.shuffle(t.qs.map((_, i) => i)), ans = []; let n = 0, end = 0, timer = 0;
  const input = h('input', { id: 'typed', type: 'text', 'aria-label': 'Your answer', placeholder: 'Type your answer', autocomplete: 'off', autocorrect: 'off', autocapitalize: 'off', spellcheck: 'false', enterkeyhint: 'next' });
  const count = h('span'), left = h('span', { class: 'clock', role: 'timer' }), bar = h('i'), cat = h('p', { class: 'cat' }), clue = h('p', { class: 'clue', 'aria-live': 'polite' });
  const stop = btn('Stop', () => { if (stop.dataset.sure) { clearInterval(timer); show('progress'); } else { stop.dataset.sure = 1; stop.textContent = 'Stop and lose it?'; input.focus(); } });
  const next = () => {
    if (n) { const q = t.qs[order[n - 1]], y = input.value.trim(); ans.push({ i: order[n - 1], y, r: y && Core.matches(y, q) ? 1 : 0 }); }
    if (n === order.length) return done();
    const q = t.qs[order[n++]]; count.textContent = `Clue ${n} of ${order.length}`; cat.textContent = q.c; clue.textContent = q.q; input.value = ''; input.focus(); end = Date.now() + secs * 1000; tick();
  };
  const tick = () => { if (!secs) return; if (!live || !input.isConnected) return clearInterval(timer); const ms = end - Date.now(); if (ms <= 0) return next(); left.textContent = Math.ceil(ms / 1000); bar.style.width = ms / secs / 10 + '%'; };
  const done = () => {
    clearInterval(timer); const id = rid('t'), now = Date.now();
    put('tests', id, { ts: now, at: now, test: t.id, secs, ans }); logIt({ k: 'test', t: t.id, r: testScore(S.tests[id]), n: ans.length }); testResult(id);
  };
  input.onkeydown = e => { if (e.key === 'Enter' && !e.repeat) { e.preventDefault(); next(); } };
  stage(h('div', { class: 'top' }, count, left, stop), secs > 0 && h('div', { class: 'bar', 'aria-hidden': 'true' }, bar), cat, clue, input, h('div', { class: 'pick' }, btn('Next', next, 'main', { id: 'next' })));
  if (secs) timer = setInterval(tick, 100);
  next();
}
function testResult(id) {
  const run = S.tests[id], t = TESTS.find(x => x.id === run.test), by = {}, score = testScore(run);
  for (const a of run.ans) { const x = by[t.qs[a.i].s] ||= [0, 0]; x[1]++; if (a.r) x[0]++; }
  const redraw = () => { const y = scrollY; testResult(id); scrollTo(0, y); };
  const mark = a => { a.r = a.r ? 0 : 1; a.o = !a.o; put('tests', id, { ...run, ts: Date.now() }); redraw(); };
  const mineId = a => `my-${t.id}-${a.i}`, has = a => S.custom[mineId(a)] && !S.custom[mineId(a)].del;
  const add = a => { const q = t.qs[a.i], m = mineId(a), now = Date.now(); put('custom', m, { a: q.a, q: [q.q], alts: q.alts, no: q.no || [], why: '', ts: now }); if (!S.cards[m]) put('cards', m, Core.newCard(now)); redraw(); };
  const miss = run.ans.filter(a => !a.r), fixed = run.ans.filter(a => a.r && a.o), close = run.ans.filter(a => a.r && !a.o && Core.norm(a.y) !== Core.norm(t.qs[a.i].a));
  stage(h('h1', { tabindex: -1 }, `${score} of ${run.ans.length}`),
    h('p', null, 'Jeopardy doesn’t publish a passing score for its online test. People often say about 35, but that’s a rumor, and these clues aren’t matched to its difficulty. Compare with your own earlier scores.'),
    h('h2', null, 'By subject'), h('ul', null, Object.entries(by).map(([k, [r, n]]) => h('li', null, `${k}: ${r} of ${n}`))),
    miss.length > 0 && [h('h2', null, `Missed (${miss.length})`), h('p', { class: 'small' }, 'Add the ones you want to keep. About five is plenty: each one adds to your daily reviews.'),
      h('ul', { class: 'list' }, miss.map(a => { const q = t.qs[a.i]; return h('li', null, h('p', null, q.q), h('b', null, q.a), a.y ? h('p', { class: 'small' }, 'You typed: ' + a.y) : h('p', { class: 'small' }, 'No answer'), h('div', { class: 'wrap' }, has(a) ? h('span', { class: 'small' }, 'In your reviews') : btn('Add to my reviews', () => add(a), '', { 'aria-label': 'Add to my reviews: ' + q.a }), a.y && btn('I was right', () => mark(a), '', { 'aria-label': 'I was right: ' + q.a }))); }))],
    close.length > 0 && [h('h2', null, 'Counted as right'), h('p', { class: 'small' }, 'Not typed exactly like the answer, but accepted.'), h('ul', null, close.map(a => h('li', null, h('b', null, t.qs[a.i].a), `: you typed ${a.y}`)))],
    fixed.length > 0 && [h('h2', null, 'You marked as right'), h('ul', null, fixed.map(a => h('li', null, h('b', null, t.qs[a.i].a), `: you typed ${a.y} `, btn('Undo', () => mark(a), 'link'))))],
    btn('Done', () => show('progress'), 'main wide', { id: 'next' }));
  document.querySelector('h1').focus();
}

// ---------- progress ----------
// Reports leave out answers from before this day. Change it on the Data page.
const REPORT_FROM = '2026-12-29', reportFrom = () => S.settings.from?.v || REPORT_FROM;
const logs = () => Object.values(S.log).sort((a, b) => a.ts - b.ts);
function stats() {
  const from = reportFrom(), L = logs().filter(x => x.d >= from), rev = L.filter(x => x.k === 'review'), since = Core.addDays(Core.dayKey(Date.now()), -13), recent = rev.filter(x => x.d >= since);
  const rate = a => [a.filter(x => x.r).length, a.length], asked = L.filter(x => ['review', 'pre'].includes(x.k));
  const conf = ['sure', 'educated', 'blind'].map(c => [c, ...rate(asked.filter(x => x.f === c))]);
  const missed = {}; for (const x of rev) if (!x.r) missed[x.c] = (missed[x.c] || 0) + 1;
  const hard = Object.entries(missed).filter(([id, n]) => n > 1 && Core.factOf(S, id)).sort((a, b) => b[1] - a[1]).slice(0, 8);
  return { L, rev, recent: rate(recent), conf, passes: asked.filter(x => x.f === 'none').length, asked: asked.length, hard };
}
function subjectBox() {
  const on = Core.active(S), rest = Core.queue(S).slice(on.length), done = Core.ordered(S).filter(t => !on.includes(t) && !rest.includes(t));
  const pick = t => { const c = Core.chosen(S, t); put('settings', 'next', { ts: Date.now(), v: c ? '' : t.id, n: Core.trackInfo(S, t).done }); show('progress'); };
  return h('div', null, h('h2', null, 'Subjects'), h('p', { class: 'small' }, 'Two subjects give new facts at a time. After two blocks, a subject makes room for the one that is furthest behind.'),
    h('ul', { class: 'list order' }, [...on, ...rest, ...done].map(t => { const i = Core.trackInfo(S, t), c = Core.chosen(S, t); return h('li', null, h('span', null, h('b', null, t.name), h('span', { class: 'small' }, `${i.done} of ${plural(t.blocks.length, 'block')} passed` + (on.includes(t) ? ', active now' : c ? ', next in line' : ''))), rest.includes(t) && btn('Do next', () => pick(t), '', { 'aria-label': 'Do next: ' + t.name, 'aria-pressed': String(c) })); })));
}
function timeBox() {
  const v = Core.timeOf(S), l = Core.limits(S);
  return h('div', null, h('h2', { id: 'timeq' }, 'Daily time'), h('div', { class: 'row', role: 'group', 'aria-labelledby': 'timeq' }, [10, 20, 30].map(n => btn(n + ' min', () => { put('settings', 'time', { ts: Date.now(), v: n }); show('progress'); document.querySelector('[aria-labelledby=timeq] [aria-pressed=true]').focus(); }, '', { 'aria-pressed': String(n === v) }))),
    h('p', { class: 'small' }, `Up to ${l.fresh} new facts a day. New facts pause above ${l.pause} reviews due.`),
    h('p', { class: 'small' }, 'Move up only after about three weeks of getting 85% or more of your reviews right on the first try, with no backlog. More new facts now means more reviews for months. You can move back down at any time.'));
}
function progressPage() {
  const st = stats(), today = Core.dayKey(Date.now()), ids = Object.keys(S.cards).filter(id => Core.factOf(S, id));
  if (!ids.length) return [h('h1', null, 'Progress'), h('p', null, 'Your results will show up here after your first session.'), btn('Go to today', () => show('today'), 'main'), testBox(), timeBox(), subjectBox()];
  const week = [...Array(7)].map((_, i) => { const d = Core.addDays(today, i); return [d, ids.filter(id => i ? S.cards[id].due === d : S.cards[id].due <= d).length]; }), top = Math.max(1, ...week.map(w => w[1]));
  const solid = ids.filter(id => S.cards[id].lv >= 3).length;
  return [h('h1', null, `${plural(ids.length, 'fact')} in rotation`),
    h('p', null, `${solid} remembered across gaps of a week or more.` + (st.recent[1] ? ` In the last two weeks you got ${st.recent[0]} of ${st.recent[1]} reviews right on the first try.` : '')),
    h('h2', null, 'Reviews coming up'),
    h('div', { class: 'week' }, week.map(([d, n], i) => { const u = h('u'); u.style.height = n / top * 60 + 'px'; return h('div', null, String(n), u, i ? new Date(d + 'T12:00').toLocaleDateString(undefined, { weekday: 'short' }) : 'Today'); })),
    testBox(), timeBox(), subjectBox(), h('h2', null, 'Blocks'), [...Core.active(S), ...Core.ordered(S).filter(t => !Core.active(S).includes(t))].map(t => h('details', { open: Core.active(S).includes(t) }, h('summary', null, t.name), t.blocks.map(b => h('div', null, blockLine(t, b, true), Core.blockInfo(S, b).learned > 0 && h('details', null, h('summary', null, 'Facts in this block'), h('ul', null, b.facts.map(f => { const c = S.cards[f.id]; return h('li', null, c ? h('b', null, f.a) : 'Not learned yet', c ? `: next ${when(c.due, today)}` + (c.miss ? `, missed ${c.miss === 1 ? 'once' : c.miss + ' times'}` : '') : ''); }))))))),
    st.asked > 0 && [h('h2', null, 'Do you know when you know?'), h('ul', null, st.conf.filter(c => c[2]).map(([c, r, n]) => h('li', null, `${c === 'sure' ? 'Sure' : c === 'educated' ? 'Educated guess' : 'Blind guess'}: ${r} of ${n} right`)), h('li', null, `No idea: ${st.passes} of ${st.asked} clues`))],
    st.hard.length > 0 && [h('h2', null, 'Missed most'), h('ul', null, st.hard.map(([id, n]) => { const f = Core.factOf(S, id); return h('li', null, h('b', null, f.a), `: ${n} times. ${f.q[0]}`); }))]];
}

// ---------- data ----------
// Progress lives only in this browser, so the site keeps track of when you last took a copy.
const sinceCopy = () => Object.values(S.log).filter(x => x.ts > S.backup).length;
function backupLine(plain) {
  const n = sinceCopy(), days = S.backup ? Math.floor((Date.now() - S.backup) / 864e5) : null, first = Math.min(...Object.values(S.log).map(x => x.ts));
  const late = n > 0 && (Date.now() - (S.backup || first)) / 864e5 >= 7;
  const text = !Object.keys(S.log).length ? 'Your progress is saved only in this browser.'
    : !S.backup ? 'Your progress is saved only in this browser. You haven’t downloaded a copy yet.'
    : `Your progress is saved only in this browser. Last copy: ${days < 1 ? 'less than a day ago' : plural(days, 'day') + ' ago'}` + (n ? `, ${plural(n, 'answer')} since.` : ', nothing new since.');
  return h('div', { class: late ? 'box' : 'small' }, late && h('b', null, 'Time to download a copy'), h('p', null, text), n > 0 && !plain && btn('Download my data', () => { download(); show(page); }, late ? 'main' : ''));
}
function download() {
  const d = new Date(), p = x => String(x).padStart(2, '0'), stamp = `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}`;
  const u = URL.createObjectURL(new Blob([JSON.stringify(exportData(), null, 1)], { type: 'application/json' }));
  h('a', { href: u, download: `trivia-trainer-${stamp}.json` }).click(); setTimeout(() => URL.revokeObjectURL(u), 5000);
  S.backup = Date.now(); save();
}
const exportData = () => ({ app: 'trivia-trainer', exported: new Date().toISOString(), ...Object.fromEntries(MAPS.map(m => [m, S[m]])), log: S.log });
function summary() {
  const st = stats(), today = Core.dayKey(Date.now()), ses = st.L.filter(x => x.k === 'session'), wrong = st.L.filter(x => x.y && x.k !== 'pre').slice(-30);
  const edits = Object.entries(S.edits).filter(([id]) => Core.edit(S, id));
  return [`Trivia trainer summary, ${today}. Results count from ${reportFrom()}. Daily time: ${Core.timeOf(S)} min`, `Sessions: ${ses.length}. Last 10: ` + ses.slice(-10).map(x => `${x.d} ${x.m}, ${x.fog || 'fog not set'}, reviews ${x.rev}, new ${x.new}, ${Math.round(x.s / 60)} min`).join('; '),
    `Reviews right first time, last 14 days: ${st.recent.join('/')}`, 'Confidence (reviews and pretests): ' + st.conf.map(c => `${c[0]} ${c[1]}/${c[2]}`).join(', ') + `, no idea ${st.passes}`,
    'Blocks: ' + TRACKS.flatMap(t => t.blocks.map(b => { const i = Core.blockInfo(S, b); return i.started && `${b.id} learned ${i.learned}/${i.total}, remembered later ${i.passed}${i.done ? ', passed' : ''}`; })).filter(Boolean).join('; '),
    'Mock tests: ' + (testRuns().map(([, x]) => { const t = TESTS.find(y => y.id === x.test), by = {}; for (const a of x.ans) { const y = by[t.qs[a.i].s] ||= [0, 0]; y[1]++; if (a.r) y[0]++; } return `${t.name}, ${Core.dayKey(x.at)}, ${x.secs ? x.secs + ' s a clue' : 'no time limit'}: ${testScore(x)}/${x.ans.length} (${Object.entries(by).map(([k, v]) => `${k} ${v.join('/')}`).join(', ')})`; }).join('; ') || 'none'),
    'Missed most: ' + (st.hard.map(([id, n]) => `${Core.factOf(S, id).a} x${n}`).join(', ') || 'none'),
    'Recent wrong answers (answer <- typed): ' + (wrong.map(x => `${Core.factOf(S, x.c)?.a || CLUES.find(c => c.id === x.c)?.a || x.c} <- ${x.y}`).join('; ') || 'none'),
    'Reported facts: ' + (flagged().map(([id, g]) => `${id} (${Core.FACTS[id].a})${g.note ? ': ' + g.note : ''}`).join('; ') || 'none'), `Unlearned facts left: ${Core.unlearned(S)}`,
    'My corrections: ' + (edits.map(([id, e]) => `${id}: ${e.a} | ${e.q.join(' | ')} | ${e.why}`).join('; ') || 'none'),
    'My own blocks: ' + (Object.values(S.packs).filter(p => !p.del).map(p => `${p.name} (${p.trackName}): ${p.facts.map(f => f.a).join(', ')}`).join('; ') || 'none'),
    `My own facts: ${Object.values(S.custom).filter(c => !c.del).map(c => c.a).join(', ') || 'none'}`].join('\n');
}
const flagged = () => Object.entries(S.flags).filter(([id]) => Core.held(S, id));
function dataPage() {
  const edited = Object.entries(S.edits).filter(([id]) => Core.edit(S, id));
  const msg = h('p', { role: 'status', id: 'd-msg' });
  const copy = async () => { try { await navigator.clipboard.writeText(summary()); msg.textContent = 'Copied. Paste it into your chat with Claude.'; } catch (e) { msg.textContent = 'The browser blocked copying. Use the download instead.'; } };
  const load = async e => {
    try {
      const d = JSON.parse(await e.target.files[0].text()); if (d.app !== 'trivia-trainer') throw 0;
      const good = o => Object.fromEntries(Object.entries(o || {}).filter(([, v]) => v && typeof v === 'object' && v.ts));
      const before = Object.keys(S.log).length, passed = Object.entries(S.blocks).filter(([, b]) => b.done);
      for (const m of MAPS) Core.merge(S[m], good(d[m]));
      for (const [id, b] of passed) S.blocks[id].done ||= b.done; // a pass is never lost
      refresh();
      Core.merge(S.log, good(d.log)); save(); show('data');
      const added = Object.keys(S.log).length - before;
      document.getElementById('d-msg').textContent = added ? `Done. Added ${plural(added, 'answer')} from the file. Where both devices had a fact, the newer result was kept.` : 'This device already had everything in that file.';
    } catch (err) { msg.textContent = 'That doesn’t look like a file from this site.'; }
    e.target.value = '';
  };
  return [h('h1', null, 'Your data'), backupLine(true), msg,
    h('h2', null, 'Move to another device'), h('ol', null, h('li', null, 'Download your data here.'), h('li', null, 'Send the file to the other device.'), h('li', null, 'Open this page there and load it.')),
    h('p', { class: 'small' }, 'Loading a file adds to what’s there. It never deletes anything, so both devices can have new results.'),
    h('div', { class: 'wrap' }, btn('Download my data', () => { download(); show('data'); }, 'main'), h('label', { class: 'file' }, 'Load a file', h('input', { type: 'file', accept: '.json,application/json', onchange: load }))),
    h('h2', null, 'Share with Claude'), h('p', null, 'This copies sessions, weak spots and recent mix-ups as text. Nothing leaves this browser until you paste it somewhere.'),
    h('div', { class: 'wrap' }, btn('Copy summary', copy)),
    field('d-from', 'Count results from', 'input', reportFrom(), { type: 'date', onchange: e => { if (e.target.value) { put('settings', 'from', { ts: Date.now(), v: e.target.value }); msg.textContent = 'Saved. Progress and the summary now start from that day.'; } } }), h('p', { class: 'small' }, 'Earlier answers are kept, but left out of Progress and the summary.'),
    flagged().length > 0 && [h('h2', null, 'Reported facts'), h('ul', { class: 'list' }, flagged().map(([id, g]) => h('li', null, h('b', null, Core.FACTS[id].a), h('p', null, Core.FACTS[id].q[0]), g.note && h('p', { class: 'small' }, 'Your note: ' + g.note), h('div', { class: 'wrap' }, btn('Correct it now', () => editScreen(Core.FACTS[id], () => show('data'), () => show('data')), 'main', { 'aria-label': 'Correct it now: ' + Core.FACTS[id].a }), btn('It’s fine, ask me again', () => { put('flags', id, { ...g, done: true, ts: Date.now() }); show('data'); })))))],
    edited.length > 0 && [h('h2', null, 'Your corrections'), h('ul', { class: 'list' }, edited.map(([id, e]) => h('li', null, h('b', null, Core.FACTS[id].a), h('p', null, Core.FACTS[id].q[0]), h('div', { class: 'wrap' }, btn('Change', () => editScreen(Core.FACTS[id], () => show('data'), () => show('data')), '', { 'aria-label': 'Change ' + Core.FACTS[id].a }), btn('Undo', () => { put('edits', id, { ...e, off: true, ts: Date.now() }); refresh(); show('data'); }, '', { 'aria-label': 'Undo correction: ' + Core.FACTS[id].a })))))]];
}

show('today');
navigator.storage?.persist?.().catch(() => {}); // asks the browser not to clear your progress when space runs low
}
