export type Tone = "azure" | "sky" | "flash" | "ice" | "mist" | "ink";
export type Item = { id: string; kind: "photo" | "folder" | "letter" | "sticker" | "camera" | "browser" | "poster" | "growth"; scene: 2 | 4; x: number; y: number; r: number; w: number; tone: Tone; label?: string };

// Positions are % of the stage; w is vmin. Visuals are placeholders until real assets are supplied.
export const introItems: Item[] = [
  { id: "p1", kind: "photo", scene: 2, x: 7, y: 12, r: -8, w: 20, tone: "ice" },
  { id: "p2", kind: "photo", scene: 2, x: 70, y: 8, r: 6, w: 18, tone: "sky" },
  { id: "p3", kind: "photo", scene: 2, x: 72, y: 58, r: -5, w: 22, tone: "azure" },
  { id: "f1", kind: "folder", scene: 2, x: 12, y: 62, r: 4, w: 22, tone: "sky", label: "Campaigns" },
  { id: "l1", kind: "letter", scene: 2, x: 40, y: 7, r: -12, w: 13, tone: "mist", label: "N" },
  { id: "l2", kind: "letter", scene: 2, x: 52, y: 72, r: 9, w: 13, tone: "ice", label: "R" },
  { id: "s1", kind: "sticker", scene: 2, x: 26, y: 34, r: -14, w: 14, tone: "flash", label: "Make ideas matter" },
  { id: "s2", kind: "sticker", scene: 2, x: 80, y: 36, r: 12, w: 12, tone: "sky", label: "Made with care" },
  { id: "c1", kind: "camera", scene: 4, x: 12, y: 24, r: -6, w: 17, tone: "sky" },
  { id: "b1", kind: "browser", scene: 4, x: 60, y: 16, r: 3, w: 26, tone: "mist", label: "Aa" },
  { id: "q1", kind: "poster", scene: 4, x: 74, y: 52, r: 7, w: 15, tone: "azure", label: "Ideas matter" },
  { id: "g1", kind: "growth", scene: 4, x: 22, y: 60, r: -4, w: 16, tone: "ice" },
];

export const kinetic = ["MAKE", "IDEAS", "MATTER"];
