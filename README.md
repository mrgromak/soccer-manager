# Soccer Manager

A soccer management game about deep, realistic tactics. Arin leads the project and directs an AI coding assistant to build it. Mr. Gromak is his mentor.

**Play it:** https://mrgromak.github.io/soccer-manager/

## How to see what changed in a session

1. Click **Commits** near the top of this page (the clock icon). Each commit is one saved change, newest first. The message says what it was meant to do.
2. Click a commit to see exactly what changed: **green** lines were added, **red** lines were removed.
3. Good questions to ask: does the change match what you asked for? Did it change anything you didn't ask for?

## What each file does

| File | What it's for |
|---|---|
| `index.html` | The page's layout: what's on the screen (pitch, squad, buttons) |
| `style.css` | How it looks: colors, sizes, the tilted pitch, player cards |
| `main.js` | How it works: the squad, the rules, and what happens when you click |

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
- [ ] Players on the pitch swap places instead of leaving a circle empty
- [ ] Avatars: no grey/white hair or bald heads, hair darker than skin, names match nationalities, happy or neutral faces only

**Next steps (Arin picks the order):**
- [ ] Player details side panel (new screen, part 2)
- [ ] "Convert position" button: change a player's main position, which can change his overall. First decide the rule with a table of 5 to 8 example players.
- [ ] Custom formation: pick any 10 outfield positions
- [ ] A few made-up clubs and players
- [ ] Simple match engine, version 1

**Later:** roles, set pieces, captain, tall player cards, saving your career, injuries, transfers, academies, and more.

## Session log

_Newest first. What was built and tested in each session. If a session built nothing, that's a warning sign: we spent it deciding instead of building._

| Date | What we built |
|---|---|
| 2026-12-08 | (Mr. Gromak, setup) The game code moved to this public repo so Arin can read it. Added this page. |
| 2026-11-30 | Arin's colors (color-blind safe), navy pitch tilted like FC, squad as player cards below the pitch, picking 9 subs with Submit and bench swaps. Players on the pitch swap places. Avatar fixes (to test). |
| 2026-11-16 | Out-of-position rule reworked after Arin's test, Clear Board, sorting by any column, compare two players. 15 positions, 34-player squad, flags, avatars. |
| 2026-10-26 | Put players into positions; ratings change by position (the position chart). |
| 2026-10-19 | Planning: build order, ratings, positions. |
| 2026-10-14 | Planning: decisions for the next tactics board steps. |
| 2026-10-07 | First build: pick a formation and see it on the pitch. |
| 2026-09-29 | Planning: the game vision. |
