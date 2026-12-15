// Shared vector geometry for the illustrations (site hero, page headers, OG images).
// One consistent style: flat silhouettes, navy layers, a dashed saffron route line.

// Nagara-style temple shikhara with amalaka, kalash and the panchashul (five-pronged
// trident) that crowns Baba Baidyanath Dham. Drawn in a 240×320 box, base at y=300.
export const TEMPLE_BODY =
  "M24 300 L24 276 L40 276 L40 262 L54 262 C58 206 76 140 104 86 L104 74 L136 74 L136 86 C164 140 182 206 186 262 L200 262 L200 276 L216 276 L216 300 Z";
export const TEMPLE_MANDAPA = "M196 300 L196 250 C200 230 212 214 226 206 C240 214 252 230 256 250 L256 300 Z";
export const TEMPLE_AMALAKA = { cx: 120, cy: 70, rx: 24, ry: 7 };
export const TEMPLE_KALASH = "M110 63 C110 52 130 52 130 63 Z";
// Panchashul: staff, crossbar and five prongs (stroke only)
export const TEMPLE_PANCHSHUL = "M120 54 L120 8 M102 24 L138 24 M102 24 L102 12 M111 24 L111 14 M120 24 L120 2 M129 24 L129 14 M138 24 L138 12";
// Faint horizontal tiers on the tower (stroke only)
export const TEMPLE_TIERS = "M64 230 L176 230 M72 196 L168 196 M80 164 L160 164 M90 134 L150 134 M98 108 L142 108";

// Hero landscape in a 1440×360 box (bottom aligned).
// Far range: Trikut's three peaks, softly drawn.
export const HILLS_FAR =
  "M0 360 L0 250 C80 236 150 214 220 206 C270 200 300 168 340 150 C372 170 392 160 420 132 C452 158 474 168 512 176 C580 190 640 214 720 220 C820 226 900 196 980 190 C1060 184 1120 206 1200 200 C1280 194 1360 214 1440 222 L1440 360 Z";
export const HILLS_NEAR =
  "M0 360 L0 300 C120 282 240 286 360 298 C480 310 560 296 680 288 C820 278 940 296 1080 300 C1220 304 1330 290 1440 284 L1440 360 Z";

// Route: from the airport side (left) up to the temple's panchashul.
// Temple is placed at translate(520, 52) scale(0.95) in the hero, so the tip is ~ (634, 54).
export const HERO_ROUTE = "M-10 338 C120 330 210 318 300 300 C390 282 430 250 470 214 C520 168 560 120 600 92 C614 82 624 70 632 60";

export const STAR_POINTS: [number, number, number][] = [
  [90, 40, 1.4], [180, 92, 1], [260, 30, 1.2], [410, 64, 1], [520, 24, 1.3], [760, 52, 1],
  [860, 22, 1.4], [980, 76, 1], [1090, 34, 1.2], [1200, 88, 1], [1310, 40, 1.3], [1390, 110, 1],
];
