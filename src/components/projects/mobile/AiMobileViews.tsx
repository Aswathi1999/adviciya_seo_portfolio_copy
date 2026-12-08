"use client";
import { type ReactNode } from "react";
import { ArrowUp, ChevronRight, Menu, Mic, Paperclip, Plus, SquarePen, Sparkles, Ellipsis, AudioLines } from "lucide-react";
import { Geist } from "next/font/google";
import type { ChatBlock, ChatShot } from "@/data/replays";
import type { GBlock, GItem, GrokShot } from "@/data/replay-grok";
import type { ChatGptShot } from "@/data/replay-chatgpt";
import type { ClaudeShot } from "@/data/adviciya-claude";
import { AiBlocks, UserBubble } from "./MobileAIResponse";
import { BRAND_HL, MobileFrame, useChatSequence, useFollowTail, type MBlock, type Skin } from "./shared";

const geist = Geist({ subsets: ["latin"], weight: ["400", "500", "600"], display: "swap" });

type Props<S> = { shot: S; onDone: () => void };

/* ------------------------------------------------------------------ the shared chat column: header, thread, composer */

function Composer({ typed, sent, placeholder, skin, radius, lead, trail, border }: { typed: string; sent: boolean; placeholder: string; skin: Skin; radius: string; lead: ReactNode; trail: ReactNode; border?: string }) {
  const showTyped = !sent && typed;
  return (
    <div role="search" aria-label={`Prompt: ${typed || placeholder}`} className="flex min-h-12 items-center gap-2.5 px-3.5 py-2" style={{ background: skin.card, borderRadius: radius, border: border ?? `1px solid ${skin.rule}`, boxShadow: "0 2px 10px -4px rgba(0,0,0,.18)" }}>
      <span style={{ color: skin.muted }}>{lead}</span>
      <span className="min-w-0 flex-1 truncate text-[0.95rem]" style={{ color: showTyped ? skin.ink : skin.muted }}>
        {showTyped ? typed : placeholder}
        {!sent && <span aria-hidden className="caret ml-px inline-block h-[1.1em] w-[2px] align-middle" style={{ background: skin.ink }} />}
      </span>
      {trail}
    </div>
  );
}

function ChatShell({
  label, skin, header, empty, query, blocks, status, thinking, composer, onDone, bubbleClass, icons, assistantMark,
}: {
  label: string; skin: Skin; header: ReactNode; empty: ReactNode; query: string; blocks: MBlock[];
  /** line shown above the answer once it starts (e.g. "Thought for 9s") */
  status?: ReactNode; thinking: string;
  composer: (typed: string, sent: boolean) => ReactNode; onDone: () => void; bubbleClass: string;
  icons?: Record<string, { src: string }>; assistantMark?: ReactNode;
}) {
  const seq = useChatSequence({ query, count: blocks.length, onDone });
  const tail = useFollowTail(seq.phase === "streaming", seq.shown);
  return (
    <MobileFrame label={label} skin={skin}>
      {header}
      <div className="flex min-h-[min(30rem,62dvh)] flex-col px-4 pb-3 pt-4">
        {!seq.sent && <div className="my-auto py-10 text-center">{empty}</div>}
        {seq.sent && (
          <div aria-live="polite">
            <UserBubble text={query} skin={skin} className={bubbleClass} />
            {seq.phase === "thinking" && <p role="status" className="mt-5 animate-pulse text-[0.9rem]" style={{ color: skin.muted }}>{thinking}</p>}
            {seq.answering && (
              <div className="mt-5">
                {status && <div className="mb-1 flex items-center gap-1.5 text-[0.85rem]" style={{ color: skin.muted }}>{assistantMark}{status}</div>}
                <AiBlocks blocks={blocks} shown={seq.shown} skin={skin} hl={seq.answering} icons={icons} />
              </div>
            )}
            <div ref={tail} aria-hidden className="h-px" />
          </div>
        )}
      </div>
      <div className="px-3 pb-3 pt-1">{composer(seq.typed, seq.sent)}</div>
    </MobileFrame>
  );
}

const sendBtn = (typed: string, sent: boolean, bg: string, idle: ReactNode) =>
  !sent && typed ? (
    <span className="grid size-8 shrink-0 place-items-center rounded-full text-white" style={{ background: bg }}><ArrowUp aria-hidden className="size-4" strokeWidth={2.4} /></span>
  ) : (
    idle
  );

/* ------------------------------------------------------------------ Gemini */

const GEMINI: Skin = {
  font: "var(--font-google-sans), 'Google Sans', Roboto, Arial, sans-serif",
  bg: "#ffffff", ink: "#1f1f1f", muted: "#5f6368", rule: "#e3e3e3", chip: "#efeeee", card: "#ffffff", bubble: "#f1eff0", link: "#1a73e8", ...BRAND_HL,
};

function geminiBlocks(shot: ChatShot): MBlock[] {
  let card = 0;
  return shot.blocks.map((b: ChatBlock): MBlock => {
    switch (b.k) {
      case "p": return { k: "p", t: b.t };
      case "h": return { k: "h", t: b.t };
      case "ul": return { k: "ul", items: b.items.map((t) => ({ t })) };
      case "tree": {
        const conv = (items: typeof b.items): import("./shared").MItem[] => items.map((i) => ({ t: i.t, chip: i.chip, sub: i.sub ? conv(i.sub) : undefined }));
        return { k: "ul", items: conv(b.items) };
      }
      case "table": return { k: "table", head: b.head, rows: b.rows.map((cells) => ({ cells })) };
      case "place": {
        card += 1;
        return { k: "place", name: b.name.replace(/==/g, ""), photo: shot.imgBase ? `/images/projects/${shot.imgBase}-${card}.png` : undefined, rating: b.rating, kind: b.kind, status: b.status, open: b.open, lines: b.lines, badge: b.badge, meta: b.meta, hl: b.hl };
      }
    }
  });
}

export function GeminiMobileResults({ shot, onDone }: Props<ChatShot>) {
  return (
    <ChatShell
      label="Gemini on a phone" skin={GEMINI} query={shot.query} blocks={geminiBlocks(shot)} onDone={onDone} thinking="Gemini is thinking…"
      bubbleClass="rounded-[1.4rem]"
      header={
        <div className="flex h-14 items-center justify-between px-3.5">
          <Menu aria-hidden className="size-6" style={{ color: GEMINI.muted }} />
          <span className="text-[1.15rem]">Gemini</span>
          <span aria-hidden className="grid size-8 place-items-center rounded-full bg-[#e8eaf6] text-[0.8rem] text-[#3c4a9e]">G</span>
        </div>
      }
      empty={<p className="text-[1.6rem] leading-tight" style={{ color: GEMINI.muted }}><Sparkles aria-hidden className="mx-auto mb-3 size-7 text-[#4285f4]" />Hello, how can I help?</p>}
      composer={(typed, sent) => (
        <Composer typed={typed} sent={sent} placeholder="Ask Gemini" skin={{ ...GEMINI, card: "#f0f4f9" }} radius="999px" border="1px solid transparent"
          lead={<Plus aria-hidden className="size-5" />} trail={sendBtn(typed, sent, "#1a73e8", <Mic aria-hidden className="size-5" style={{ color: GEMINI.muted }} />)} />
      )}
    />
  );
}

/* ------------------------------------------------------------------ Grok */

const GROK: Skin = {
  font: `${geist.style.fontFamily}, system-ui, sans-serif`,
  bg: "#f9f8f7", ink: "#383735", muted: "#5e5d5d", rule: "#eae9e8", chip: "#edebe8", card: "#fefefc", bubble: "#edebe8", link: "#1d8bfe", ...BRAND_HL,
};

function grokBlocks(blocks: GBlock[]): MBlock[] {
  const out: MBlock[] = [];
  // captures may carry an ordered list ("ol") that the base GBlock type does not name
  for (const b of blocks as (GBlock | { k: "ol"; items: GItem[] })[]) {
    switch (b.k) {
      case "p": out.push({ k: "p", t: b.t }); break;
      case "h": out.push({ k: "h", t: b.t }); break;
      case "ul":
      case "ol": {
        const conv = (items: GItem[]): import("./shared").MItem[] => items.map((i) => ({ t: i.t, hl: i.hl, sub: i.sub ? conv(i.sub) : undefined }));
        out.push({ k: "ul", ordered: b.k === "ol", items: conv(b.items) });
        break;
      }
      case "table": out.push({ k: "table", head: b.head, rows: b.rows.map((r) => ({ cells: r.cells, hl: r.hl })) }); break;
    }
  }
  return out;
}

export function GrokMobileResults({ shot, onDone }: Props<GrokShot>) {
  return (
    <ChatShell
      label="Grok on a phone" skin={GROK} query={shot.query} blocks={grokBlocks(shot.blocks)} onDone={onDone} thinking="Thinking"
      bubbleClass="rounded-[1.5rem]"
      status={<><Sparkles aria-hidden className="size-3.5" />{shot.think}<ChevronRight aria-hidden className="size-3.5" /></>}
      header={
        <div className="flex h-14 items-center justify-between px-3.5" style={{ borderBottom: `1px solid ${GROK.rule}` }}>
          <Menu aria-hidden className="size-6" />
          <span className="text-[1.15rem] font-semibold tracking-tight">Grok</span>
          <SquarePen aria-hidden className="size-5" />
        </div>
      }
      empty={<p className="text-[2.2rem] font-semibold tracking-tight">Grok</p>}
      composer={(typed, sent) => (
        <Composer typed={typed} sent={sent} placeholder="Ask, create images, or build anything…" skin={GROK} radius="999px"
          lead={<Paperclip aria-hidden className="size-5" />} trail={sendBtn(typed, sent, "#2a2a29", <AudioLines aria-hidden className="size-5" />)} />
      )}
    />
  );
}

/* ------------------------------------------------------------------ ChatGPT */

const GPT: Skin = {
  font: "-apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
  bg: "#ffffff", ink: "#0d0d0d", muted: "#6b6b6b", rule: "#e5e5e5", chip: "#f3f3f3", card: "#ffffff", bubble: "#f4f4f4", link: "#0d0d0d", ...BRAND_HL,
};

/** every block kind a ChatGPT capture can carry: the base four plus the extended ul / ol / table / img / px kinds */
type GptAnyBlock = ChatGptShot["blocks"][number] | import("@/components/projects/replay/ChatGptReplay").GptBlockX;

function gptBlocks(shot: ChatGptShot): MBlock[] {
  const out: MBlock[] = [];
  for (const b of shot.blocks as GptAnyBlock[]) {
    switch (b.k) {
      case "p":
      case "px": out.push({ k: "p", t: b.t, chip: b.chip ? [b.chip.t, b.chip.extra].filter(Boolean).join(" ") : undefined }); break;
      case "h": out.push({ k: "h", t: b.t }); break;
      case "ul": out.push({ k: "ul", items: b.items.map((t) => ({ t })) }); break;
      case "ol": out.push({ k: "ul", ordered: true, items: b.items.map((t) => ({ t })) }); break;
      case "table": out.push({ k: "table", head: b.head, rows: b.rows.map((cells) => ({ cells })) }); break;
      case "img": out.push({ k: "img", src: b.src, w: b.w }); break;
      case "card": out.push({ k: "card", ...(b.c as import("@/components/projects/replay/ChatGptReplay").GptCardX) }); break;
      case "map": out.push({ k: "img", src: b.src, w: b.w, h: b.h }); break;
    }
  }
  return out;
}

export function ChatGptMobileResults({ shot, onDone }: Props<ChatGptShot>) {
  return (
    <ChatShell
      label="ChatGPT on a phone" skin={GPT} query={shot.query} blocks={gptBlocks(shot)} onDone={onDone} thinking="Thinking"
      bubbleClass="rounded-[1.4rem]"
      status={shot.worked ? <>{shot.worked}<ChevronRight aria-hidden className="size-3.5" /></> : undefined}
      header={
        <div className="flex h-14 items-center justify-between px-3.5">
          <Menu aria-hidden className="size-6" />
          <span className="text-[1.05rem] font-medium">ChatGPT</span>
          <Ellipsis aria-hidden className="size-6" />
        </div>
      }
      empty={<p className="text-[1.5rem] font-medium">What can I help with?</p>}
      composer={(typed, sent) => (
        <Composer typed={typed} sent={sent} placeholder="Ask anything" skin={{ ...GPT, card: "#f4f4f4" }} radius="999px" border="1px solid transparent"
          lead={<Plus aria-hidden className="size-5" />} trail={sendBtn(typed, sent, "#0d0d0d", <Mic aria-hidden className="size-5" style={{ color: GPT.muted }} />)} />
      )}
    />
  );
}

/* ------------------------------------------------------------------ Claude */

const CLAUDE: Skin = {
  font: "var(--font-chat), Georgia, 'Times New Roman', serif",
  bg: "#faf9f5", ink: "#1f1f1e", muted: "#73726c", rule: "#e8e6dc", chip: "#efeee6", card: "#ffffff", bubble: "#f0eee6", link: "#c96442", ...BRAND_HL,
};

function claudeBlocks(shot: ClaudeShot): MBlock[] {
  return shot.blocks.map((b): MBlock => {
    switch (b.k) {
      case "p": return { k: "p", t: b.t };
      case "h": return { k: "h", t: b.t };
      case "ul": return { k: "ul", items: b.items.map((i) => ({ t: i.t, chip: i.chip, extra: i.extra, hl: i.hl })) };
    }
  });
}

export function ClaudeMobileResults({ shot, onDone }: Props<ClaudeShot>) {
  return (
    <ChatShell
      label="Claude on a phone" skin={CLAUDE} query={shot.query} blocks={claudeBlocks(shot)} onDone={onDone} thinking="Thinking…"
      bubbleClass="rounded-2xl"
      status={<span style={{ fontFamily: "system-ui, sans-serif" }}>{shot.status.label}{shot.status.time ? ` ${shot.status.time}` : ""}</span>}
      assistantMark={<span aria-hidden className="text-[#c96442]">✻</span>}
      header={
        <div className="flex h-14 items-center justify-between px-3.5" style={{ fontFamily: "system-ui, sans-serif" }}>
          <Menu aria-hidden className="size-6" />
          <span className="text-[1.05rem]" style={{ fontFamily: CLAUDE.font }}>Claude</span>
          <SquarePen aria-hidden className="size-5" />
        </div>
      }
      empty={<p className="text-[1.7rem]"><span aria-hidden className="mb-2 block text-[2rem] text-[#c96442]">✻</span>How can I help you today?</p>}
      composer={(typed, sent) => (
        <Composer typed={typed} sent={sent} placeholder="Reply to Claude…" skin={CLAUDE} radius="1.25rem"
          lead={<Plus aria-hidden className="size-5" />} trail={sendBtn(typed, sent, "#c96442", <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#e9d5cc] text-white"><ArrowUp className="size-4" strokeWidth={2.4} /></span>)} />
      )}
    />
  );
}
