import type { EngineGallery, ReplayShot } from "./replays";
import { saraSerpShots } from "./sara-serp";
import { saraChatgptShots } from "./sara-chatgpt";
import { saraGeminiShots } from "./sara-gemini";
import { saraGrokShots } from "./sara-grok";

/** Sara: replayed from its own capture data (no Google Maps captures were supplied). */
const g = (id: string, label: string, source: string, mode: "search" | "ai", own: { query: string }[]) =>
  ({ id, label, source, mode, shots: own as unknown as ReplayShot[], own }) as EngineGallery & { own: { query: string }[] };

export const saraGallery: EngineGallery[] = [
  g("serp", "Google Search", "Google search results", "search", saraSerpShots),
  g("chatgpt", "ChatGPT", "ChatGPT answers", "ai", saraChatgptShots),
  g("gemini", "Gemini", "Gemini answers", "ai", saraGeminiShots),
  g("grok", "Grok", "Grok answers", "ai", saraGrokShots),
];
