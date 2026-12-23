export type V3 = [number, number, number];

export const PORTRAIT: V3 = [4.6, 0.4, -22];
export const STACK: V3 = [-4, 0, -46];
export const PORTAL: V3 = [0, 0, -136];
export const projectPos = (i: number): V3 => [i % 2 === 0 ? 3.4 : -3.4, 0.3, -64 - i * 11];

/** Scroll budget, in viewport heights. Every stop below is authored in vh; progress p = vh / SCROLL_VH. */
export const SCROLL_VH = 1700;
export const PAGE_VH = SCROLL_VH + 100;
export const vh = (n: number) => n / SCROLL_VH;
/** Fade length of chapter text, in progress units (≈30vh of scrolling). */
export const FADE = vh(30);
const PROJECT_AT = 620; // first project arrives here
const PROJECT_STEP = 160; // 90vh dwell + 70vh travel
/** Centre of every dwell in vh: used for scroll-snap and keyboard stepping. */
export const STATIONS_VH = [0, 215, 450, ...Array.from({ length: 6 }, (_, i) => PROJECT_AT + 45 + i * PROJECT_STEP), 1640];

export interface Key {
  p: number;
  pos: V3;
  look: V3;
}

/** Each project gets a dwell window [arrive, depart] in scroll progress. */
export const PROJECT_STOPS: [number, number][] = Array.from({ length: 6 }, (_, i) => [
  vh(PROJECT_AT + i * PROJECT_STEP),
  vh(PROJECT_AT + 90 + i * PROJECT_STEP),
]);

/**
 * Camera keyframes. Pairs with near-identical positions are "dwells" where a chapter is read.
 * `stacked` is the portrait layout: the text sits on top, so each object is framed head-on
 * (centred horizontally) instead of off to one side.
 */
export function buildKeys(stacked: boolean, aspect = 1.78): Key[] {
  // Landscape: aim the camera left of the word sphere so it sits in the right half, clear of the text column.
  const sx = -6.2 - 1.5 * Math.min(Math.max(aspect, 1.05), 2.2);
  const projectKeys: Key[] = PROJECT_STOPS.flatMap(([a, b], i) => {
    const [x, , z] = projectPos(i);
    const pos: V3 = stacked ? [x * 0.7, 0.35, z + 8.4] : [x * 0.1, 0.35, z + 7.2];
    const look: V3 = stacked ? [x, 0.2, z] : [x * 0.42, 0.2, z];
    return [
      { p: a, pos, look },
      { p: b, pos: [pos[0], pos[1], pos[2] - 0.5], look },
    ];
  });

  if (stacked) {
    return [
      { p: 0, pos: [1.2, 0.2, 9.8], look: [1.2, 0, 0] },
      { p: vh(80), pos: [1.2, 0.1, 9], look: [1.2, 0, 0] },
      { p: vh(115), pos: [2.4, 0.9, -1], look: [3.4, 0.5, -12] },
      { p: vh(150), pos: [0.2, 0.3, -14.2], look: [4.6, 0.4, -22] },
      { p: vh(280), pos: [0.1, 0.3, -14.8], look: [4.6, 0.4, -22] },
      { p: vh(315), pos: [-2, 0.6, -28], look: [-5.2, 0.2, -40] },
      { p: vh(350), pos: [-5.2, 0.5, -37], look: [-5.2, 0, -46] },
      { p: vh(550), pos: [-5.2, 0.5, -38], look: [-5.2, 0, -46] },
      { p: vh(598), pos: [-1.2, 0.3, -49], look: [1.5, 0.2, -62] },
      ...projectKeys,
      { p: vh(1545), pos: [0, 0.2, -116], look: [0, 0, -136] },
      { p: vh(1580), pos: [0, 0, -124], look: [0, 0, -136] },
      { p: 1, pos: [0, 0, -126], look: [0, 0, -136] },
    ];
  }

  return [
    { p: 0, pos: [0.3, 0.2, 9.5], look: [-1.3, 0, 0] },
    { p: vh(80), pos: [0.2, 0.1, 8.6], look: [-1.3, 0, 0] },
    { p: vh(115), pos: [3.6, 0.9, -1], look: [3, 0.5, -12] },
    { p: vh(150), pos: [0.2, 0.3, -14.6], look: [2.4, 0.4, -22] },
    { p: vh(280), pos: [0.1, 0.3, -15.2], look: [2.4, 0.4, -22] },
    { p: vh(315), pos: [-1.5, 0.6, -28], look: [-4, 0.2, -40] },
    { p: vh(350), pos: [-3.2, 0.5, -34.5], look: [sx, 0, -46] },
    { p: vh(550), pos: [-3.4, 0.5, -35.5], look: [sx, 0, -46] },
    { p: vh(598), pos: [-1.6, 0.3, -49], look: [0, 0.2, -62] },
    ...projectKeys,
    { p: vh(1545), pos: [0, 0.2, -116], look: [0, 0, -136] },
    { p: vh(1580), pos: [0, 0, -124], look: [0, 0, -136] },
    { p: 1, pos: [0, 0, -126], look: [0, 0, -136] },
  ];
}

/** Below this width/height ratio the layout is "stacked" (text on top, 3D below). Mirrors the `wide` CSS variant. */
export const STACK_ASPECT = 1.05;

export const RANGES = {
  prologue: [0, vh(80)] as [number, number],
  engineer: [vh(150), vh(280)] as [number, number],
  toolkit: [vh(350), vh(550)] as [number, number],
  contact: [vh(1580), 1] as [number, number],
};

export const CHAPTERS = [
  { n: "I", title: "Prologue", at: 0 },
  { n: "II", title: "The engineer", at: vh(130) },
  { n: "III", title: "The toolkit", at: vh(330) },
  { n: "IV", title: "The work", at: vh(600) },
  { n: "V", title: "Your move", at: vh(1545) },
];
