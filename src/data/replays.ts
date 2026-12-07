/**
 * Replay content: pages transcribed from real captures Adviciya supplied, rebuilt in code and animated live.
 * Inline markup in any text string: **bold**, ==highlight== (a Tora mention, marked as it appears).
 */
export type ChatBlock =
  | { k: "p"; t: string }
  | { k: "h"; t: string }
  | { k: "ul"; items: string[] }
  | { k: "table"; head: string[]; rows: string[][]; cols?: number[] }
  /** Gemini nested bullet list. Text may carry {{source chip}}, //italic//, and ^? (the small "?" mark after a term). `chip` is a source chip on its own row under the item. */
  | { k: "tree"; items: GItem[] }
  /** A business card the assistant renders: ChatGPT style (badge, bullets) or Gemini style (rating, kind, status). */
  | { k: "place"; name: string; badge?: string; meta?: string; lines?: string[]; rating?: string; kind?: string; status?: string; open?: boolean; hl?: boolean; ghost?: boolean };
export type GItem = { t: string; sub?: GItem[]; chip?: string };
/** Word count of text carrying Gemini markers ({{ }}, //, ^? and the punctuation stuck to it) */
export const gcount = (src: string) => wordsOf(src.replace(/\^\?\S*/g, "").replace(/\{\{|\}\}|\/\//g, ""));
const treeWords = (items: GItem[]): number => items.reduce((n, i) => n + gcount(i.t) + (i.sub ? treeWords(i.sub) : 0) + gcount(i.chip ?? ""), 0);
/**
 * Per-capture geometry of a Gemini replay, in pixels of the original screenshot: W/H capture size, z zoom relative to the first capture,
 * left/right content column, top of the user bubble, photo size, prompt box position (omit promptY when the capture has none),
 * scroll-down button centre, stop button instead of the mic, trim = type-size factor.
 */
export type GeminiLayout = { W: number; H: number; z: number; left: number; right: number; top: number; photo: number; promptX: number; promptY?: number; scroll?: [number, number]; stop?: boolean; trim?: number; lh?: number; bubbleGap?: number; dy?: number; treeGap?: number; boldLs?: number; treeTop?: number; chipGap?: number; cellPad?: number; colGap?: number; tableTop?: number; /** footer under the prompt box: text + dotted-underlined link text */ foot?: [string, string] };
/** `imgBase`: folder/prefix of the real card photos cropped from this capture (Gemini), numbered per card. */
export type ChatShot = { kind: "chat"; query: string; think?: string; imgBase?: string; layout?: GeminiLayout; blocks: ChatBlock[] };

export type SerpItem =
  | { k: "result"; site: string; url: string; title: string; snippet: string; extra?: string; hl?: boolean; thumb?: boolean }
  | { k: "paa"; items: string[] }
  | { k: "related"; items: string[] };
export type SerpShot = { kind: "serp"; query: string; items: SerpItem[] };

export type MapPlace = { name: string; rating: string; reviews: string; type: string; addr: string; status: string; open?: boolean; detail: string; extra?: string; quote?: string; hl?: boolean };
export type MapsShot = { kind: "maps"; query: string; places: MapPlace[] };

export type ReplayShot = ChatShot | SerpShot | MapsShot;
export type EngineGallery = { id: string; label: string; source: string; mode: "search" | "ai"; shots: ReplayShot[] };

export type Tok = { t: string; b: boolean; h: boolean; u: boolean; ws: boolean };

/** Splits marked-up text into word and whitespace tokens, tracking bold / highlight state. */
export function tokenize(src: string): Tok[] {
  const out: Tok[] = [];
  let b = false;
  let h = false;
  let u = false;
  for (const part of src.split(/(\*\*|==|__)/)) {
    if (part === "**") b = !b;
    else if (part === "==") h = !h;
    else if (part === "__") u = !u;
    else if (part) {
      for (const t of part.split(/(\s+)/)) if (t !== "") out.push({ t, b, h, u, ws: /^\s+$/.test(t) });
    }
  }
  return out;
}
export const words = (tk: Tok[]) => tk.filter((t) => !t.ws).length;
export const wordsOf = (src: string) => words(tokenize(src));

/** Number of streamed words in a block, in the same order the renderer consumes them. */
export function blockWords(b: ChatBlock): number {
  switch (b.k) {
    case "p":
    case "h":
      return gcount(b.t);
    case "ul":
      return b.items.reduce((n, i) => n + wordsOf(i), 0);
    case "table":
      return b.head.reduce((n, i) => n + wordsOf(i), 0) + b.rows.flat().reduce((n, i) => n + wordsOf(i), 0);
    case "tree":
      return treeWords(b.items);
    case "place":
      return wordsOf(b.name) + wordsOf(b.badge ?? "") + wordsOf(b.meta ?? "") + wordsOf(b.rating ?? "") + wordsOf(b.kind ?? "") + wordsOf(b.status ?? "") + (b.lines ?? []).reduce((n, i) => n + wordsOf(i), 0);
  }
}
