import type { EngineGallery, ReplayShot } from "./replays";
import { vilvexSerpShots } from "./vilvex-serp";
import { vilvexMapsShots } from "./vilvex-maps";
import { vilvexChatgptShots } from "./vilvex-chatgpt";
import { vilvexGeminiShots } from "./vilvex-gemini";
import { vilvexGrokShots } from "./vilvex-grok";

/**
 * Vilvex Cables: each engine is replayed from its own capture data (see the replay components);
 * `own` carries the shot list the showcase plays, `shots` only has to supply the queries for the tab.
 */
const g = (id: string, label: string, source: string, mode: "search" | "ai", own: { query: string }[]) =>
  ({ id, label, source, mode, shots: own as unknown as ReplayShot[], own }) as EngineGallery & { own: { query: string }[] };

export const vilvexGallery: EngineGallery[] = [
  g("serp", "Google Search", "Google search results", "search", vilvexSerpShots),
  g("gmb", "Google Maps", "Google local results (Business Profile)", "search", vilvexMapsShots),
  g("chatgpt", "ChatGPT", "ChatGPT answers", "ai", vilvexChatgptShots),
  g("gemini", "Gemini", "Gemini answers", "ai", vilvexGeminiShots),
  g("grok", "Grok", "Grok answers", "ai", vilvexGrokShots),
];
