// ---------------------------------------------------------------
// TEST SQUAD (made up): 34 players like a pro squad (decided 2026-11-16):
// GK 3, CB 5, LB 2, RB 2, LWB 1, RWB 1, CDM 4, CM 3, CAM 3, LM 1, RM 1,
// LW 2, RW 2, CF 1, ST 3. Average overall about 81 (like a top club:
// stars 88-91, regulars 80-87, backups 76-79, young players 71-74,
// third keeper 70), average age 25.5.
// nat = nationality (3-letter code, see NATIONS)
// pos = main position, other = other positions he can play
// ovr = overall rating, pot = potential
// stats = pace, shooting, passing, dribbling, defending, physical
// ---------------------------------------------------------------
const SQUAD = [
  { name: "Matias Cantero",     pos: "GK",  other: [],              ovr: 88, pot: 90, age: 24, foot: "R", nat: "ARG", heightCm: 196, weightKg: 92, stats: { pac: 48, sho: 32, pas: 60, dri: 50, def: 42, phy: 68 } },
  { name: "Theo Price",          pos: "GK",  other: [],              ovr: 80, pot: 88, age: 23, foot: "R", nat: "ENG", heightCm: 191, weightKg: 88, stats: { pac: 42, sho: 28, pas: 53, dri: 42, def: 30, phy: 71 } },
  { name: "Dario Orsini",        pos: "GK",  other: [],              ovr: 70, pot: 70, age: 34, foot: "R", nat: "ITA", heightCm: 194, weightKg: 89, stats: { pac: 38, sho: 20, pas: 45, dri: 36, def: 26, phy: 56 } },
  { name: "Aiden Rinaldi",       pos: "LWB", other: ["LB"],          ovr: 79, pot: 79, age: 32, foot: "L", nat: "USA", heightCm: 178, weightKg: 72, stats: { pac: 87, sho: 56, pas: 74, dri: 79, def: 70, phy: 74 } },
  { name: "Felix Duarte",        pos: "LB",  other: ["CB"],   ovr: 85, pot: 85, age: 31, foot: "L", nat: "POR", heightCm: 181, weightKg: 74, stats: { pac: 93, sho: 62, pas: 86, dri: 78, def: 91, phy: 80 } },
  { name: "Davi Cardoso",           pos: "LB",  other: ["CB", "LWB"],  ovr: 83, pot: 90, age: 23, foot: "L", nat: "BRA", heightCm: 179, weightKg: 72, stats: { pac: 81, sho: 60, pas: 82, dri: 79, def: 82, phy: 80 } },
  { name: "Teo Hoffer",          pos: "CB", other: [],   ovr: 72, pot: 85, age: 17, foot: "L", nat: "GER", heightCm: 186, weightKg: 79, stats: { pac: 56, sho: 36, pas: 65, dri: 59, def: 79, phy: 74 } },
  { name: "Andras Szabo",        pos: "CB", other: [],   ovr: 84, pot: 86, age: 25, foot: "R", nat: "HUN", heightCm: 191, weightKg: 86, stats: { pac: 66, sho: 49, pas: 71, dri: 65, def: 89, phy: 88 } },
  { name: "Filip Kowal",          pos: "CB",  other: [],         ovr: 87, pot: 87, age: 32, foot: "R", nat: "POL", heightCm: 193, weightKg: 91, stats: { pac: 75, sho: 49, pas: 81, dri: 75, def: 94, phy: 92 } },
  { name: "Rory Pearson",         pos: "CB", other: [],         ovr: 71, pot: 88, age: 17, foot: "R", nat: "ENG", heightCm: 188, weightKg: 80, stats: { pac: 65, sho: 27, pas: 53, dri: 58, def: 77, phy: 79 } },
  { name: "Abel Kirby",          pos: "CB", other: [],   ovr: 78, pot: 78, age: 34, foot: "R", nat: "ENG", heightCm: 190, weightKg: 87, stats: { pac: 67, sho: 35, pas: 61, dri: 64, def: 87, phy: 83 } },
  { name: "Julien Pellegrin",     pos: "RB",  other: ["CB"],   ovr: 84, pot: 91, age: 20, foot: "R", nat: "FRA", heightCm: 180, weightKg: 73, stats: { pac: 91, sho: 60, pas: 86, dri: 84, def: 83, phy: 82 } },
  { name: "Iker Morales",           pos: "RB",  other: ["RWB"],         ovr: 72, pot: 87, age: 17, foot: "R", nat: "ESP", heightCm: 176, weightKg: 68, stats: { pac: 77, sho: 52, pas: 70, dri: 76, def: 73, phy: 68 } },
  { name: "Gabriel Vukovic",       pos: "RWB", other: ["RM"],          ovr: 84, pot: 84, age: 27, foot: "R", nat: "CRO", heightCm: 179, weightKg: 73, stats: { pac: 92, sho: 69, pas: 85, dri: 92, def: 82, phy: 79 } },
  { name: "Femi Calloway",       pos: "CDM", other: [],         ovr: 88, pot: 88, age: 25, foot: "R", nat: "ENG", heightCm: 189, weightKg: 86, stats: { pac: 82, sho: 62, pas: 87, dri: 82, def: 91, phy: 96 } },
  { name: "Tariq Lemaire",       pos: "CDM", other: [],         ovr: 79, pot: 79, age: 34, foot: "L", nat: "FRA", heightCm: 186, weightKg: 83, stats: { pac: 64, sho: 63, pas: 78, dri: 75, def: 80, phy: 76 } },
  { name: "Bruno Quintero",      pos: "CDM", other: [],  ovr: 72, pot: 84, age: 18, foot: "R", nat: "COL", heightCm: 184, weightKg: 77, stats: { pac: 59, sho: 57, pas: 73, dri: 63, def: 75, phy: 68 } },
  { name: "Tomas Kovacic",       pos: "CDM", other: ["CM"], ovr: 89, pot: 89, age: 28, foot: "R", nat: "CRO", heightCm: 182, weightKg: 77, stats: { pac: 89, sho: 75, pas: 86, dri: 92, def: 78, phy: 84 } },
  { name: "Joaquin Navarro",       pos: "LM",  other: ["LW"],          ovr: 82, pot: 82, age: 28, foot: "L", nat: "ARG", heightCm: 181, weightKg: 74, stats: { pac: 89, sho: 79, pas: 89, dri: 86, def: 67, phy: 77 } },
  { name: "Mads Dahl",        pos: "CM", other: [],   ovr: 78, pot: 78, age: 34, foot: "L", nat: "DEN", heightCm: 183, weightKg: 75, stats: { pac: 75, sho: 75, pas: 83, dri: 77, def: 61, phy: 74 } },
  { name: "Ognjen Ivanic",        pos: "CM", other: [],          ovr: 73, pot: 86, age: 19, foot: "R", nat: "SRB", heightCm: 180, weightKg: 71, stats: { pac: 65, sho: 67, pas: 76, dri: 74, def: 67, phy: 65 } },
  { name: "Erik Halvorsen",      pos: "CM",  other: [],  ovr: 83, pot: 83, age: 31, foot: "R", nat: "NOR", heightCm: 184, weightKg: 77, stats: { pac: 79, sho: 81, pas: 83, dri: 84, def: 65, phy: 74 } },
  { name: "Lenny Ferrand",       pos: "RM",  other: ["RWB", "RW"],   ovr: 85, pot: 85, age: 29, foot: "R", nat: "FRA", heightCm: 182, weightKg: 74, stats: { pac: 83, sho: 83, pas: 88, dri: 82, def: 66, phy: 81 } },
  { name: "Ruben Rademaker",    pos: "LW",  other: ["CAM"],         ovr: 84, pot: 89, age: 22, foot: "R", nat: "NED", heightCm: 178, weightKg: 71, stats: { pac: 85, sho: 86, pas: 84, dri: 86, def: 50, phy: 74 } },
  { name: "Pablo Arroyo",       pos: "LW",  other: ["CAM", "LM"],   ovr: 73, pot: 88, age: 17, foot: "R", nat: "ESP", heightCm: 173, weightKg: 65, stats: { pac: 74, sho: 67, pas: 75, dri: 74, def: 33, phy: 59 } },
  { name: "Callum McAllister",     pos: "CAM", other: [],  ovr: 78, pot: 78, age: 33, foot: "R", nat: "SCO", heightCm: 177, weightKg: 71, stats: { pac: 72, sho: 75, pas: 77, dri: 80, def: 44, phy: 67 } },
  { name: "Adrien Falco",        pos: "CAM", other: [],         ovr: 74, pot: 88, age: 17, foot: "R", nat: "FRA", heightCm: 174, weightKg: 65, stats: { pac: 74, sho: 78, pas: 75, dri: 73, def: 36, phy: 59 } },
  { name: "Owen Moreno",         pos: "CAM", other: [],         ovr: 89, pot: 89, age: 31, foot: "R", nat: "USA", heightCm: 179, weightKg: 73, stats: { pac: 81, sho: 82, pas: 93, dri: 97, def: 53, phy: 77 } },
  { name: "Tiago Teixeira",      pos: "RW",  other: ["RM", "CAM"],   ovr: 74, pot: 87, age: 18, foot: "L", nat: "POR", heightCm: 175, weightKg: 67, stats: { pac: 77, sho: 75, pas: 70, dri: 83, def: 36, phy: 58 } },
  { name: "Jakob Haugland",      pos: "RW",  other: ["RM"],          ovr: 87, pot: 87, age: 30, foot: "R", nat: "NOR", heightCm: 178, weightKg: 72, stats: { pac: 87, sho: 91, pas: 83, dri: 87, def: 47, phy: 71 } },
  { name: "Jonas Brandt",        pos: "CF",  other: [],    ovr: 90, pot: 91, age: 25, foot: "R", nat: "GER", heightCm: 185, weightKg: 80, stats: { pac: 97, sho: 88, pas: 94, dri: 97, def: 43, phy: 84 } },
  { name: "Eoin Brennan",       pos: "ST",  other: [],    ovr: 91, pot: 93, age: 27, foot: "R", nat: "IRL", heightCm: 191, weightKg: 88, stats: { pac: 98, sho: 98, pas: 81, dri: 83, def: 44, phy: 98 } },
  { name: "Hugo Grieve",         pos: "ST",  other: [],    ovr: 80, pot: 87, age: 21, foot: "R", nat: "ENG", heightCm: 188, weightKg: 83, stats: { pac: 78, sho: 86, pas: 69, dri: 81, def: 39, phy: 86 } },
  { name: "Isaac Hale",           pos: "ST",  other: [],    ovr: 85, pot: 85, age: 24, foot: "R", nat: "ENG", heightCm: 186, weightKg: 81, stats: { pac: 85, sho: 83, pas: 75, dri: 86, def: 36, phy: 86 } },
];

// Nationality codes, full names and flags (decided 2026-11-16).
const NATIONS = {
  ARG: { name: "Argentina", flag: "🇦🇷" },
  BRA: { name: "Brazil", flag: "🇧🇷" },
  COL: { name: "Colombia", flag: "🇨🇴" },
  CRO: { name: "Croatia", flag: "🇭🇷" },
  DEN: { name: "Denmark", flag: "🇩🇰" },
  ENG: { name: "England", flag: "🏴\u{E0067}\u{E0062}\u{E0065}\u{E006E}\u{E0067}\u{E007F}" },
  ESP: { name: "Spain", flag: "🇪🇸" },
  FRA: { name: "France", flag: "🇫🇷" },
  GER: { name: "Germany", flag: "🇩🇪" },
  HUN: { name: "Hungary", flag: "🇭🇺" },
  IRL: { name: "Ireland", flag: "🇮🇪" },
  ITA: { name: "Italy", flag: "🇮🇹" },
  NED: { name: "Netherlands", flag: "🇳🇱" },
  NOR: { name: "Norway", flag: "🇳🇴" },
  POL: { name: "Poland", flag: "🇵🇱" },
  POR: { name: "Portugal", flag: "🇵🇹" },
  SCO: { name: "Scotland", flag: "🏴\u{E0067}\u{E0062}\u{E0073}\u{E0063}\u{E0074}\u{E007F}" },
  SRB: { name: "Serbia", flag: "🇷🇸" },
  USA: { name: "United States", flag: "🇺🇸" },
};

// ---------------------------------------------------------------
// FORMATIONS. Each one is a list of 11 spots.
// x = how far across the pitch (0 = left touchline, 100 = right)
// y = how far up the pitch (0 = the goal we attack, 100 = our goal)
// ---------------------------------------------------------------
const GK = { label: "GK", x: 50, y: 92 };

const FORMATIONS = {
  "4-2-3-1": [
    GK,
    { label: "LB", x: 15, y: 72 },
    { label: "LCB", x: 37, y: 76 },
    { label: "RCB", x: 63, y: 76 },
    { label: "RB", x: 85, y: 72 },
    { label: "LDM", x: 37, y: 58 },
    { label: "RDM", x: 63, y: 58 },
    { label: "LW", x: 15, y: 35 },
    { label: "CAM", x: 50, y: 38 },
    { label: "RW", x: 85, y: 35 },
    { label: "ST", x: 50, y: 15 },
  ],
  "4-3-3": [
    GK,
    { label: "LB", x: 15, y: 72 },
    { label: "LCB", x: 37, y: 76 },
    { label: "RCB", x: 63, y: 76 },
    { label: "RB", x: 85, y: 72 },
    { label: "CM", x: 50, y: 60 },
    { label: "LCM", x: 30, y: 47 },
    { label: "RCM", x: 70, y: 47 },
    { label: "LW", x: 15, y: 25 },
    { label: "ST", x: 50, y: 15 },
    { label: "RW", x: 85, y: 25 },
  ],
  "4-4-2": [
    GK,
    { label: "LB", x: 15, y: 72 },
    { label: "LCB", x: 37, y: 76 },
    { label: "RCB", x: 63, y: 76 },
    { label: "RB", x: 85, y: 72 },
    { label: "LM", x: 15, y: 48 },
    { label: "LCM", x: 38, y: 52 },
    { label: "RCM", x: 62, y: 52 },
    { label: "RM", x: 85, y: 48 },
    { label: "LS", x: 38, y: 18 },
    { label: "RS", x: 62, y: 18 },
  ],
  "3-2-4-1": [
    GK,
    { label: "LCB", x: 25, y: 75 },
    { label: "CB", x: 50, y: 78 },
    { label: "RCB", x: 75, y: 75 },
    { label: "LDM", x: 37, y: 60 },
    { label: "RDM", x: 63, y: 60 },
    { label: "LW", x: 12, y: 32 },
    { label: "LAM", x: 37, y: 38 },
    { label: "RAM", x: 63, y: 38 },
    { label: "RW", x: 88, y: 32 },
    { label: "ST", x: 50, y: 15 },
  ],
};

// ---------------------------------------------------------------
// CUSTOM FORMATION (Arin, 2026-10-19 and 2026-12-08)
// Click "Custom", then click positions one at a time to add them.
// Each position has a fixed spot. Side positions: at most 1 each.
// Middle positions: up to 3 each, standing side by side.
// ---------------------------------------------------------------
const CUSTOM_SIZE = 10; // 10 outfield players (the GK is always there)

// Side positions: one fixed spot each.
const SIDE_SPOTS = {
  LB: { x: 15, y: 72 }, RB: { x: 85, y: 72 },
  LWB: { x: 12, y: 58 }, RWB: { x: 88, y: 58 },
  LM: { x: 15, y: 46 }, RM: { x: 85, y: 46 },
  LW: { x: 15, y: 28 }, RW: { x: 85, y: 28 },
};

// Middle positions: how far up the pitch, and the spot names when there are
// 2 (left, right) or 3 (left, right, then the middle one).
const MIDDLE_SPOTS = {
  CB:  { y: 76, names: ["LCB", "RCB", "CB"] },
  CDM: { y: 60, names: ["LDM", "RDM", "CDM"] },
  CM:  { y: 48, names: ["LCM", "RCM", "CM"] },
  CAM: { y: 36, names: ["LAM", "RAM", "CAM"] },
  CF:  { y: 25, names: ["LF", "RF", "CF"] },
  ST:  { y: 14, names: ["LS", "RS", "ST"] },
};
const MIDDLE_MAX = 3;

// The order the buttons appear in, from the back to the front.
const CUSTOM_BUTTONS = ["LB", "CB", "RB", "LWB", "CDM", "RWB", "LM", "CM", "RM", "CAM", "LW", "CF", "RW", "ST"];

let customPicks = []; // the positions picked so far, in the order they were clicked

// How many more of this position can be added?
function canAddCustom(position) {
  if (customPicks.length >= CUSTOM_SIZE) return false;
  const already = customPicks.filter((p) => p === position).length;
  return MIDDLE_SPOTS[position] ? already < MIDDLE_MAX : already < 1;
}

// Turn the picks into spots on the pitch. Circle numbers follow the click order,
// so the 1st pick is circle 1, the 2nd is circle 2, and so on.
function customSpots() {
  return [GK, ...customPicks.map((position, i) => {
    if (SIDE_SPOTS[position]) return { label: position, ...SIDE_SPOTS[position] };
    const middle = MIDDLE_SPOTS[position];
    const howMany = customPicks.filter((p) => p === position).length;
    const which = customPicks.slice(0, i).filter((p) => p === position).length; // 0 = first of these
    if (howMany === 1) return { label: position, x: 50, y: middle.y };
    const x = [37, 63, 50][which];
    const wideX = howMany === 3 ? [28, 72, 50][which] : x;
    // A third CB stands a little deeper, like the 3-2-4-1.
    const y = position === "CB" && which === 2 ? middle.y + 2 : middle.y;
    return { label: middle.names[which], x: wideX, y };
  })];
}

// The spots of whichever formation is picked now.
function currentSpots() {
  return currentFormation === "Custom" ? customSpots() : FORMATIONS[currentFormation];
}

// ---------------------------------------------------------------
// THE POSITION CHART (briefs/tactics-board.md), 15 positions (2026-11-16)
// none  = he can play these with no overall loss
// small = he can play these with a small loss (1 to 5)
// ---------------------------------------------------------------
const CHART = {
  GK:  { none: [], small: [] },
  LB:  { none: ["LWB", "CB"], small: ["RB", "RWB", "LM", "LW"] },
  LWB: { none: ["LB", "LM"], small: ["CB", "RB", "RWB", "LW"] },
  CB:  { none: [], small: ["LB", "RB", "LWB", "RWB", "CDM"] },
  RB:  { none: ["RWB", "CB"], small: ["LB", "LWB", "RM", "RW"] },
  RWB: { none: ["RB", "RM"], small: ["LB", "LWB", "CB", "RW"] },
  CDM: { none: [], small: ["CB", "CM"] },
  CM:  { none: [], small: ["CDM", "CAM"] },
  CAM: { none: [], small: ["CM", "CF"] },
  LM:  { none: ["LWB", "LW"], small: ["LB", "CM", "RM"] },
  RM:  { none: ["RWB", "RW"], small: ["RB", "CM", "LM"] },
  LW:  { none: ["LM", "CAM"], small: ["LB", "LWB", "RW"] },
  RW:  { none: ["RM", "CAM"], small: ["RB", "RWB", "LW"] },
  CF:  { none: [], small: ["CAM", "ST"] },
  ST:  { none: [], small: ["CF"] },
};

// Spots on the pitch are named by place (LCB, RCB, LS, RS, ...).
// Each spot is played as one of the 15 positions (decided 2026-11-16).
// Normalize both pitch-slot labels and player position labels to the same
// base position. This makes LDM/RDM count as CDM, LCM/RCM as CM, etc.
const POSITION_ALIASES = {
  LCB: "CB", RCB: "CB",
  LDM: "CDM", RDM: "CDM",
  LCM: "CM", RCM: "CM",
  LAM: "CAM", RAM: "CAM",
  LF: "CF", RF: "CF",
  LS: "ST", RS: "ST",
};
function positionOf(position) {
  const normalized = String(position ?? "").trim().toUpperCase();
  return POSITION_ALIASES[normalized] || normalized;
}

// ---------------------------------------------------------------
// STATS AND POSITIONS (step 2c)
// Every position belongs to a family. Each family has a recipe:
// how much each stat matters there (adds up to 1).
// ---------------------------------------------------------------
const STAT_NAMES = ["pac", "sho", "pas", "dri", "def", "phy"];

// ---------------------------------------------------------------
// GOALKEEPING STAT AND DETAILED STATS (decided 2026-11-16)
// Every player also gets a GK stat (shown as the 7th stat column) and
// detailed stats under each category (only shown in Compare Players).
// They're made up from his main stats, the same way every time, and
// each category's details average out to its main stat.
// ---------------------------------------------------------------
const LIST_STATS = [...STAT_NAMES, "gk"]; // the 7 stat columns

const DETAILED_STATS = {
  pac: ["Sprint speed", "Acceleration"],
  sho: ["Finishing", "Attack position", "Shot power", "Long shots", "Penalties", "Volleys"],
  pas: ["Vision", "Crossing", "FK accuracy", "Long passing", "Short passing", "Curve"],
  dri: ["Agility", "Balance", "Reactions", "Composure", "Ball control", "Dribbling"],
  def: ["Interceptions", "Heading accuracy", "Defensive awareness", "Standing tackle", "Sliding tackle"],
  phy: ["Jumping", "Stamina", "Strength", "Aggression"],
  gk: ["GK Diving", "GK Handling", "GK Kicking", "GK Positioning", "GK Reflexes"],
};

// A made-up number between min and max that is always the same for the same text.
function steadyNumber(text, min, max) {
  let n = 7;
  for (const letter of text) n = (n * 31 + letter.charCodeAt(0)) % 100003;
  return min + (n % (max - min + 1));
}

for (const player of SQUAD) {
  // GK stat: keepers are close to their overall, outfielders 5 to 15.
  player.stats.gk = player.pos === "GK"
    ? Math.min(99, player.ovr + steadyNumber(player.name + "gk", -2, 2))
    : steadyNumber(player.name + "gk", 5, 15);

  // Detailed stats: his main stat, plus or minus up to 8, then evened out
  // so they average to the main stat.
  player.details = {};
  for (const category of LIST_STATS) {
    const names = DETAILED_STATS[category];
    const ups = names.map((name) => steadyNumber(player.name + name, -8, 8));
    const average = ups.reduce((a, b) => a + b, 0) / ups.length;
    player.details[category] = names.map((name, i) =>
      Math.max(1, Math.min(99, Math.round(player.stats[category] + ups[i] - average))));
  }
}

// Which stats recipe each position uses.
const FAMILY = {
  GK: "gk", LB: "fb", RB: "fb", LWB: "wb", RWB: "wb", CB: "cb", CDM: "dm",
  CM: "cm", CAM: "am", LM: "wm", RM: "wm", LW: "wg", RW: "wg", CF: "fw", ST: "st",
};

//                pac   sho   pas   dri   def   phy
const RECIPE = {
  gk: [0.00, 0.00, 0.00, 0.00, 0.60, 0.40], // outfield player in goal (AI guess)
  fb: [0.30, 0.00, 0.15, 0.10, 0.35, 0.10], // fullback
  wb: [0.30, 0.00, 0.20, 0.15, 0.25, 0.10], // wing-back
  cb: [0.10, 0.00, 0.10, 0.00, 0.50, 0.30], // center back
  dm: [0.10, 0.00, 0.35, 0.00, 0.35, 0.20], // holding mid
  cm: [0.00, 0.15, 0.40, 0.20, 0.15, 0.10], // central mid
  am: [0.10, 0.25, 0.35, 0.30, 0.00, 0.00], // attacking mid
  wm: [0.30, 0.00, 0.30, 0.25, 0.05, 0.10], // wide mid
  wg: [0.35, 0.15, 0.15, 0.35, 0.00, 0.00], // winger
  fw: [0.20, 0.30, 0.20, 0.30, 0.00, 0.00], // forward (LF/CF/RF)
  st: [0.20, 0.50, 0.00, 0.10, 0.00, 0.20], // striker
};

// The most a player can be boosted by playing somewhere his stats suit.
const MAX_BOOST = 5;

// Goalkeeping: the starting loss for an outfield player in goal (his
// defending and physical then move it up or down, with no limit), and the
// flat loss for a keeper playing outfield (AI guess).
const LOSS_GOALKEEPER = 40;
// How much stats count in goal, compared with outfield (decided: 80%).
const GK_STATS_EFFECT = 0.8;

// The chart's starting loss for positions it doesn't list (AI guesses):
const LOSS_TWO_STEPS = 8;   // one more step away than his chart row
const LOSS_FAR_AWAY = 15;   // further away than that

// Stats are compared with a bar (decided 2026-11-16, "Middle" option):
// halfway between 85 and the player's own overall. Better stats for a
// position = smaller loss, and weaker players aren't wrecked.
// Example: an 81 player's bar is 83; a 65 player's bar is 75.
const STATS_BAR = 85;
function barFor(player) {
  return (STATS_BAR + player.ovr) / 2;
}
// Each point of stats above or below the bar changes the loss by this much.
const STATS_EFFECT = 1;

// How good his stats are for a position, using that position's recipe.
// Example, winger: 35% pace + 35% dribbling + 15% shooting + 15% passing.
function fit(statList, target) {
  const recipe = RECIPE[FAMILY[target]];
  let total = 0;
  for (let i = 0; i < 6; i++) total += statList[i] * recipe[i];
  return total;
}

// How much overall a player loses at a position.
// A negative number means a boost (his stats suit it even better).
// Footedness side pairs. In each pair, the second position is exactly
// 3 OVR below the first for that foot. The ordinary position-fit calculation
// is used for the stronger-side position, then the weaker side is 3 lower.
const FOOTEDNESS_SIDE_PENALTY = 3;
const FOOTEDNESS_SIDE_PAIRS = {
  R: [["RB", "LB"], ["LW", "RW"]],
  L: [["LB", "RB"], ["RW", "LW"]],
};

function lossAt(player, spot) {
  const target = positionOf(spot);
  const pairs = FOOTEDNESS_SIDE_PAIRS[String(player.foot || "").toUpperCase()] || [];
  const pair = pairs.find(([stronger, weaker]) => target === stronger || target === weaker);

  if (!pair) return standardLossAt(player, target);

  const [stronger, weaker] = pair;
  const myPositions = [player.pos, ...(player.other || [])].map(positionOf);

  // Main and secondary positions always keep the player's full listed OVR.
  // If the weaker-side position is natural, give the stronger-side position
  // the matching +3 so the side-to-side difference remains exact.
  if (myPositions.includes(stronger) && myPositions.includes(weaker)) return 0;
  if (myPositions.includes(target)) return 0;

  const strongerSideLoss = myPositions.includes(stronger)
    ? 0
    : myPositions.includes(weaker)
      ? -FOOTEDNESS_SIDE_PENALTY
      : standardLossAt(player, stronger);

  return target === stronger
    ? strongerSideLoss
    : strongerSideLoss + FOOTEDNESS_SIDE_PENALTY;
}

// Original position-fit calculation, used as the base for each side pair.
function standardLossAt(player, spot) {

  const target = positionOf(spot); // for example, an RS spot is played as ST

  // His own positions: no loss. (Other positions follow the position chart,
  // so a LB at RB gets the chart's small loss.)
  // Normalize the player's primary and secondary positions too. A natural
  // position must always preserve the player's full listed OVR, including
  // positional variants such as LDM/RDM -> CDM and LCM/RCM -> CM.
  const myPositions = [player.pos, ...(player.other || [])].map(positionOf);
  if (myPositions.includes(target)) return 0;

  // Goalkeeping is a completely different job.
  // A keeper playing outfield: flat loss (AI guess).
  if (positionOf(player.pos) === "GK") return LOSS_GOALKEEPER;
  // An outfield player in goal: start at 40, then his stats for goal
  // (60% defending + 40% physical) move it up or down (decided 2026-11-16).
  if (target === "GK") {
    const his = STAT_NAMES.map((name) => player.stats[name]);
    return Math.round(LOSS_GOALKEEPER - GK_STATS_EFFECT * (fit(his, "GK") - barFor(player)));
  }

  // 1) The position chart: "no loss" positions lose nothing. Otherwise it gives
  //    a starting loss (and remembers if it's a "small loss" position).
  let startLoss = LOSS_FAR_AWAY;
  let smallCap = Infinity;
  for (const from of myPositions) {
    const row = CHART[from];
    if (!row) continue;
    if (row.none.includes(target)) return 0;
    if (row.small.includes(target)) {
      smallCap = Math.min(smallCap, smallLoss(player, target));
      startLoss = Math.min(startLoss, smallCap);
    } else if (isTwoSteps(row, target)) {
      startLoss = Math.min(startLoss, LOSS_TWO_STEPS);
    }
  }

  // 2) His stats for that position, compared with the bar, make the loss
  //    bigger or smaller.
  const his = STAT_NAMES.map((name) => player.stats[name]);
  let loss = Math.round(startLoss - STATS_EFFECT * (fit(his, target) - barFor(player)));

  // 3) Safety limit: a "small loss" position never loses more than his
  //    small loss. (No other limit: decided 2026-11-16.)
  loss = Math.min(loss, smallCap);
  return Math.max(-MAX_BOOST, loss);
}

// Is the target in the chart row of a position close to his?
function isTwoSteps(row, target) {
  for (const near of [...row.none, ...row.small]) {
    const nearRow = CHART[near];
    if (nearRow.none.includes(target) || nearRow.small.includes(target)) return true;
  }
  return false;
}

// A "small loss" is 1 to 5. Each player has his own number for each
// position, made from his name, so it's always the same for him.
function smallLoss(player, target) {
  let n = 0;
  for (const letter of player.name + target) n = (n * 31 + letter.charCodeAt(0)) % 1000;
  return (n % 5) + 1;
}

// His overall at a position = his overall minus the loss.
function ratingAt(player, target) {
  return Math.max(1, player.ovr - lossAt(player, target));
}

// ---------------------------------------------------------------
// WHAT THE GAME REMEMBERS RIGHT NOW
// lineup[i] = which player (by number in SQUAD) is in circle i,
// or null if the circle is empty.
// ---------------------------------------------------------------
let currentFormation = "4-2-3-1";
let lineup = new Array(11).fill(null);
let selectedPlayer = null; // the player you clicked, waiting to be placed
let sortColumn = null;      // which column the list is sorted by (null = normal order)
let sortHighFirst = true;   // true = highest first (or A to Z for words)
let compareMode = false;    // true = clicking players picks them to compare
let comparePicks = [];      // the (up to 2) players picked to compare
let compareWarning = "";
let bench = [];             // the 9 subs (Arin, 2026-11-30)
let benchFinal = false;     // true after pressing Submit
const BENCH_SIZE = 9;    // shown if you try to compare a keeper with an outfielder

const pitch = document.getElementById("pitch");
const buttonRow = document.getElementById("formation-buttons");
const squadRows = document.getElementById("squad-rows");
const counter = document.getElementById("counter");

// ---------------------------------------------------------------
// FORMATION BUTTONS
// ---------------------------------------------------------------
for (const name of [...Object.keys(FORMATIONS), "Custom"]) {
  const button = document.createElement("button");
  button.textContent = name;
  button.addEventListener("click", () => {
    currentFormation = name; // players stay in the same circle numbers
    drawEverything();
  });
  buttonRow.appendChild(button);
}

// The Custom picker: one button per position, plus Undo.
// A player whose circle isn't built yet waits, and appears when his circle number is added.
const customPicker = document.getElementById("custom-picker");

function drawCustomPicker() {
  customPicker.classList.toggle("hidden", currentFormation !== "Custom");
  if (currentFormation !== "Custom") return;
  customPicker.innerHTML = "";

  const status = document.createElement("div");
  status.className = "custom-status";
  if (customPicks.length === CUSTOM_SIZE) {
    status.textContent = "Custom formation complete ✓ (Undo to change it)";
    status.classList.add("done");
  } else {
    status.textContent = `Click positions to add them: ${customPicks.length} / ${CUSTOM_SIZE}`;
  }
  customPicker.appendChild(status);

  for (const position of CUSTOM_BUTTONS) {
    const button = document.createElement("button");
    button.textContent = position;
    button.disabled = !canAddCustom(position);
    button.addEventListener("click", () => {
      if (!canAddCustom(position)) return;
      customPicks.push(position);
      drawEverything();
    });
    customPicker.appendChild(button);
  }

  const undo = document.createElement("button");
  undo.textContent = "Undo";
  undo.className = "undo";
  undo.disabled = customPicks.length === 0;
  undo.addEventListener("click", () => {
    customPicks.pop();
    drawEverything();
  });
  customPicker.appendChild(undo);
}

// ---------------------------------------------------------------
// CLICKING
// ---------------------------------------------------------------

// Click a player in the list: pick him (or un-pick him).
// In compare mode, clicking picks him to compare instead.
function clickPlayer(id) {
  if (compareMode) {
    compareWarning = "";
    // Keepers only compare with keepers, outfielders with outfielders (decided 2026-11-16).
    const isKeeper = (playerId) => SQUAD[playerId].pos === "GK";
    if (comparePicks.includes(id)) comparePicks = comparePicks.filter((x) => x !== id);
    else if (comparePicks.length === 1 && isKeeper(comparePicks[0]) !== isKeeper(id)) {
      compareWarning = isKeeper(id)
        ? " You can't compare a goalkeeper with an outfield player. Pick another outfield player."
        : " You can't compare an outfield player with a goalkeeper. Pick another goalkeeper.";
    }
    else if (comparePicks.length < 2) comparePicks.push(id);
    drawEverything();
    if (comparePicks.length === 2) document.getElementById("squad").scrollTop = 0; // start at the top
    return;
  }
  // Picking the bench: clicking a player (not on the pitch) puts him on or off the bench.
  if (pickingBench() && !lineup.includes(id)) {
    if (bench.includes(id)) bench = bench.filter((x) => x !== id);
    else if (bench.length < BENCH_SIZE) bench.push(id);
    selectedPlayer = null;
    drawEverything();
    return;
  }
  selectedPlayer = selectedPlayer === id ? null : id;
  drawEverything();
}

// We ask for the bench once the starting 11 is full, until Submit is pressed.
function pickingBench() {
  return lineup.every((id) => id !== null) && !benchFinal && !compareMode;
}

// Click a circle on the pitch.
function clickCircle(slot) {
  const playerThere = lineup[slot];

  // Nobody picked yet: clicking a filled circle picks that player, so you can move him.
  if (selectedPlayer === null) {
    if (playerThere !== null) selectedPlayer = playerThere;
    drawEverything();
    return;
  }

  // Clicked the circle he's already in: just un-pick him.
  if (playerThere === selectedPlayer) {
    selectedPlayer = null;
    drawEverything();
    return;
  }

  // Empty circle: put him there.
  if (playerThere === null) {
    putInCircle(selectedPlayer, slot);
    return;
  }

  // Both players are on the pitch: they just swap places, nothing to ask (Arin, 2026-11-30).
  if (lineup.includes(selectedPlayer)) {
    putInCircle(selectedPlayer, slot);
    return;
  }

  // Someone is already there: ask first.
  const newName = SQUAD[selectedPlayer].name;
  const oldName = SQUAD[playerThere].name;
  askQuestion(
    `${oldName} is already playing ${currentSpots()[slot].label}. Do you want to replace him with ${newName}?`,
    `Yes, replace ${oldName}`,
    `No, keep ${newName} off the pitch`,
    () => putInCircle(selectedPlayer, slot)
  );
}

// Put a player in a circle. Two players on the pitch swap circles.
// A bench player swaps with the starter he replaces. A reserve sends the starter to the reserves.
function putInCircle(id, slot) {
  const oldSlot = lineup.indexOf(id);
  const replaced = lineup[slot]; // whoever was in this circle (or null)
  // A bench player swapped in: the starter he replaces takes his bench place (Arin, 2026-11-30)
  if (bench.includes(id) && replaced !== null && replaced !== id) {
    bench[bench.indexOf(id)] = replaced;
  }
  // He came from another circle: whoever was here takes that circle, so no circle is left empty.
  if (oldSlot !== -1) lineup[oldSlot] = replaced === id ? null : replaced;
  lineup[slot] = id;
  bench = bench.filter((x) => x !== id); // a starter can't also be on the bench
  selectedPlayer = null;
  drawEverything();
}

// ---------------------------------------------------------------
// CLEAR BOARD: take every player off the pitch (asks first).
// ---------------------------------------------------------------
document.getElementById("clear-board").addEventListener("click", () => {
  if (lineup.every((id) => id === null)) return; // already empty
  askQuestion(
    "Take every player off the pitch?",
    "Yes, clear the board",
    "No, keep my lineup",
    () => {
      lineup = new Array(11).fill(null);
      bench = [];
      benchFinal = false;
      selectedPlayer = null;
      drawEverything();
    }
  );
});

// ---------------------------------------------------------------
// COMPARE TWO PLAYERS
// Click "Compare two players", then click two players in the list.
// The squad half then shows them side by side.
// ---------------------------------------------------------------
const compareButton = document.getElementById("compare-button");
const compareView = document.getElementById("compare-view");
const squadTable = document.getElementById("squad-table");
const squadHint = document.getElementById("squad-hint");
const playerCards = document.getElementById("player-cards");
const viewButton = document.getElementById("view-button");
const tableUnitControls = document.getElementById("table-unit-controls");
const heightUnitSelect = document.getElementById("height-unit");
const weightUnitSelect = document.getElementById("weight-unit");
const convertButton = document.getElementById("convert-button");
let heightUnit = "CM";
let weightUnit = "KG";
let tableView = false; // false = player cards, true = the table with all stats

heightUnitSelect.addEventListener("change", () => {
  heightUnit = heightUnitSelect.value;
  drawEverything();
});

weightUnitSelect.addEventListener("change", () => {
  weightUnit = weightUnitSelect.value;
  drawEverything();
});

convertButton.addEventListener("click", openConvertDialog);

viewButton.addEventListener("click", () => {
  tableView = !tableView;
  drawEverything();
});

compareButton.addEventListener("click", () => {
  compareMode = !compareMode; // the button turns compare mode on and off
  comparePicks = [];
  compareWarning = "";
  selectedPlayer = null;
  drawEverything();
});

const STAT_LABELS = { pac: "Pace", sho: "Shooting", pas: "Passing", dri: "Dribbling", def: "Defending", phy: "Physical", gk: "Goalkeeping" };

function drawCompare() {
  const showing = compareMode && comparePicks.length === 2;
  compareView.classList.toggle("hidden", !showing);
  squadTable.classList.toggle("hidden-table", showing || !tableView);
  tableUnitControls.classList.toggle("hidden-table", showing || !tableView);
  playerCards.classList.toggle("hidden", showing || tableView);
  viewButton.textContent = tableView ? "Card view" : "Table view";
  viewButton.style.display = showing ? "none" : "";
  compareButton.classList.toggle("on", compareMode);
  compareButton.style.display = showing ? "none" : "";

  if (!compareMode) {
    squadHint.textContent = tableView ? "Click a player, then click a circle on the pitch. Click a column heading to sort." : "Click a player, then click a circle on the pitch.";
    compareButton.textContent = "Compare two players";
  } else {
    squadHint.textContent = `Compare: click two players (${comparePicks.length} / 2 picked).${compareWarning}`;
    compareButton.textContent = "Cancel compare";
  }
  if (!showing) return;

  const [a, b] = comparePicks.map((id) => SQUAD[id]);
  const rows = [];

  // One row: label, player A's value, player B's value.
  // higherIsBetter: true = green on the bigger number, false = no green.
  function addRow(label, valueA, valueB, higherIsBetter, extraA = "", extraB = "", rowClass = "") {
    let classA = "", classB = "";
    if (higherIsBetter && valueA !== valueB) {
      if (valueA > valueB) classA = "better"; else classB = "better";
    }
    rows.push(`<tr class="${rowClass}"><td class="label left">${label}</td>` +
      `<td class="${classA}">${valueA}${extraA}</td><td class="${classB}">${valueB}${extraB}</td></tr>`);
  }
  const section = (title) => rows.push(`<tr class="section"><td colspan="3">${title}</td></tr>`);
  const bar = (value) => `<div class="bar"><div style="width:${value}%"></div></div>`;

  section("Info");
  addRow("Position", a.pos, b.pos, false);
  addRow("Other positions", a.other.join(", ") || "-", b.other.join(", ") || "-", false);
  addRow("Overall", a.ovr, b.ovr, true);
  addRow("Potential", a.pot, b.pot, true);
  addRow("Age", a.age, b.age, false);
  addRow("Foot", a.foot === "L" ? "Left" : "Right", b.foot === "L" ? "Left" : "Right", false);
  addRow("Nationality", `${NATIONS[a.nat].flag} ${NATIONS[a.nat].name}`, `${NATIONS[b.nat].flag} ${NATIONS[b.nat].name}`, false);

  // Each stat category, then its detailed stats underneath.
  // Two keepers: Goalkeeping comes first.
  section("Stats");
  const order = a.pos === "GK" ? ["gk", ...STAT_NAMES] : LIST_STATS;
  for (const name of order) {
    addRow(STAT_LABELS[name], a.stats[name], b.stats[name], true, bar(a.stats[name]), bar(b.stats[name]), "category");
    DETAILED_STATS[name].forEach((detail, i) => {
      addRow(detail, a.details[name][i], b.details[name][i], true, "", "", "detail");
    });
  }

  section("Rating at each position (underlined = his own positions)");
  for (const position of POSITION_ORDER) {
    const own = (player) => [player.pos, ...player.other].includes(position);
    const ratingA = ratingAt(a, position), ratingB = ratingAt(b, position);
    let classA = "", classB = "";
    if (ratingA > ratingB) classA = "better";
    if (ratingB > ratingA) classB = "better";
    rows.push(`<tr><td class="label left">${position}</td>` +
      `<td class="${classA} ${own(a) ? "natural" : ""}">${ratingA}</td>` +
      `<td class="${classB} ${own(b) ? "natural" : ""}">${ratingB}</td></tr>`);
  }

  compareView.innerHTML =
    `<table>
      <tr><td><button id="compare-back">Back to squad list</button></td>
          <td class="player-name"><span class="compare-avatar">${avatarSVG(a)}</span>${a.name}</td>
          <td class="player-name"><span class="compare-avatar">${avatarSVG(b)}</span>${b.name}</td></tr>
      ${rows.join("")}
    </table>`;
  document.getElementById("compare-back").addEventListener("click", () => {
    compareMode = false;
    comparePicks = [];
    drawEverything();
  });
}

// ---------------------------------------------------------------
// SORTING THE SQUAD LIST: click a column heading.
// Click once = highest first (A to Z for words). Click again = flip it.
// ---------------------------------------------------------------
const POSITION_ORDER = Object.keys(CHART); // GK, LB, LWB, ... CF, ST

const convertModal = document.getElementById("convert-modal");
const convertPositionSelect = document.getElementById("convert-position");
const convertPlayerName = document.getElementById("convert-player-name");
const convertPreview = document.getElementById("convert-preview");
const convertApplyButton = document.getElementById("convert-apply");

function updateConvertPreview() {
  if (selectedPlayer === null) return;
  const player = SQUAD[selectedPlayer];
  const target = convertPositionSelect.value;
  if (!target) {
    convertPreview.textContent = "Choose a position to preview the new rating.";
    convertApplyButton.disabled = true;
    return;
  }
  convertApplyButton.disabled = false;
  const newRating = ratingAt(player, target);
  convertPreview.textContent = target === player.pos
    ? `No change: ${player.pos} keeps ${player.ovr} OVR.`
    : `New ${target} rating: ${newRating} OVR (currently ${player.ovr} at ${player.pos}).`;
}

function openConvertDialog() {
  if (selectedPlayer === null || compareMode) return;
  const player = SQUAD[selectedPlayer];
  convertPlayerName.textContent = `${player.name} · Current position: ${player.pos} · ${player.ovr} OVR`;
  convertPositionSelect.innerHTML = `<option value="" disabled>Choose a position</option>` +
    POSITION_ORDER.map((position) => `<option value="${position}">${position}</option>`).join("");
  convertPositionSelect.value = "";
  updateConvertPreview();
  convertModal.classList.remove("hidden");
  convertPositionSelect.focus();
}

convertPositionSelect.addEventListener("change", updateConvertPreview);

document.getElementById("convert-cancel").addEventListener("click", () => {
  convertModal.classList.add("hidden");
});

convertModal.addEventListener("click", (event) => {
  if (event.target === convertModal) convertModal.classList.add("hidden");
});

document.getElementById("convert-apply").addEventListener("click", () => {
  if (selectedPlayer === null) return;
  const target = convertPositionSelect.value;
  if (!POSITION_ORDER.includes(target)) return;
  const player = SQUAD[selectedPlayer];
  if (target !== player.pos) {
    // Calculate the target-position OVR before changing the player's profile.
    const convertedOverall = ratingAt(player, target);
    const previousMainPosition = player.pos;
    const existingOtherPositions = (player.other || []).map(positionOf);
    player.pos = target;
    // Keep his former and existing positions as secondary positions, avoiding duplicates.
    player.other = [...new Set([previousMainPosition, ...existingOtherPositions])]
      .filter((position) => position !== target);
    player.ovr = convertedOverall;
    player.pot = Math.max(player.pot, convertedOverall);
  }
  convertModal.classList.add("hidden");
  drawEverything();
});

// The value a player is sorted by, for each column.
function sortValue(player, column) {
  if (column === "name") return player.name;
  if (column === "pos") return POSITION_ORDER.indexOf(player.pos);
  if (column === "other") return player.other.join(", ");
  if (column === "foot") return player.foot;
  if (column === "height") return player.heightCm;
  if (column === "weight") return player.weightKg;
  if (LIST_STATS.includes(column)) return player.stats[column];
  return player[column]; // ovr, pot, age
}

// Words and positions go A to Z (GK first) on the first click;
// numbers go highest first.
const WORD_COLUMNS = ["name", "pos", "other", "foot", "nat"];

document.querySelectorAll("th[data-sort]").forEach((heading) => {
  heading.addEventListener("click", () => {
    const column = heading.dataset.sort;
    if (sortColumn === column) sortHighFirst = !sortHighFirst;
    else {
      sortColumn = column;
      sortHighFirst = true;
    }
    drawEverything();
  });
});

// The squad in the order the list should show it (by player number).
function sortedIds() {
  const ids = SQUAD.map((player, id) => id);
  if (sortColumn === null) return ids;
  const isWords = WORD_COLUMNS.includes(sortColumn);
  ids.sort((a, b) => {
    const x = sortValue(SQUAD[a], sortColumn);
    const y = sortValue(SQUAD[b], sortColumn);
    let order = typeof x === "string" ? x.localeCompare(y) : x - y; // smallest first
    if (!isWords) order = -order; // numbers: highest first
    return sortHighFirst ? order : -order;
  });
  return ids;
}

// Show an arrow on the sorted column.
function drawSortArrows() {
  const heightHeading = document.querySelector('th[data-sort="height"]');
  const weightHeading = document.querySelector('th[data-sort="weight"]');
  heightHeading.textContent = `Height (${heightUnit})`;
  weightHeading.textContent = `Weight (${weightUnit})`;
  document.querySelectorAll("th[data-sort]").forEach((heading) => {
    const name = heading.textContent.replace(/ [▼▲]$/, "");
    const isSorted = heading.dataset.sort === sortColumn;
    heading.classList.toggle("sorted", isSorted);
    heading.textContent = isSorted ? `${name} ${sortHighFirst ? "▼" : "▲"}` : name;
  });
}

// ---------------------------------------------------------------
// THE "REPLACE HIM?" QUESTION BOX
// ---------------------------------------------------------------
const confirmBox = document.getElementById("confirm");
let onYes = null;

function askQuestion(text, yesLabel, noLabel, yesAction) {
  document.getElementById("confirm-text").textContent = text;
  document.getElementById("confirm-yes").textContent = yesLabel;
  document.getElementById("confirm-no").textContent = noLabel;
  onYes = yesAction;
  confirmBox.classList.remove("hidden");
}

document.getElementById("confirm-yes").addEventListener("click", () => {
  confirmBox.classList.add("hidden");
  onYes();
});

document.getElementById("confirm-no").addEventListener("click", () => {
  confirmBox.classList.add("hidden");
  selectedPlayer = null;
  drawEverything();
});

// ---------------------------------------------------------------
// AVATARS (decided 2026-11-16): a simple cartoon face for each player.
// Skin, hair style, hair color and beard are picked from his name,
// so he always looks the same. Made up: not real people.
// ---------------------------------------------------------------
const SKINS = ["#f6d7c3", "#eac3a2", "#d6a07c", "#b97f56", "#8d5a3b", "#5e3b26"];
const HAIR_COLORS = ["#1b1b1b", "#3b2a1f", "#6b4423", "#8e3b1f", "#d8b46a"]; // black, dark brown, brown, auburn, blond
// How light a color is (0 = black, 1 = white), used to keep hair darker than skin.
function lightness(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
// Hair styles we use: no bald players (Arin, 2026-11-30). 4 = bald is skipped.
const HAIR_STYLES_USED = [0, 1, 2, 3, 5, 6];

// Each feature is a "dice roll" made from the player's name, so every
// player gets his own mix, and he looks the same every time.
function avatarSVG(player) {
  const roll = (what, sides) => steadyNumber(player.name + "|" + what + (player.faceSeed || ""), 0, sides - 1);
  const skin = SKINS[roll("skin", SKINS.length)];
  // Hair is always darker than his skin, and never grey or white (Arin, 2026-11-30).
  const darkerHair = HAIR_COLORS.filter((color) => lightness(color) < lightness(skin) - 0.08);
  const hair = darkerHair[roll("hair color", darkerHair.length)];
  const hairStyle = HAIR_STYLES_USED[roll("hair style", HAIR_STYLES_USED.length)]; // see HAIR below
  const facialHair = player.age < 20
    ? roll("facial hair", 3) === 0 ? 1 : 0   // kids: none or stubble
    : roll("facial hair", 5);                // 0 none, 1 stubble, 2 mustache, 3 goatee, 4 full beard
  const expression = roll("expression", 3); // 0 smile, 1 big grin, 2 neutral (only happy or neutral: Arin, 2026-11-30)
  const kit = player.pos === "GK" ? "#00897b" : "#1565c0";
  // Face shape and nose add more variety (Arin, 2026-11-30)
  const faceWidth = [7.3, 8, 8.7][roll("face width", 3)];
  const noseStyle = roll("nose", 3);
  const NOSES = [
    `<path d="M20 17.5 L19 20.2 L20.8 20.2" stroke="#00000044" stroke-width="0.7" fill="none" stroke-linecap="round"/>`,
    `<path d="M18.6 20 Q20 21 21.4 20" stroke="#00000055" stroke-width="0.7" fill="none" stroke-linecap="round"/>`,
    `<ellipse cx="20" cy="19.8" rx="1.6" ry="0.9" fill="#00000026"/>`,
  ];
  // No two players share skin AND hair style, so everyone is easy to tell apart.
  player.look = `${skin}|${hairStyle}`;

  const HAIR = [
    // 0 short crop
    `<path d="M12 15 Q12 6 20 6 Q28 6 28 15 Q24 10 20 10 Q16 10 12 15Z" fill="${hair}"/>`,
    // 1 buzz cut
    `<path d="M12.5 13 Q13 7 20 7 Q27 7 27.5 13 Q20 10 12.5 13Z" fill="${hair}" opacity="0.9"/>`,
    // 2 curly top
    [13, 16, 20, 24, 27].map((x, i) => `<circle cx="${x}" cy="${[11, 8, 7, 8, 11][i]}" r="3.2" fill="${hair}"/>`).join(""),
    // 3 long
    `<path d="M11 24 Q10 6 20 6 Q30 6 29 24 L27 24 Q27 12 20 11 Q13 12 13 24Z" fill="${hair}"/>`,
    // 4 bald
    ``,
    // 5 afro (big shape behind the head is drawn first, this is the front edge)
    `<path d="M12 14 Q12 6 20 6 Q28 6 28 14 Q24 9 20 9 Q16 9 12 14Z" fill="${hair}"/>`,
    // 6 side part
    `<path d="M12 16 Q11 6 19 5.5 Q28 5 28.5 15 Q27 9.5 22 9.5 L17 9 Q14 11 12 16Z" fill="${hair}"/>`,
  ];

  // Eyebrows change with the expression (serious = angled down).
  const brows = expression === 3
    ? `<path d="M14.5 13.5 L18.5 14.8 M25.5 13.5 L21.5 14.8" stroke="${hair}" stroke-width="1.1" stroke-linecap="round"/>`
    : `<path d="M14.5 14.2 Q16.5 13 18.5 14 M21.5 14 Q23.5 13 25.5 14.2" stroke="${hair}" stroke-width="1" fill="none" stroke-linecap="round"/>`;

  const MOUTHS = [
    `<path d="M17.5 21.3 Q20 23.2 22.5 21.3" stroke="#6b3e2e" stroke-width="0.8" fill="none"/>`,          // smile
    `<path d="M17 21 Q20 25 23 21Z" fill="#5a2a1e"/><path d="M17.6 21.3 L22.4 21.3" stroke="white" stroke-width="0.8"/>`, // big grin
    `<path d="M17.8 22 L22.2 22" stroke="#6b3e2e" stroke-width="0.8"/>`,                                   // neutral
    `<path d="M17.8 22.4 Q20 21.4 22.2 22.4" stroke="#6b3e2e" stroke-width="0.8" fill="none"/>`,          // serious
    `<path d="M18 22.2 Q21 22.6 22.6 20.8" stroke="#6b3e2e" stroke-width="0.8" fill="none"/>`,            // smirk
  ];

  const FACIAL_HAIR = [
    ``,
    `<path d="M12.6 19 Q13 27.5 20 27.5 Q27 27.5 27.4 19 Q25 25 20 25 Q15 25 12.6 19Z" fill="${hair}" opacity="0.3"/>`, // stubble
    `<path d="M16.8 20.6 Q20 19 23.2 20.6 Q20 20.2 16.8 20.6Z" fill="${hair}" stroke="${hair}" stroke-width="0.7"/>`,  // mustache
    `<path d="M16.8 20.6 Q20 19 23.2 20.6 Q20 20.2 16.8 20.6Z" fill="${hair}" stroke="${hair}" stroke-width="0.7"/><path d="M18 24 Q20 27.5 22 24 Q20 24.8 18 24Z" fill="${hair}"/>`, // goatee
    `<path d="M12.5 18.5 Q13 28 20 28 Q27 28 27.5 18.5 Q25 24 20 24 Q15 24 12.5 18.5Z" fill="${hair}" opacity="0.9"/>`, // full beard
  ];

  return `<svg class="avatar" viewBox="0 0 40 40" aria-hidden="true">
    <rect width="40" height="40" fill="#cfd8dc"/>
    ${hairStyle === 5 ? `<circle cx="20" cy="14" r="11.5" fill="${hair}"/>` : ""}
    <path d="M5 40 Q20 27 35 40Z" fill="${kit}"/>
    <rect x="17" y="24" width="6" height="6" fill="${skin}"/>
    <ellipse cx="20" cy="17" rx="${faceWidth}" ry="9.5" fill="${skin}"/>
    ${HAIR[hairStyle]}
    ${FACIAL_HAIR[facialHair]}
    ${brows}
    <circle cx="16.5" cy="17" r="1" fill="#222"/>
    <circle cx="23.5" cy="17" r="1" fill="#222"/>
    ${NOSES[noseStyle]}
    ${MOUTHS[expression]}
  </svg>`;
}

// No two players share a face: if a face is already taken, roll the dice again.
// "Different" means a different skin, hair color or hair style, not just a
// different mouth or beard, so every player is easy to tell apart (Arin, 2026-11-30).
const takenFaces = new Set();
for (const player of SQUAD) {
  player.faceSeed = 0;
  avatarSVG(player);
  while (takenFaces.has(player.look)) {
    player.faceSeed++;
    avatarSVG(player);
  }
  takenFaces.add(player.look);
}

// ---------------------------------------------------------------
// DRAWING THE SCREEN
// ---------------------------------------------------------------
function drawEverything() {
  drawSquadList();
  drawCompare();
  drawCustomPicker();
  drawPitch();
  drawCounter();
  convertButton.disabled = selectedPlayer === null || compareMode;
  convertButton.title = selectedPlayer === null
    ? "Select a player first"
    : `Convert ${SQUAD[selectedPlayer].name} to another position`;
  for (const button of buttonRow.children) {
    button.classList.toggle("selected", button.textContent === currentFormation);
  }
}

// One card per player: face, position, overall, name (like FC)
function makeCard(id) {
  const player = SQUAD[id];
  const card = document.createElement("div");
  card.className = "player-card";
  if (id === selectedPlayer) card.classList.add("selected");
  if (comparePicks.includes(id)) card.classList.add("compare-pick");
  if (lineup.includes(id) && !benchFinal) card.classList.add("on-pitch");
  if (bench.includes(id) && !benchFinal) card.classList.add("bench-pick");
  card.innerHTML = `${avatarSVG(player)}
    <div class="card-info">
      <div class="card-top"><span class="card-pos">${player.pos}</span><span class="card-ovr">${player.ovr}</span></div>
      <div class="card-name">${NATIONS[player.nat].flag} ${player.name.split(" ").pop()}</div>
    </div>`;
  card.addEventListener("click", () => clickPlayer(id));
  return card;
}

// A full-width line in the card grid: a heading, or the bench message.
function addCardLine(html, className) {
  const line = document.createElement("div");
  line.className = className;
  line.innerHTML = html;
  playerCards.appendChild(line);
  return line;
}

function drawPlayerCards() {
  playerCards.innerHTML = "";
  const ids = sortedIds();

  // Bench picked: show Starting XI, Bench and Reserves in groups.
  if (benchFinal && !compareMode) {
    const groups = [
      ["Starting XI", ids.filter((id) => lineup.includes(id))],
      [`Bench (${bench.length}/${BENCH_SIZE})`, ids.filter((id) => bench.includes(id))],
      ["Reserves", ids.filter((id) => !lineup.includes(id) && !bench.includes(id))],
    ];
    groups.forEach(([title, groupIds], i) => {
      const heading = addCardLine(`<span>${title}</span>`, "card-group");
      if (i === 1) {
        const change = document.createElement("button");
        change.className = "bench-button";
        change.textContent = "Change bench";
        change.addEventListener("click", () => { benchFinal = false; drawEverything(); });
        heading.appendChild(change);
      }
      groupIds.forEach((id) => playerCards.appendChild(makeCard(id)));
    });
    return;
  }

  // Starting 11 full: ask for the bench.
  if (pickingBench()) {
    const line = addCardLine(
      `<span><b>Starting XI done!</b> Click ${BENCH_SIZE} players for your bench, then press Submit. (${bench.length}/${BENCH_SIZE} picked)</span>`,
      "bench-bar");
    const submit = document.createElement("button");
    submit.className = "bench-button";
    submit.textContent = "Submit";
    submit.disabled = bench.length !== BENCH_SIZE;
    submit.addEventListener("click", () => { benchFinal = true; drawEverything(); });
    line.appendChild(submit);
  }
  ids.forEach((id) => playerCards.appendChild(makeCard(id)));
}

function drawSquadList() {
  drawPlayerCards();
  drawSortArrows();
  squadRows.innerHTML = "";
  sortedIds().forEach((id) => {
    const player = SQUAD[id];
    const row = document.createElement("tr");
    if (id === selectedPlayer) row.classList.add("selected");
    if (comparePicks.includes(id)) row.classList.add("compare-pick");
    if (lineup.includes(id)) row.classList.add("on-pitch");

    const cells = [
      player.name,
      player.pos,
      player.other.join(", ") || "-",
      player.ovr,
      player.pot,
      player.age,
      heightUnit === "CM" ? `${player.heightCm}` : `${(player.heightCm / 2.54).toFixed(1)}`,
      weightUnit === "KG" ? `${player.weightKg}` : `${Math.round(player.weightKg * 2.2046226218)}`,
      player.foot,
      `${NATIONS[player.nat].flag} ${player.nat}`,
      ...LIST_STATS.map((name) => player.stats[name]),
    ];
    cells.forEach((value, i) => {
      const cell = document.createElement("td");
      cell.textContent = value;
      if (i === 0) cell.className = "left";
      row.appendChild(cell);
    });

    row.addEventListener("click", () => clickPlayer(id));
    squadRows.appendChild(row);
  });
}

function drawPitch() {
  document.querySelectorAll(".spot").forEach((spot) => spot.remove());

  currentSpots().forEach((place, slot) => {
    const id = lineup[slot];

    // Each spot = position label, the circle, and the player's name.
    const spot = document.createElement("div");
    spot.className = "spot";
    spot.style.left = place.x + "%";
    spot.style.top = place.y + "%";

    const label = document.createElement("div");
    label.className = "spot-label";
    label.textContent = place.label;

    const circle = document.createElement("div");
    circle.className = "position";
    if (place.label === "GK") circle.classList.add("goalkeeper");
    if (selectedPlayer !== null) circle.classList.add("waiting");

    const nameTag = document.createElement("div");
    nameTag.className = "name-tag";

    if (id === null) {
      circle.textContent = "+";
      circle.classList.add("empty");
    } else {
      const player = SQUAD[id];
      const loss = lossAt(player, place.label);
      circle.innerHTML = avatarSVG(player);
      circle.classList.add("has-player");
      const rating = document.createElement("div");
      rating.className = "rating-badge";
      rating.textContent = ratingAt(player, place.label);
      circle.appendChild(rating);
      if (loss < 0) circle.classList.add("boost");
      if (loss >= 1 && loss <= 5) circle.classList.add("small-loss");
      if (loss > 5) circle.classList.add("big-loss");
      const lastName = player.name.split(" ").pop();
      if (loss > 0) nameTag.textContent = `${lastName} (-${loss})`;
      else if (loss < 0) nameTag.textContent = `${lastName} (+${-loss})`;
      else nameTag.textContent = lastName;
      if (id === selectedPlayer) circle.classList.add("picked");
    }

    circle.addEventListener("click", () => clickCircle(slot));
    // Show the position label only while the spot is empty. Once a player
    // occupies the spot, remove the label entirely so it cannot appear above
    // the avatar; redrawPitch recreates it automatically when the spot empties.
    if (id === null) spot.append(label);
    spot.append(circle, nameTag);
    pitch.appendChild(spot);
  });
}

function drawCounter() {
  const filled = lineup.filter((id) => id !== null).length;
  if (filled === 11) {
    counter.textContent = "Starting 11 complete ✓";
    counter.className = "done";
  } else {
    counter.textContent = `Starting 11: ${filled} / 11`;
    counter.className = "";
  }
}

// Start the screen.
drawEverything();

