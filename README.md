# Trivia trainer

A private trivia site: short lessons, typed recall, and reviews spaced further and further apart.
It works as soon as it is online. Your progress stays in your own browser.

## Put it on GitHub Pages (about 5 minutes)

1. On GitHub, create a new **public** repository, for example `trivia-trainer`.
2. Choose **Add file > Upload files** and drag in everything from this folder. Commit.
3. Go to **Settings > Pages**. Under "Deploy from a branch", pick `main` and `/ (root)`, then save.
4. After a minute or two the site is at `https://YOUR-USERNAME.github.io/trivia-trainer/`.

Anyone with that address can open the site and read the facts. They can't see your progress.

## Your data

Your progress is saved only in the browser you use. There is no account, no database and no tracking, and the site
loads nothing from other companies: `index.html` tells the browser to block every outside connection.
GitHub hosts the page, so it can see that the page was visited, but it never receives your progress.

That also means nobody can restore it for you. Clearing this site's data in the browser erases it, so download a copy
about once a week. The Today page reminds you after 7 days.

**To move between devices:** on the Data page, press **Download my data**, send the file to the other device, and
press **Load a file** there. Loading merges: nothing is deleted, and where both devices have a result for the same fact,
the newer one is kept. Don't upload these files to GitHub, because a public repository would make them public.

## How it decides what you see

- **Reviews:** 1, 3, 7, 14, 30, 60, 120, then 240 days apart. A miss comes back tomorrow and drops two levels.
  A correct blind guess doesn't move up.
- **New facts:** up to 5 a day, from one block at a time, switching between your two active subjects.
- **Daily time:** 10, 20 or 30 minutes, set under Progress. Reviews, new facts (5, 8 or 12 a day) and the backlog limit
  (30, 60 or 90 reviews due) change together. Above that limit, new facts pause.
- **New blocks:** each starts with a pretest. A block is passed when you remember 85% (11 of 12) on a later day. A pass is kept.
- **Subjects:** two are active at a time. After two blocks, a subject gives its place to the one furthest behind.
  "Do next" under Progress puts a subject at the front of the line.
- **Mistakes:** "Something's wrong with this fact" lets you correct it on the spot, or report it so it stops being asked.
  A correction is used until that fact changes in an uploaded file; then the file wins.
- **Mock tests:** 50 clues, 15 seconds each, never used in lessons. They don't affect your reviews unless you add a miss.
- **Reports:** results before December 29, 2026 are left out of Progress and the summary. Change the day under Data.
- A day ends at 3 am.

## Adding facts without any files

Under **Add** you can add single facts, or a whole block by pasting lines like this:

    clue | answer | other answers | explanation

Those stay in your browser with your progress, and are included when you download your data.

## Adding content

Facts are in separate files, one per subject or pack: `content-science.js`, `content-myth.js` and so on.
GitHub Pages can't list its own files, so `blocks.js` names the ones to load, in the order subjects start.

1. On GitHub, choose **Add file > Upload files**.
2. Drag in the new `content-....js` file **and** the updated `blocks.js`. Commit.
3. Wait up to about ten minutes for the site to refresh.

Nothing else changes, and your progress is never in these files. If a file is missing or broken, the site skips it,
says so on the Today page, and keeps working.

### Format, for whoever writes the facts

```js
ADD({ track: 'myth', name: 'Myth and religion', blocks: [      // the same track in a second file adds to that subject
  { id: 'myth1', name: 'Heroes, Muses and gods', facts: [      // 12 facts per block
    { id: 'myth1-perseus',                                     // block id, dash, short name; never change it later
      a: 'Perseus', alts: [], no: [],                          // answer; also accept; never accept
      kind: 'a Greek hero',                                    // what the clue asks for; shown as a nudge
      pair: 'myth1-hercules',                                  // optional: an earlier fact it gets mixed up with
      q: ['clue', 'clue', 'clue'],                             // three different ways in to the same answer
      why: 'One or two sentences that make it stick.' } ] } ] });
```

Worked clues are in `clues.js` and mock tests are in `tests.js`; both files start with a note on their format.

Run `node check.js` in this folder before uploading. It finds duplicates, clashes and format mistakes, but not wrong facts.
