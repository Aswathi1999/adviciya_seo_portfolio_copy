import type { EngineGallery, ReplayShot } from "./replays";
import { adviciyaSerpShots } from "./adviciya-serp";
import { adviciyaClaudeShots } from "./adviciya-claude";

/** Adviciya: Google Search and Claude, each replayed from its own capture data. */
const g = (id: string, label: string, source: string, mode: "search" | "ai", own: { query: string }[]) =>
  ({ id, label, source, mode, shots: own as unknown as ReplayShot[], own }) as EngineGallery & { own: { query: string }[] };

export const adviciyaGallery: EngineGallery[] = [
  g("serp", "Google Search", "Google search results", "search", adviciyaSerpShots),
  g("claude", "Claude", "Claude answers", "ai", adviciyaClaudeShots),
];
