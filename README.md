# Soccer Manager

A soccer management game about deep, realistic tactics. Arin leads the project and directs an AI coding assistant to build it. Mr. Gromak is his mentor.

**Play it:** https://mrgromak.github.io/soccer-manager/

## How to see what changed in a session

1. Click **Commits** near the top of this page (the clock icon). Each commit is one saved change, newest first. The message says what it was meant to do.
2. Click a commit to see exactly what changed: **green** lines were added, **red** lines were removed.
3. Good questions to ask: does the change match what you asked for? Did it change anything you didn't ask for?

## Working on the game between sessions (with another AI)

1. **Get the latest game:** on this page, click the green **Code** button, then **Download ZIP**. Unzip it. Open `index.html` in Chrome to play.
2. **Give the AI `AI-CONTEXT.md` first**, then the game file you want changed (`index.html`, `style.css` or `main.js`), then your request.
3. **Bring it back:** put the changed files plus the AI's list of what it changed in your shared Google Drive folder before the next session. The main project adds the changes in, and you test them.
4. Always start from a fresh download. An old copy can undo newer work.

## What each file does

| File | What it's for |
|---|---|
| `index.html` | The page's layout: what's on the screen (pitch, squad, buttons) |
| `style.css` | How it looks: colors, sizes, the tilted pitch, player cards |
| `main.js` | How it works: the squad, the rules, and what happens when you click |
| `AI-CONTEXT.md` | Context for any AI coding assistant (like ChatGPT) before it changes the game. See "Working on the game between sessions" above. |

`main.js` is split into sections with headings in CAPITALS. To jump to one, open the file and search for its heading (Ctrl+F):

- **TEST SQUAD**: the 34 made-up players
- **FORMATIONS**: where the 11 spots are for each formation
- **THE POSITION CHART** and **STATS AND POSITIONS**: how much rating a player loses out of position
- **CLICKING**: picking and placing players, and the bench
- **COMPARE TWO PLAYERS**, **SORTING THE SQUAD LIST**, **AVATARS**
- **DRAWING THE SCREEN**: puts everything on the page

## Now, next, and to test

**Now:** Phase 1, the first playable version. Goal: pick your team, set your tactics, play a match, and read a report that shows whether your tactics worked.

**Waiting for Arin to test:**
- [x] Custom formation: click Custom, then click positions one at a time (Undo removes the last). Max 1 of each side position, up to 3 of each middle one
- [x] Players on the pitch swap places instead of leaving a circle empty
- [x] Arin's own changes, added to the game today: "Convert position" button (pick a player, then Convert position), height and weight columns in the table with unit switches (CM/IN, KG/LBS), left/right foot rule (the weaker side is 3 OVR lower for LB/RB and LW/RW), Kovacic is now a CDM
- [x] Avatars: no grey/white hair or bald heads, hair darker than skin, names match nationalities, happy or neutral faces only

**Next steps (Arin picks the order):**
- [ ] Player details side panel (new screen, part 2)
- [ ] A few made-up clubs and players
- [ ] Simple match engine, version 1

**Later:** roles, set pieces, captain, tall player cards, saving your career, injuries, transfers, academies, and more.

## Session log

_Newest first. What was built and tested in each session. If a session built nothing, that's a warning sign: we spent it deciding instead of building._

| Date | What we built |
|---|---|
| 2026-12-08 | Arin's own changes (made with ChatGPT) added to the game and tested: Convert position button, height and weight in the table with unit switches, left/right foot rule, Kovacic as a CDM, position label hidden on occupied circles. Custom formation: click positions one at a time, with Undo (tested). A context document for other AIs (`AI-CONTEXT.md`). Also: (Mr. Gromak, setup) The game code moved to this public repo so Arin can read it. Added this page. |
| 2026-11-30 | Arin's colors (color-blind safe), navy pitch tilted like FC, squad as player cards below the pitch, picking 9 subs with Submit and bench swaps. Players on the pitch swap places. Avatar fixes (to test). |
| 2026-11-16 | Out-of-position rule reworked after Arin's test, Clear Board, sorting by any column, compare two players. 15 positions, 34-player squad, flags, avatars. |
| 2026-10-26 | Put players into positions; ratings change by position (the position chart). |
| 2026-10-19 | Planning: build order, ratings, positions. |
| 2026-10-14 | Planning: decisions for the next tactics board steps. |
| 2026-10-07 | First build: pick a formation and see it on the pitch. |
| 2026-09-29 | Planning: the game vision. |
