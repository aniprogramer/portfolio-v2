export type V3 = [number, number, number];

export const PORTRAIT: V3 = [4.6, 0.4, -22];
export const STACK: V3 = [-4, 0, -46];
export const PORTAL: V3 = [0, 0, -136];
export const projectPos = (i: number): V3 => [i % 2 === 0 ? 3.4 : -3.4, 0.3, -64 - i * 11];

export interface Key {
  p: number;
  pos: V3;
  look: V3;
}

/** Each project gets a dwell window [arrive, depart] in scroll progress. */
export const PROJECT_STOPS: [number, number][] = Array.from({ length: 6 }, (_, i) => {
  const c = 0.45 + i * 0.07;
  return [c - 0.016, c + 0.016];
});

/**
 * Camera keyframes. Pairs with near-identical positions are "dwells" where a chapter is read.
 * `stacked` is the portrait layout: the text sits on top, so each object is framed head-on
 * (centred horizontally) instead of off to one side.
 */
export function buildKeys(stacked: boolean): Key[] {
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
      { p: 0.05, pos: [1.2, 0.1, 9], look: [1.2, 0, 0] },
      { p: 0.095, pos: [2.4, 0.9, -1], look: [3.4, 0.5, -12] },
      { p: 0.135, pos: [0.2, 0.3, -14.2], look: [4.6, 0.4, -22] },
      { p: 0.215, pos: [0.1, 0.3, -14.8], look: [4.6, 0.4, -22] },
      { p: 0.255, pos: [-2, 0.6, -28], look: [-5.2, 0.2, -40] },
      { p: 0.295, pos: [-5.2, 0.5, -37], look: [-5.2, 0, -46] },
      { p: 0.375, pos: [-5.2, 0.5, -38], look: [-5.2, 0, -46] },
      { p: 0.415, pos: [-1.2, 0.3, -49], look: [1.5, 0.2, -62] },
      ...projectKeys,
      { p: 0.86, pos: [0, 0.2, -116], look: [0, 0, -136] },
      { p: 0.9, pos: [0, 0, -124], look: [0, 0, -136] },
      { p: 1, pos: [0, 0, -126], look: [0, 0, -136] },
    ];
  }

  return [
    { p: 0, pos: [0.3, 0.2, 9.5], look: [-1.3, 0, 0] },
    { p: 0.05, pos: [0.2, 0.1, 8.6], look: [-1.3, 0, 0] },
    { p: 0.095, pos: [3.6, 0.9, -1], look: [3, 0.5, -12] },
    { p: 0.135, pos: [0.2, 0.3, -14.6], look: [2.4, 0.4, -22] },
    { p: 0.215, pos: [0.1, 0.3, -15.2], look: [2.4, 0.4, -22] },
    { p: 0.255, pos: [-1.5, 0.6, -28], look: [-4, 0.2, -40] },
    { p: 0.295, pos: [-3.2, 0.5, -34.5], look: [-6.2, 0, -46] },
    { p: 0.375, pos: [-3.4, 0.5, -35.5], look: [-6.2, 0, -46] },
    { p: 0.415, pos: [-1.6, 0.3, -49], look: [0, 0.2, -62] },
    ...projectKeys,
    { p: 0.86, pos: [0, 0.2, -116], look: [0, 0, -136] },
    { p: 0.9, pos: [0, 0, -124], look: [0, 0, -136] },
    { p: 1, pos: [0, 0, -126], look: [0, 0, -136] },
  ];
}

/** Below this width/height ratio the layout is "stacked" (text on top, 3D below). Mirrors the `wide` CSS variant. */
export const STACK_ASPECT = 1.05;

export const RANGES = {
  prologue: [0, 0.05] as [number, number],
  engineer: [0.135, 0.215] as [number, number],
  toolkit: [0.295, 0.375] as [number, number],
  contact: [0.9, 1] as [number, number],
};

export const CHAPTERS = [
  { n: "I", title: "Prologue", at: 0 },
  { n: "II", title: "The engineer", at: 0.1 },
  { n: "III", title: "The toolkit", at: 0.26 },
  { n: "IV", title: "The work", at: 0.42 },
  { n: "V", title: "Your move", at: 0.86 },
];
