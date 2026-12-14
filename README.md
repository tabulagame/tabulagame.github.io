# Tabula

A daily browser game. Three great thinkers sit at a round table with one empty seat: yours.
Each day brings three real-world dilemmas. You give your own answer, then predict how each
thinker would rule. Each thinker then explains their ruling and names the text it comes from.
Over time the game finds your philosophical twin.

## Play

Serve the folder and open it in a browser, for example:

```
python -m http.server 8765 --directory .
```

There's nothing to build. Fonts load from Google Fonts.

## Files

- `index.html`: page layout (home screen, scene, dialog, modals)
- `style.css`: all styling, pixel-style panels and buttons
- `content.js`: thinker profiles (`THINKERS`) and daily tables (`DAYS`)
- `sprites.js`: character pixel art as text grids, plus the sprite builder
- `sprites-hd.js`: second-generation (HD) character art. A thinker listed here is drawn from it instead of `sprites.js`
- `lab.html`: dev page showing each HD thinker beside their old sprite, animated (not linked from the game)
- `tools/`: `render_hd.py` draws every HD pose to a zoomed PNG for review; `preview_hd.py` draws the key poses of a few looks side by side; `hdtool.py` reads and tidies the HD data;
  `check_content.js` checks every day in `content.js` (run `node tools/check_content.js` after editing)
- `og-image.png`: the 1200×630 link-preview picture (Open Graph tags in index.html point to it by its full URL)
- `audio.js`: the soundtrack, sound effects and robot voices, all synthesised with the Web Audio API (no sound files)
- `scene.js`: the room, table, chairs, lighting and the walk-in animation
- `rooms.js`: the other rooms (the Stoa and the Pavilion). Each keeps the library's layout and swaps its palette and pieces; the paintbrush in the top-left corner picks one, saved on the device
- `game.js`: daily logic, question flow, saving, results and share text
- `guest.html`, `guest.js`, `guest.css`, `guests.js`: the Mystery Guest game (see below)
- `exam.html`, `exam.js`, `exam.css`, `exams.js`: the Cross-Examination game (see below)
- `premium.js`: Tabula+, the paid extras (honor system, no server). `STAGE` switches it off / teaser / live (now `'teaser'`: the gold Tabula+ button sits in the middle of the home footer and opens a coming-soon card for anyone without a code); `BUY_URL` is the Stripe Payment Link, which sends buyers back to `/?unlock=CODE`; `HASHES` holds the SHA-256 of each valid code; `PLUS_ROOMS` are the rooms it locks when live. Dev mode counts as Tabula+, and the dev panel can test other stages or show the game as a free player

Visitor counts are on GoatCounter (tabula.goatcounter.com): page views, plus `started` and `finished` events for each table (`archive-started`/`archive-finished` for archive plays). Dev-mode tables and localhost are never counted.

Progress is saved in the browser's localStorage. Tables live in `DAYS` in content.js (45 so far).

## Mystery Guest

A second daily game on its own page (`guest.html`), part of Tabula+. Nothing on the main home screen links to it
(the old keyhole is gone). Players who unlocked it earlier with the password (only its SHA-256 is in `guest.js`)
keep their unlock; with Tabula+ at the teaser stage, everyone else gets the coming-soon card. Dev mode always gets in.
A thinker sits in the back chair as a silhouette, with 10 suspects on the board. The player asks yes/no
questions in five tabs (The Times, The Life, The Good, The State, The Soul), flips suspects down
themselves, and accuses when sure.

- Score = questions asked + 2 for each wrong accusation. "I never spoke on that" answers are free. 3 accusations at most.
- Only one date question (marked with a calendar) per guest.
- Files: `guests.js` (the question bank and one entry per day: mystery, 10 suspects, an answer and a note
  for every question), `guest.js` (the game), `guest.css` (the board). The silhouette comes from
  `getSprite(..., { shadow: true })` in sprites.js, which also leaves off hats (`headHat*` parts).
- Guest No. 1 is Dec 13, 2026 (`GUEST_LAUNCH` in guest.js). When the written guests run out the chair stays
  empty ("New guests are on the way") instead of repeating. Past guests are in its Archive (`?no=N`); dev mode plays any with `?guest=N`.
- Rules for a new guest: the mystery must not sit at that day's main table, most suspects share the mystery's era or school,
  the mystery's silhouette must not give them away, and every answer's note should name its source. Run `node tools/check_guests.js` after editing.
- Saves live under `tabula.guest.v1` in localStorage, including games in progress. GoatCounter events: `guest-started`, `guest-asked`, `guest-solved`, `guest-stumped`.

## Cross-Examination

A second Tabula+ one-on-one on its own page (`exam.html`). It is Tabula+ only: no password opens it, only a Tabula+
unlock (or dev mode). Everyone else gets the Tabula+ panel when they tap "Take the stand". The Tabula+ panel links to it. One thinker from that day's main table sits in the back chair and asks
5–6 questions. Each answer goes on "the record". When two answers clash, the examiner catches you: pick the one
distinction of three that makes both answers true (free), or take an answer back (1 candle). A weak distinction
costs a candle and you still have to take one back. A "press" is a hard consequence with no contradiction:
stand by it, or change your mind for free. You start with 5 candles; the examination ends early if they all go out.

- The verdict shows the candles kept, a square for each catch or press, the examiner's closing line, and every
  question with your answer, the examiner's own and a sourced note.
- `exams.js` holds one entry per day from `EXAM_LAUNCH` (Dec 15, 2026) in exam.js: No. 1 Rousseau, 2 Kant,
  3 Gandhi, 4 Mill, 5 Epicurus (tables No. 7–11). The format is described at the top of the file. When they run out the chair
  stays empty. Archive `?no=N`; dev `?exam=N`.
- Rules for a new examination: every way of answering springs at least one trap; a distinction that holds must
  really reconcile both answers (even if the examiner disagrees with it), and each weak one's reply says why it fails.
  Run `node tools/check_exams.js` after editing.
- Saves live under `tabula.exam.v1`, including examinations in progress. GoatCounter events: `exam-started`,
  `exam-answered`, `exam-finished`, `exam-snuffed`.

**Special editions:** a table can set `edition` (e.g. `'America'`) and `tagline` in `DAYS`. The home screen then stamps
an edition tag on the logo, swaps in the tagline, and the share text names the edition. No. 29 is the America edition
(Gill, Massie, Withers).

**Before launch** (`DAILY = false` at the top of game.js) every player gets table No. 1 and it does not
change by date. To start daily tables, set `DAILY = true` and `LAUNCH` to the date of No. 1; tables then
cycle through `DAYS` one per day.

**Dev mode:** the Dev button in the top-left corner (next to the paintbrush) asks for a code (stored only as a SHA-256 hash in game.js).
Once unlocked in a browser, it opens a picker for every table (`?table=N`). Dev plays are never saved.
It is a convenience lock, not security: the tables are in content.js for anyone who reads the code.

Content rules: every dilemma must split the panel three ways (each thinker picks a different option),
vary which letter each thinker picks, base each ruling on the thinker's own writing and cite it,
and avoid partisan hot-button issues.

## Pixel rules

- The room is designed at 256×144 and scaled up by whole numbers, so every pixel stays square and sharp. On other screen shapes the walls and floor continue past the edges, so the game always fills the window.
- Use a limited palette (the `PX` and `LOOKS` colours) and a 1px dark outline on characters.
- Never smooth or blur. Canvas smoothing is off, and images use `image-rendering: pixelated`.
- UI borders are stepped box-shadows with notched corners. No rounded corners and no soft shadows.
- Motion is snappy: stepped animations (`steps()`), 2–4 frame walk cycles, 1px bobs.
- Classic characters are 16×35 px, built from text grids in `sprites.js` (heads 14 px wide).
- HD characters (`sprites-hd.js`) are 24×38 px with 20 px heads and 3–4 tone colour ramps, lit from the upper left.
  They add breathing while seated and a speaking gesture. Each pose sets a `foot` point that lands on the floor or seat,
  so sprites of different sizes line up. Finished HD art: Confucius, Hobbes, Mill (No. 1), Kant, Laozi, Machiavelli (No. 2), Plato, Mozi, Aristotle (No. 3),
  Han Fei, Mencius, Locke (No. 4), Bentham, Burke, Wollstonecraft (No. 5), Thoreau, Socrates, Arendt (No. 6),
  Rousseau, Kautilya, Smith (No. 7): every current thinker. Wollstonecraft wears the robe body as a gown; Socrates is barefoot.
  Robe looks can hide the jade pendant by overriding `frontUpper`/`frontUpperGesture` (Plato, Mozi, Aristotle do). Everyone else gets a
  stand-in (the shared robe or coat body plus a generic head, coloured from `THINKERS[id].sprite`) until drawn. Hobbes and Mill share the `_coat` base
  (coat, trousers, poses) and add their own head and collar; a new thinker can do the same with `"base": "_coat"`.

## Sound

- Music: "Candlelight", an original 16-bar loop in D minor at 72 bpm. It plays muffled on the home screen and opens up when you enter the room.
- Text types onto the screen with robotic voice blips. Each thinker has their own pitch.
- The buttons in the top-right corner turn music and sound effects on or off and switch to full screen.

**Caching:** GitHub Pages lets browsers keep files for 10 minutes. index.html loads every script and
style.css with `?v=N`; bump N on each push so players never mix old and new files.
