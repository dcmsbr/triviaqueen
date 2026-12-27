// The page itself: screens, sessions and saving.
{
const KEY = 'trivia-trainer', MAPS = ['cards', 'custom', 'blocks', 'clues', 'settings', 'flags'];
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
const blank = () => ({ v: 1, backup: 0, cards: {}, custom: {}, blocks: {}, clues: {}, settings: {}, flags: {}, log: {}, sess: null });
let S = blank(), storageOK = true, page = 'today', fog = null;
const read = k => { try { return { ...blank(), ...JSON.parse(localStorage.getItem(k)) }; } catch (e) { return blank(); } };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); storageOK = true; } catch (e) { storageOK = false; } };
S = read(KEY);
function put(map, id, val) { S[map][id] = val; save(); }
function logIt(e) { const ts = Date.now(); S.log[rid('l')] = { ts, d: Core.dayKey(ts), ...e }; save(); }

// ---------- pages ----------
let live = false; // true while a session or worked clue is on screen
const PAGES = { today: ['Today', todayPage], progress: ['Progress', progressPage], clues: ['Clues', cluesPage], misses: ['Misses', missesPage], data: ['Data', dataPage] };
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
function blockLine(t, b) {
  const i = Core.blockInfo(S, b), ti = Core.trackInfo(S, t);
  const text = ti.state === 'waiting' && ti.block === b ? 'Opens when you pass the block before it'
    : !i.started ? 'Not started'
    : i.learned < i.total ? `${i.learned} of ${i.total} learned`
    : i.passed >= i.need ? `Passed: ${i.passed} of ${i.total} remembered on a later day`
    : `${i.passed} remembered on a later day (${i.need} needed to pass)`;
  return h('div', { class: 'blk' }, h('b', null, `${t.name}: ${b.name}`), cells(b), h('span', { class: 'small' }, text));
}
const currentBlock = t => { const i = Core.trackInfo(S, t); if (i.state === 'ready') return i.block; const k = i.block ? t.blocks.indexOf(i.block) - 1 : t.blocks.length - 1; return t.blocks[k]; };

function todayPage() {
  const now = Date.now(), today = Core.dayKey(now), plans = {}; for (const m in MODES) plans[m] = Core.plan(S, m, now);
  const saved = S.sess && S.sess.day === today && S.sess.q.length ? S.sess : null;
  const on = Core.active(S), left = Core.unlearned(S), later = Core.ordered(S).filter(t => !on.includes(t) && Core.trackInfo(S, t).state !== 'done');
  const due = plans.review.due, block = plans.full.block && Core.findBlock(plans.full.block);
  const say = p => [p.reviews.length && plural(p.reviews.length, 'review'), p.pretest && 'short pretest', p.fresh && plural(p.fresh, 'new fact')].filter(Boolean).join(', ');
  const pick = fog === 'foggy' ? 'review' : 'full';
  const modeBtn = m => { const p = plans[m], s = say(p); return btn([MODES[m].name, h('span', null, s ? `${s} (about ${Core.minutes(p)} min)` : 'Nothing due')], () => begin(m), m === pick && s ? 'main' : '', { disabled: !s, id: 'go-' + m }); };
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
      due > 30 && h('p', { class: 'small' }, 'New facts are paused until your reviews are back under 30.'),
      !block && due <= 30 && h('p', { class: 'small' }, newPauseReason(today))
    ],
    CONTENT_PROBLEMS.length > 0 && h('div', { class: 'box' }, h('b', { class: 'miss' }, 'Some content didn’t load'), CONTENT_PROBLEMS.map(p => h('p', { class: 'small' }, p)), h('p', { class: 'small' }, 'Your progress is safe.')),
    left > 0 && left <= 24 && h('p', { class: 'small' }, `Only ${plural(left, 'new fact')} left on the site. It’s a good time to ask Claude for the next pack.`),
    on.length > 0 && h('h2', null, 'Where you are'),
    on.map(t => blockLine(t, currentBlock(t))),
    later.length > 0 && h('p', { class: 'small' }, `Up next: ${later.map(t => t.name).join(', ')}. You can change the order under Progress.`),
    h('p', { class: 'small' }, 'Each square is one fact. It fills up as you remember it across longer gaps.'),
    backupLine()
  ];
}
function newPauseReason(today) {
  const n = Object.entries(S.cards).filter(([id, c]) => Core.FACTS[id] && c.intro === today && !c.known).length;
  if (n >= 5) return 'You’ve learned today’s 5 new facts. More open up tomorrow.';
  const states = Core.active(S).map(t => Core.trackInfo(S, t).state);
  if (!Core.unlearned(S)) return 'You’ve learned every fact on the site. Ask Claude for the next pack.';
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
  if (it.t === 'build') {
    s.q.shift();
    const ids = Core.freshFacts(S, Core.findBlock(it.block)).slice(0, it.n).map(f => f.id);
    s.q.push(...Core.learnQueue(ids)); save(); return step();
  }
  if (it.t === 'predone') { s.q.shift(); put('blocks', it.block, { ts: Date.now() }); return step(); }
  if (!s.offered && s.used >= MODES[s.mode].secs) return timeUp();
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
    h('p', null, `First, a quick pretest of ${b.facts.length} clues. Anything you already know skips the lesson and comes back as a review in 3 days.`),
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
  stage(h('h1', { tabindex: -1 }, 'What’s wrong?'), h('p', null, h('b', null, f.a), ': ' + f.q[0]), h('label', { for: 'f-note' }, 'Note (optional)'), note,
    h('p', { class: 'small' }, 'You won’t be asked this fact again until it’s corrected. Your reports are listed under Data and included in the summary for Claude.'),
    h('div', { class: 'wrap' }, btn('Report and skip', () => {
      put('flags', f.id, { ts: Date.now(), sig: Core.sig(Core.FACTS[f.id]), note: note.value.trim(), done: false });
      if (S.sess) { S.sess.q = S.sess.q.filter(x => x.id !== f.id); save(); } step();
    }, 'main'), btn('Go back', back)));
  note.focus();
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
  save(); step();
}
function timeUp() {
  const s = S.sess, m = MODES[s.mode].secs / 60; s.offered = true; save();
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
    s.missed.length > 0 && [h('h2', null, 'Coming back tomorrow'), h('ul', null, [...new Set(s.missed)].map(id => h('li', null, Core.factOf(S, id)?.a || '')))],
    h('p', null, tomorrow ? `Due tomorrow: ${plural(tomorrow, 'review')}.` : 'Nothing is due tomorrow.'),
    h('div', { class: 'pick' }, btn('Finish', () => show('today'), 'main', { id: 'next' }), more && s.fog !== 'foggy' && btn('One worked clue (1 min)', () => worked(more))));
}

// ---------- worked clues ----------
function cluesPage() {
  return [h('h1', null, 'Reading clues'),
    h('p', null, 'A clue usually gives you more than one way in. Before you pass, ask three things:'),
    h('ol', null, h('li', null, h('b', null, 'What does it want?'), ' Look for “this” or “its”: a person, a place, a number.'), h('li', null, h('b', null, 'Which words narrow it down?'), ' Dates, nationalities, names and odd word choices.'), h('li', null, h('b', null, 'What fits all of them?'), ' Run through a short list. A guess that fits beats a pass.')),
    h('h2', null, 'Worked clues'), h('ul', { class: 'list' }, CLUES.map((c, i) => h('li', null, h('p', null, c.clue), btn(S.clues[c.id] ? 'Do it again' : 'Work through it', () => worked(c), S.clues[c.id] ? '' : 'main'))))];
}
function worked(c) {
  const top = () => h('div', { class: 'top' }, h('span', null, 'Worked clue'), btn('Close', () => show('clues')));
  const marked = () => { const out = []; let rest = c.clue; c.give.map(g => [c.clue.indexOf(g), g]).filter(x => x[0] >= 0).sort((a, b) => a[0] - b[0]).forEach(([, g]) => { const i = rest.indexOf(g); if (i < 0) return; out.push(rest.slice(0, i), h('mark', null, g)); rest = rest.slice(i + g.length); }); out.push(rest); return h('p', { class: 'clue' }, out); };
  const plain = () => h('p', { class: 'clue' }, c.clue), go = (t, fn) => btn(t, fn, 'main wide', { id: 'next' }), focus = () => document.getElementById('next')?.focus();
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
    stage(top(), marked(), h('b', { class: right ? '' : 'miss', role: 'status' }, right ? 'Right' : 'Not this time'), h('p', { class: 'ans' }, c.a), !right && typed && h('p', null, 'You typed: ' + typed), h('p', null, c.think),
      h('div', { class: 'pick' }, btn('Done', () => show('clues'), 'main', { id: 'next' }), next && btn('Another one', () => worked(next)))); focus();
  };
  one();
}

// ---------- misses from real games ----------
let editing = null;
function missesPage() {
  const cur = editing && S.custom[editing], val = k => cur ? k === 'alts' ? (cur.alts || []).join(', ') : k === 'q' ? cur.q[0] : cur[k] || '' : '';
  const field = (id, label, tag, v) => { const e = h(tag, { id, autocomplete: 'off' }); e.value = v; return [h('label', { for: id }, label), e]; };
  const msg = h('p', { role: 'status' });
  const get = id => document.getElementById(id).value.trim();
  const submit = e => {
    e.preventDefault(); const q = get('m-q'), a = get('m-a');
    if (!q || !a) { msg.textContent = 'It needs at least a clue and an answer.'; return; }
    const id = editing || rid('my-'), now = Date.now();
    put('custom', id, { a, q: [q], alts: get('m-alts').split(',').map(x => x.trim()).filter(Boolean), why: get('m-why'), ts: now });
    if (!S.cards[id]) put('cards', id, Core.newCard(now));
    const was = editing; editing = null; show('misses'); document.getElementById('m-msg').textContent = was ? 'Saved.' : `Added “${a}”. It comes up tomorrow.`; if (!was) document.getElementById('m-q').focus();
  };
  msg.id = 'm-msg';
  const mine = Object.entries(S.custom).filter(([, c]) => !c.del).sort((a, b) => b[1].ts - a[1].ts);
  return [h('h1', null, cur ? 'Edit fact' : 'Add a miss'),
    !cur && h('p', null, 'Play a game on ', h('a', { href: 'https://j-archive.com/', target: '_blank', rel: 'noopener' }, 'J! Archive'), ', then add the facts you wanted to know. Write the clue in your own words: that already helps you remember it.'),
    h('form', { onsubmit: submit }, field('m-q', 'Clue, in your own words', 'textarea', val('q')), field('m-a', 'Answer', 'input', val('a')), field('m-alts', 'Other answers to accept, separated by commas (optional)', 'input', val('alts')), field('m-why', 'Why, or a hook to remember it (optional)', 'input', val('why')),
      h('div', { class: 'wrap' }, h('button', { class: 'main', type: 'submit' }, cur ? 'Save' : 'Add to my reviews'), cur && btn('Cancel', () => { editing = null; show('misses'); }))), msg,
    h('p', { class: 'small' }, 'Three to five per game is plenty. Each one adds to your daily reviews.'),
    mine.length > 0 && [h('h2', null, `Your facts (${mine.length})`), h('ul', { class: 'list' }, mine.map(([id, c]) => {
      const del = btn('Delete', () => { if (del.dataset.sure) { put('custom', id, { ...c, del: true, ts: Date.now() }); if (editing === id) editing = null; show('misses'); } else { del.dataset.sure = 1; del.textContent = 'Really delete?'; } });
      return h('li', null, h('b', null, c.a), h('p', null, c.q[0]), h('div', { class: 'wrap' }, btn('Edit', () => { editing = id; show('misses'); }), del));
    }))]];
}

// ---------- progress ----------
const logs = () => Object.values(S.log).sort((a, b) => a.ts - b.ts);
function stats() {
  const L = logs(), rev = L.filter(x => x.k === 'review'), since = Core.addDays(Core.dayKey(Date.now()), -13), recent = rev.filter(x => x.d >= since);
  const rate = a => [a.filter(x => x.r).length, a.length], asked = L.filter(x => ['review', 'pre'].includes(x.k));
  const conf = ['sure', 'educated', 'blind'].map(c => [c, ...rate(asked.filter(x => x.f === c))]);
  const hard = Object.entries(S.cards).filter(([id, c]) => c.miss > 1 && Core.factOf(S, id)).sort((a, b) => b[1].miss - a[1].miss).slice(0, 8);
  return { L, rev, recent: rate(recent), conf, passes: asked.filter(x => x.f === 'none').length, asked: asked.length, hard };
}
function orderBox() {
  const list = Core.ordered(S), on = Core.active(S);
  const move = i => { const v = list.map(t => t.id); [v[i - 1], v[i]] = [v[i], v[i - 1]]; put('settings', 'order', { ts: Date.now(), v }); show('progress'); };
  return h('div', null, h('h2', null, 'Subject order'), h('p', { class: 'small' }, 'Two subjects give new facts at a time. A block you’ve started is finished first.'),
    h('ul', { class: 'list order' }, list.map((t, i) => { const st = Core.trackInfo(S, t).state; return h('li', null, h('span', null, h('b', null, t.name), h('span', { class: 'small' }, st === 'done' ? 'Finished' : on.includes(t) ? 'Active' : 'Waiting its turn')), i > 0 && btn('Move up', () => move(i), '', { 'aria-label': 'Move ' + t.name + ' up' })); })));
}
function progressPage() {
  const st = stats(), today = Core.dayKey(Date.now()), ids = Object.keys(S.cards).filter(id => Core.factOf(S, id));
  if (!ids.length) return [h('h1', null, 'Progress'), h('p', null, 'Your results will show up here after your first session.'), btn('Go to today', () => show('today'), 'main'), orderBox()];
  const week = [...Array(7)].map((_, i) => { const d = Core.addDays(today, i); return [d, ids.filter(id => i ? S.cards[id].due === d : S.cards[id].due <= d).length]; }), top = Math.max(1, ...week.map(w => w[1]));
  const solid = ids.filter(id => S.cards[id].lv >= 3).length;
  return [h('h1', null, `${plural(ids.length, 'fact')} in rotation`),
    h('p', null, `${solid} remembered across gaps of a week or more.` + (st.recent[1] ? ` In the last two weeks you got ${st.recent[0]} of ${st.recent[1]} reviews right on the first try.` : '')),
    h('h2', null, 'Reviews coming up'),
    h('div', { class: 'week' }, week.map(([d, n], i) => { const u = h('u'); u.style.height = n / top * 60 + 'px'; return h('div', null, String(n), u, i ? new Date(d + 'T12:00').toLocaleDateString(undefined, { weekday: 'short' }) : 'Today'); })),
    orderBox(), h('h2', null, 'Blocks'), Core.ordered(S).flatMap(t => t.blocks.map(b => h('div', null, blockLine(t, b), Core.blockInfo(S, b).learned > 0 && h('details', null, h('summary', null, 'Facts in this block'), h('ul', null, b.facts.map(f => { const c = S.cards[f.id]; return h('li', null, c ? h('b', null, f.a) : 'Not learned yet', c ? `: next ${when(c.due, today)}` + (c.miss ? `, missed ${c.miss === 1 ? 'once' : c.miss + ' times'}` : '') : ''); })))))),
    st.asked > 0 && [h('h2', null, 'Do you know when you know?'), h('ul', null, st.conf.filter(c => c[2]).map(([c, r, n]) => h('li', null, `${c === 'sure' ? 'Sure' : c === 'educated' ? 'Educated guess' : 'Blind guess'}: ${r} of ${n} right`)), h('li', null, `No idea: ${st.passes} of ${st.asked} clues`))],
    st.hard.length > 0 && [h('h2', null, 'Missed most'), h('ul', null, st.hard.map(([id, c]) => { const f = Core.factOf(S, id); return h('li', null, h('b', null, f.a), `: ${c.miss} times. ${f.q[0]}`); }))]];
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
  return [`Trivia trainer summary, ${today}`, `Sessions: ${ses.length}. Last 10: ` + ses.slice(-10).map(x => `${x.d} ${x.m}, ${x.fog || 'fog not set'}, reviews ${x.rev}, new ${x.new}, ${Math.round(x.s / 60)} min`).join('; '),
    `Reviews right first time, last 14 days: ${st.recent.join('/')}`, 'Confidence (reviews and pretests): ' + st.conf.map(c => `${c[0]} ${c[1]}/${c[2]}`).join(', ') + `, no idea ${st.passes}`,
    'Blocks: ' + TRACKS.flatMap(t => t.blocks.map(b => { const i = Core.blockInfo(S, b); return `${b.id} learned ${i.learned}/${i.total}, passed ${i.passed}`; })).join('; '),
    'Missed most: ' + (st.hard.map(([id, c]) => `${Core.factOf(S, id).a} x${c.miss}`).join(', ') || 'none'),
    'Recent wrong answers (answer <- typed): ' + (wrong.map(x => `${Core.factOf(S, x.c)?.a || CLUES.find(c => c.id === x.c)?.a || x.c} <- ${x.y}`).join('; ') || 'none'),
    'Reported facts: ' + (flagged().map(([id, g]) => `${id} (${Core.FACTS[id].a})${g.note ? ': ' + g.note : ''}`).join('; ') || 'none'), `Unlearned facts left: ${Core.unlearned(S)}`,
    `My own facts: ${Object.values(S.custom).filter(c => !c.del).map(c => c.a).join(', ') || 'none'}`].join('\n');
}
const flagged = () => Object.entries(S.flags).filter(([id]) => Core.held(S, id));
function dataPage() {
  const msg = h('p', { role: 'status', id: 'd-msg' });
  const copy = async () => { try { await navigator.clipboard.writeText(summary()); msg.textContent = 'Copied. Paste it into your chat with Claude.'; } catch (e) { msg.textContent = 'The browser blocked copying. Use the download instead.'; } };
  const load = async e => {
    try {
      const d = JSON.parse(await e.target.files[0].text()); if (d.app !== 'trivia-trainer') throw 0;
      const good = o => Object.fromEntries(Object.entries(o || {}).filter(([, v]) => v && typeof v === 'object' && v.ts));
      const before = Object.keys(S.log).length; for (const m of MAPS) Core.merge(S[m], good(d[m]));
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
    flagged().length > 0 && [h('h2', null, 'Reported facts'), h('ul', { class: 'list' }, flagged().map(([id, g]) => h('li', null, h('b', null, Core.FACTS[id].a), h('p', null, Core.FACTS[id].q[0]), g.note && h('p', { class: 'small' }, 'Your note: ' + g.note), btn('It’s fine, ask me again', () => { put('flags', id, { ...g, done: true, ts: Date.now() }); show('data'); }))))]];
}

show('today');
navigator.storage?.persist?.().catch(() => {}); // asks the browser not to clear your progress when space runs low
}
