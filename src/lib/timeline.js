// Every timing number for the home page, in one place.
// Scroll progress runs from 0 (top) to 1 (bottom). Keyframes are [progress, value] pairs.

export const ACT = { flip: 0.34, red: 0.935 };

export const actAt = (p) => (p < ACT.flip ? "black" : p < ACT.red ? "white" : "red");

// The timeline section. The show pauses at progress `at` (the gap between the ledger and the
// statement) while the timeline plays, then carries on. `span` is how much of the whole scroll
// the timeline takes: 0.13 is 13%. Set span to 0 to remove the section.
export const HOLD = { at: 0.81, span: 0.13 };

// When each text layer is visible: [start, end].
export const LAYERS = {
  caseFile: [-1, 0.325],
  halftone: [0.36, 0.6],
  ledger: [0.62, 0.8],
  statement: [0.82, 0.908],
  footer: [0.945, 2],
};

// The 3D avatar.
export const AVATAR = {
  rotY: [[0, -0.55], [0.3, 0.55], [0.34, 2.2], [0.4, -0.35], [0.6, 0.3], [0.7, -0.5], [0.8, -0.3], [0.86, 0], [1, 0.25]],
  x: [[0, 0], [0.58, 0], [0.66, 1.3], [0.78, 1.3], [0.84, 0], [1, 0]],
  y: [[0, -0.05], [0.34, -0.05], [0.42, -0.45], [0.58, -0.45], [0.66, -0.1], [0.8, -0.1], [0.86, -0.4], [1, -0.15]],
  // On tall phone screens the avatar drops below the ledger instead of sliding right...
  phoneDrop: [[0.58, 0], [0.66, 0.75], [0.78, 0.75], [0.84, 0]],
  // ...and fades out while the ledger and timeline are on screen, and mostly behind the
  // contact details at the end, so the text stays readable (0 = shown, 1 = hidden).
  phoneFade: [[0.58, 0], [0.63, 0.92], [0.8, 0.92], [0.84, 0], [0.935, 0], [0.97, 0.7], [1, 0.7]],
  scale: [[0, 1.15], [0.3, 1.25], [0.42, 2.1], [0.58, 2.2], [0.66, 1.05], [0.78, 1.05], [0.86, 1.5], [0.94, 1.5], [1, 1.15]],
  depth: [[0, 0.8], [0.34, 1.7], [0.42, 1], [1, 1]],
  scatter: [[0.26, 0], [0.34, 1], [0.42, 0], [0.77, 0], [0.805, 0.45], [0.84, 0], [0.93, 0], [0.965, 0.3], [1, 0]],
};

// The red sun behind the avatar. `center` and `edge` are its position in the picture,
// in the avatar's own coordinates (x and y from -1 to 1).
export const SUN = {
  center: [-0.587, 0.174, -0.2],
  edge: [-0.327, 0.174, -0.2],
  grow: [[0.34, 0], [0.44, 1.7], [0.84, 1.7]],
  cover: [0.9, 0.935],
};
