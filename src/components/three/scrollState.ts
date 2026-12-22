/** Shared, mutable scroll snapshot. Written by SceneBackdrop on scroll, read every frame by the 3D scene. */
export const scrollState = {
  /** window.scrollY */
  y: 0,
  /** viewport height */
  vh: 800,
  /** 0..1, how far into the closing (contact) stretch of the page we are */
  end: 0,
  /** Phones only: the free space between the top bar and the hero text, as fractions of the screen. */
  hero: null as { centre: number; height: number } | null,
  /** Phones only: the empty space in the contact section where the globe should sit, as fractions of the screen. */
  slot: null as { centre: number; height: number } | null,
};
