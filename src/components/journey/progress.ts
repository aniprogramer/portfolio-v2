/**
 * Shared journey state. Written by Journey (progress) and the camera rig (layout),
 * read by the 3D scene. Plain object on purpose: it is read every frame outside React.
 */
export const journey = { p: 0, stacked: false };
