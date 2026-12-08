# Context for any AI coding assistant

_Give this whole file to an AI (ChatGPT, Claude, Gemini, ...) before asking it to change the game. Last updated 2026-12-08._

## Who you are working with
- **Arin** is the project lead and makes the design decisions. He is a beginner at coding: use plain language, explain any technical word, and keep explanations short.
- The main goal of the project is **learning to direct an AI well**. The game is what we build while practicing.
- **Top priority of the game: deep, realistic tactics.** Every option should be something a real coach would recognize.

## Working between sessions
1. **Get the latest game:** go to https://github.com/mrgromak/soccer-manager, click the green **Code** button, then **Download ZIP**. Unzip it. Open `index.html` in Chrome to play.
2. **Give the AI this file first**, then the game file you want changed (`index.html`, `style.css` or `main.js`), then your request.
3. **Bring it back:** at the next session, bring the changed files plus the AI's list of what it changed. The main project adds the changes in, and you test them.
4. Always start from a fresh download. An old copy can undo newer work.

## Rules for changing the code
1. **Plain HTML, CSS and JavaScript only.** No frameworks, no build tools, no npm, no libraries. It must run on a **Chromebook** by opening `index.html` in Chrome.
2. **Click to pick, click to place.** No dragging.
3. **Small steps.** Make one change Arin can test, then stop.
4. **Don't rewrite or merge everything into one file.** The game is three files: `index.html`, `style.css`, `main.js`. Keep that split.
5. **When you're done, give Arin a short list of exactly what you changed** (which file, which section, what it does now). He brings that list back to the main project so nothing newer gets overwritten.
6. **Don't change things he didn't ask for.** If you think something else should change, suggest it instead.
7. Keep the existing comments. They often say when and why a rule was decided.
8. If an idea is too hard or won't work well, say so plainly and offer a simpler way.

## The files
| File | What's in it |
|---|---|
| `index.html` | The page layout: pitch, buttons, squad area, pop-up windows |
| `style.css` | How it looks. All colors are listed once at the top (`:root`) |
| `main.js` | How it works. Sections have CAPITAL headings: TEST SQUAD, FORMATIONS, THE POSITION CHART, STATS AND POSITIONS, WHAT THE GAME REMEMBERS RIGHT NOW, FORMATION BUTTONS, CLICKING, COMPARE TWO PLAYERS, SORTING THE SQUAD LIST, AVATARS, DRAWING THE SCREEN |

## What the game is
A soccer management game, inspired by EA Sports FC 27 Career Mode, but with **deeper tactics**. Made-up clubs and players in real countries (version 1: the top division of England, Spain, Germany, Italy and France). You manage from the sideline: pick the team, set tactics, play a match, and read a report showing whether your tactics worked. You don't control players in version 1.

## What's built so far (the tactics board)
- **Formations:** 4-2-3-1, 4-3-3, 4-4-2, 3-2-4-1. Our team attacks upward. Changing formation keeps players in the same circle numbers.
- **Pitch:** navy with stripes, wide like FC, tilted back 45°. Players show as circles with avatars, flags and names.
- **Squad:** 34 made-up players (GK 3, CB 5, LB 2, RB 2, LWB 1, RWB 1, CDM 4, CM 3, CAM 3, LM 1, RM 1, LW 2, RW 2, CF 1, ST 3), shown as FC-style cards below the pitch. **Table view** shows every stat, height and weight, and you can sort by any column.
- **Placing players:** click a player, then a circle. Moving a player onto a teammate's circle **swaps** them, so no circle is left empty.
- **Bench:** after 11 starters, you pick 9 bench players and press Submit. Cards then show Starting XI / Bench / Reserves, with a "Change bench" button. A bench player moved onto the pitch swaps with the starter (who goes to the bench). A reserve asks first, and the starter goes to the reserves.
- **Compare two players** side by side (keepers only with keepers).
- **Convert position:** change a player's main position. His new overall is his rating at the new position, and his old position becomes one of his other positions.
- **Clear Board** button.

## Key rules (already decided, don't change without Arin)
- **15 positions:** GK, LB, LWB, CB, RB, RWB, CDM, CM, CAM, LM, RM, LW, RW, CF, ST. Spots on the pitch are named by place and count as one of the 15 (LCB/RCB = CB, LDM/RDM = CDM, LCM/RCM = CM, LAM/RAM = CAM, LF/RF = CF, LS/RS = ST).
- **Stats:** pace, shooting, passing, dribbling, defending, physical (plus a GK stat that is display only for now).
- **Out of position:** a player's main and other positions keep his full overall. Elsewhere he loses rating. The **position chart** in `main.js` lists, for each position, where there's no loss and where there's a small loss (1 to 5). One step beyond the chart is −8, further away is −15. His stats then make the loss bigger or smaller. They are compared with a bar halfway between 85 and his own overall, with a boost of at most +5.
- **Outfield player in goal:** the loss starts at 40, then defending (60%) and physical (40%) move it, at 80% strength. A keeper playing outfield loses a flat 40.
- **Foot rule:** for LB/RB and LW/RW, the player's weaker side is exactly 3 lower than his stronger side.
- **Colors:** background `#070127`; red `#fd0132` (losses, warnings); green `#00ff79` (selected, good); white `#ffffff`.
- **Color-blind safe:** never use color alone. Losses also show as a number under the name, like (−3).
- **Avatars:** happy or neutral faces only, no grey or white hair, no bald heads, hair darker than skin, every player different.
- **Player names** match their nationality.

## What's next (Arin picks the order)
1. **Custom formation** (next). Pick "Custom" and choose any 10 outfield positions. Each position has a fixed spot, and repeated positions stand side by side. At most **1** of each side position (LB, RB, LWB, RWB, LM, RM, LW, RW) and up to **3** of each middle one (CB, CDM, CM, CAM, CF, ST). Players keep their circle numbers when you switch. No saving or naming custom formations yet. _Still to decide: how you pick them (counters with + and −, clicking one at a time, or starting from an existing formation)._
2. Player details side panel.
3. A few made-up clubs and players. Before this, give each player an `id` instead of finding him by his place in the `SQUAD` list.
4. A simple match engine: uses the formation and ratings, and gives a result plus a written summary.
5. Later: player roles (up to 3 choices per situation, in priority order), set pieces, captain, tall player cards, saving your career, transfers, academies (U12 to U21).
