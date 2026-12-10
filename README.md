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
- `tools/`: `render_hd.py` draws every HD pose to a zoomed PNG for review; `hdtool.py` reads and tidies the HD data
- `audio.js`: the soundtrack, sound effects and robot voices, all synthesised with the Web Audio API (no sound files)
- `scene.js`: the room, table, chairs, lighting and the walk-in animation
- `game.js`: daily logic, question flow, saving, results and share text

Progress is saved in the browser's localStorage. The day number counts from 9 December 2026
(No. 1). Days cycle through `DAYS`, so add entries there to add more tables.

## Pixel rules

- The room is designed at 256×144 and scaled up by whole numbers, so every pixel stays square and sharp. On other screen shapes the walls and floor continue past the edges, so the game always fills the window.
- Use a limited palette (the `PX` and `LOOKS` colours) and a 1px dark outline on characters.
- Never smooth or blur. Canvas smoothing is off, and images use `image-rendering: pixelated`.
- UI borders are stepped box-shadows with notched corners. No rounded corners and no soft shadows.
- Motion is snappy: stepped animations (`steps()`), 2–4 frame walk cycles, 1px bobs.
- Classic characters are 16×35 px, built from text grids in `sprites.js` (heads 14 px wide).
- HD characters (`sprites-hd.js`) are 24×38 px with 20 px heads and 3–4 tone colour ramps, lit from the upper left.
  They add breathing while seated and a speaking gesture. Each pose sets a `foot` point that lands on the floor or seat,
  so sprites of different sizes line up. All three Day 1 thinkers are HD. Hobbes and Mill share the `_coat` base
  (coat, trousers, poses) and add their own head and collar; a new thinker can do the same with `"base": "_coat"`.

## Sound

- Music: "Candlelight", an original 16-bar loop in D minor at 72 bpm. It plays muffled on the home screen and opens up when you enter the room.
- Text types onto the screen with robotic voice blips. Each thinker has their own pitch.
- The buttons in the top-right corner turn music and sound effects on or off and switch to full screen.
