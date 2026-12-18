import MarkdownIt from "markdown-it";
import { AgentId, AGENT_NAMES, agentMark, agentMarkCss } from "../../../../shared/agents";
import { BENEFITS_URL } from "../../../../shared/brand-bar";
import { icon } from "../../../../shared/icons";
import { isHebrewTextBlock } from "../../../../shared/text-blocks";
import { cleanTextSize, TEXT_SIZES } from "../../../../shared/text-size";
import type { ResolvedTheme } from "../../../../shared/theme-resolve";
import { BrandFonts, escapeHtml, renderWebviewPage } from "../../../../shared/webview-theme";
import { CONTEXT_WINDOW, ContentBlock, contextTokens, extractBlocks, formatModelName, readLastUsage } from "../../domain/blocks";
import { ConversationMeta, MessageRecord, RawJsonlRecord } from "../../domain/conversation";
import { safeDecode } from "../../services/link-resolver";
import { OpenableAgent, OPEN_IN_AGENT_NAMES } from "../../services/open-in-agent";
import { VIEWER_CSS, VIEWER_SCRIPT } from "./viewer-assets";

/** Reading direction and Display filters: one set for every open viewer. */
export interface ViewerPrefs {
  /** The whole conversation's direction: B (left to right) or ב (right to left). */
  direction: "ltr" | "rtl";
  /** Hide the folded work between your message and Claude's answer. */
  hideWork: boolean;
  hideThinking: boolean;
}

export const DEFAULT_VIEWER_PREFS: ViewerPrefs = {
  direction: "ltr",
  hideWork: false,
  hideThinking: false,
};

/** Prefs from storage or from a page, checked field by field. */
export function cleanViewerPrefs(raw: unknown): ViewerPrefs {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  return {
    // An "auto" kept by an earlier build reads as left to right.
    direction: r.direction === "rtl" ? "rtl" : "ltr",
    hideWork: r.hideWork === true,
    hideThinking: r.hideThinking === true,
  };
}

/** What the viewer takes from settings (benefit.chats.*): buttons that can be switched off, and the text size. */
export interface ViewerFlags {
  codeCopy: boolean;
  mdHe: boolean;
  /** The messages, in percent of the normal size (one of TEXT_SIZES). */
  textSize: number;
}

export interface ViewerInput {
  meta: ConversationMeta;
  records: RawJsonlRecord[];
  theme: ResolvedTheme;
  fonts: BrandFonts | null;
  prefs: ViewerPrefs;
  flags: ViewerFlags;
  /** The project's window color, when one is known: Claude's bubbles take it. */
  projectColor: string | null;
  /** The agent whose own chat can open this conversation here (the header's button); null hides it. */
  openIn?: OpenableAgent | null;
}

/**
 * What changes as the conversation grows, rendered alone: the open page
 * swaps these in (message "update") and keeps its scroll, its open cards
 * and its search.
 */
export interface ViewerParts {
  title: string;
  /** The line under the title: when it started, how many messages, which agent. */
  meta: string;
  /** The context bar; "" for Cursor's and Antigravity's conversations. */
  context: string;
  /** One per exchange, oldest first; `h` tells the page whether its copy is still current. */
  turns: RenderedTurn[];
}

export interface RenderedTurn {
  h: string;
  html: string;
}

export const EMPTY_CONVERSATION = '<div class="empty-state">No messages in this conversation.</div>';

/** FNV-1a: a short fingerprint of an exchange's markup. */
function fingerprint(text: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(36);
}

// `html: false` escapes any raw HTML in the message instead of emitting it, so
// this is XSS-safe without a sanitizer, which matters because the webview has
// no CSP (a strict nonce CSP breaks acquireVsCodeApi). markdown-it's default
// validateLink already rejects javascript:/data: URLs. `breaks: true` keeps
// plain-text chat messages readable.
const md = new MarkdownIt({ html: false, linkify: true, breaks: true });

// Fuzzy linkify treats bare filenames as domains (".ts" and ".md" are real
// country TLDs), so "extension.ts" became http://extension.ts. Only explicit
// http(s)://, www. and mailto: are auto-linked; file paths are links only
// when Claude writes a real markdown link.
md.linkify.set({ fuzzyLink: false });

// Every anchor gets the decoded destination as a tooltip (the visible text is
// often just "file.ts:42") and as data-raw for the click handler. Decoding
// happens once here: markdown-it percent-encodes destinations, and decoding
// again at click time would corrupt paths containing a literal "%".
const defaultLinkOpen =
  md.renderer.rules.link_open ?? ((tokens, idx, options, _env, self) => self.renderToken(tokens, idx, options));
md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
  const token = tokens[idx];
  const raw = safeDecode(token.attrGet("href") ?? "");
  token.attrSet("title", raw);
  token.attrSet("data-raw", raw);
  return defaultLinkOpen(tokens, idx, options, env, self);
};

// Every code block gets a Copy button under the code, inside the block. A
// block of Hebrew text (a prompt, a message) is not code: it takes the
// conversation's direction and wraps its lines.
const COPY_CODE = `<button class="mini code-copy" type="button" data-act="code">${icon("copy")}<span>Copy code</span></button>`;
for (const rule of ["fence", "code_block"] as const) {
  const defaultRule =
    md.renderer.rules[rule] ?? ((tokens, idx, options, _env, self) => self.renderToken(tokens, idx, options));
  md.renderer.rules[rule] = (tokens, idx, options, env, self) => {
    const text = isHebrewTextBlock(tokens[idx].content, tokens[idx].info) ? " text" : "";
    return `<div class="code-wrap${text}">${defaultRule(tokens, idx, options, env, self)}${COPY_CODE}</div>`;
  };
}

const MONTH_DAY = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" });
const TIME = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit" });

function dateTime(iso: string | undefined): string {
  if (!iso) return "";
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? "" : `${MONTH_DAY.format(d)} · ${TIME.format(d)}`;
}

function time(iso: string): string {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? "" : TIME.format(d);
}

function isRealMessage(record: RawJsonlRecord): boolean {
  if (record.type !== "user" && record.type !== "assistant") return false;
  if ((record as Record<string, unknown>)["isSidechain"] === true) return false;
  return typeof (record as Record<string, unknown>)["uuid"] === "string";
}

interface ContextStats {
  pct: number;
  used: string;
  window: string;
  tier: "ok" | "warn" | "high" | "crit";
  estimate: boolean;
  model: string | undefined;
  tooltip: string;
}

function formatTokens(n: number): string {
  if (n >= 1_000_000) return `${+(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1000) return `${Math.round(n / 1000)}K`;
  return String(n);
}

export function contextStats(records: RawJsonlRecord[], messages: MessageRecord[]): ContextStats {
  const usage = readLastUsage(records);
  const estimate = !usage;
  const tokens = usage
    ? contextTokens(usage)
    : Math.round(messages.map((m) => extractBlocks(m).map((b) => b.text).join("\n")).join("\n").length / 4);
  const windowSize = CONTEXT_WINDOW;
  const pct = Math.min(100, (tokens / windowSize) * 100);
  const model = formatModelName(usage?.model);
  return {
    pct,
    used: formatTokens(tokens),
    window: formatTokens(windowSize),
    tier: pct >= 95 ? "crit" : pct >= 80 ? "high" : pct >= 50 ? "warn" : "ok",
    estimate,
    model,
    tooltip: estimate
      ? "Estimated from the text length: this conversation has no usage data."
      : `${tokens.toLocaleString("en-US")} of ${windowSize.toLocaleString("en-US")} tokens${model ? ` · ${model}` : ""}`,
  };
}

/**
 * A message with text (yours or Claude's), or the steps between two of them.
 * Claude Code writes every tool call, tool result and thinking as its own
 * record; a run of them becomes one steps item ("5 tool calls · Edit, Bash").
 */
export type ViewerItem = { kind: "message"; message: MessageRecord } | { kind: "steps"; messages: MessageRecord[] };

export function toItems(messages: MessageRecord[]): ViewerItem[] {
  const items: ViewerItem[] = [];
  for (const message of messages) {
    const hasText = extractBlocks(message).some((b) => b.kind === "text" && b.text.trim() !== "");
    if (hasText) {
      items.push({ kind: "message", message });
      continue;
    }
    const last = items[items.length - 1];
    if (last?.kind === "steps") last.messages.push(message);
    else items.push({ kind: "steps", messages: [message] });
  }
  return items;
}

/**
 * One exchange: your message, what Claude did on the way, and Claude's
 * answer, the last thing it wrote before your next message. The work is
 * everything else: its running notes, tool calls, results and thinking.
 */
export interface Turn {
  user: MessageRecord | null;
  work: ViewerItem[];
  answer: MessageRecord | null;
}

export function toTurns(messages: MessageRecord[]): Turn[] {
  const groups: { user: MessageRecord | null; items: ViewerItem[] }[] = [];
  for (const item of toItems(messages)) {
    if (item.kind === "message" && item.message.type === "user") {
      groups.push({ user: item.message, items: [] });
      continue;
    }
    if (groups.length === 0) groups.push({ user: null, items: [] });
    groups[groups.length - 1].items.push(item);
  }
  return groups.map(({ user, items }) => {
    let at = -1;
    for (let i = items.length - 1; i >= 0; i--) {
      if (items[i].kind === "message") {
        at = i;
        break;
      }
    }
    const answer = at >= 0 ? (items[at] as { kind: "message"; message: MessageRecord }).message : null;
    return { user, work: items.filter((_, i) => i !== at), answer };
  });
}

function renderBlocks(blocks: ContentBlock[]): string {
  return blocks
    .map((b) => {
      if (b.kind === "thinking") {
        const text = b.text.trim() ? escapeHtml(b.text) : "Thinking was not stored. Claude Code keeps only its signature.";
        return `<details class="block thinking"><summary>${icon("brain")}Thinking</summary><div class="thinking-text">${text}</div></details>`;
      }
      if (b.kind === "tool") {
        const [first, ...rest] = b.text.split("\n");
        return `<details class="block tool"><summary>${icon("tool")}${escapeHtml(toolSummary(first))}</summary><div class="tool-text">${escapeHtml(rest.join("\n") || first)}</div></details>`;
      }
      // data-md keeps the markdown source, so Copy and Save export the
      // original text rather than the rendered plain text.
      return `<div class="block text" data-md="${escapeHtml(b.text)}">${md.render(b.text)}</div>`;
    })
    .join("");
}

/**
 * Text Claude Code or the editor attaches to your message (<system-reminder>,
 * <ide_opened_file>, a browser's instructions): one or more tagged blocks at
 * the start of a text part. They fold away; only your own words stay in the
 * bubble. A slash command shows as the command itself.
 */
const LEADING_TAG = /^\s*<([a-z][\w-]*)(?:\s[^>]*)?>([\s\S]*?)<\/\1(?:\s[^>]*)?>/i;

function splitAttachments(blocks: ContentBlock[]): { own: ContentBlock[]; attached: { tag: string; text: string }[] } {
  const own: ContentBlock[] = [];
  const attached: { tag: string; text: string }[] = [];
  for (const b of blocks) {
    if (b.kind !== "text") {
      own.push(b);
      continue;
    }
    let rest = b.text;
    let m: RegExpExecArray | null;
    while ((m = LEADING_TAG.exec(rest))) {
      const tag = m[1].toLowerCase();
      const inner = m[2].trim();
      // A slash command is your own words: its name and arguments stay; the
      // message tag only repeats the name.
      if (tag === "command-name" || tag === "command-args") {
        if (inner) own.push({ kind: "text", text: tag === "command-name" ? "`" + inner + "`" : inner });
      } else if (tag !== "command-message") {
        attached.push({ tag, text: inner });
      }
      rest = rest.slice(m[0].length);
    }
    if (rest.trim()) own.push({ kind: "text", text: rest.trim() });
  }
  return { own, attached };
}

function renderAttachments(attached: { tag: string; text: string }[]): string {
  return attached
    .map((a) =>
      a.tag === "pasted_content"
        ? `<details class="block attach pasted"><summary>${icon("fileText")}Pasted text</summary><div class="tool-text">${escapeHtml(a.text)}</div></details>`
        : `<details class="block attach"><summary>${icon("fileText")}Attached: ${escapeHtml(a.tag)}</summary><div class="tool-text">${escapeHtml(a.text)}</div></details>`,
    )
    .join("");
}

function preview(blocks: ContentBlock[]): string {
  const flat = blocks.filter((b) => b.kind === "text").map((b) => b.text).join(" ").replace(/\s+/g, " ").trim();
  return flat.length > 120 ? `${flat.slice(0, 120)}…` : flat;
}

interface Speech {
  /** "claude" is whichever agent answered; `agent` says which. */
  who: "you" | "claude";
  agent: AgentId;
  message: MessageRecord;
  body: string;
  blocks: ContentBlock[];
  /** Open on arrival; the rest start closed, showing their first lines. */
  open: boolean;
}

/** A message: a header with the speaker's icon, name and time, over its card. */
function article({ who, agent, message, body, blocks, open }: Speech): string {
  const claude = who === "claude";
  const name = claude ? AGENT_NAMES[agent] : "You";
  const modelRaw = (message.message as Record<string, unknown>)?.["model"];
  const model = claude && typeof modelRaw === "string" ? formatModelName(modelRaw) : undefined;
  return `
    <article class="msg unit ${who}${open ? "" : " collapsed"}" data-key="${escapeHtml(message.uuid)}" data-who="${name}" data-when="${escapeHtml(dateTime(message.timestamp))}">
      <div class="msg-head">
        <button class="msg-toggle" type="button" aria-expanded="${open}">
          <span class="avatar${claude ? ` avatar-${agent}` : ""}" aria-hidden="true">${claude ? agentMark(agent) : icon("user")}</span>
          <strong class="who"${model ? ` title="${escapeHtml(model)}"` : ""}>${name}</strong>
          <time datetime="${escapeHtml(message.timestamp)}" title="${escapeHtml(dateTime(message.timestamp))}">${escapeHtml(time(message.timestamp))}</time>
          <span class="preview">${escapeHtml(preview(blocks))}</span>
        </button>
        <span class="actions">
          <button class="mini" type="button" data-act="copy">${icon("copy")}<span>Copy</span></button>
          <button class="mini mdhe" type="button" data-act="mdhe" title="Open in Marko">${icon("externalLink")}<span>Marko</span></button>
        </span>
        <span class="chev" aria-hidden="true">${icon("chevronDown")}</span>
      </div>
      <div class="msg-body">${body || '<p class="muted">Empty message</p>'}</div>
    </article>`;
}

/** "[Tool: Read]" becomes "Read"; "[Tool result]" stays "Tool result". */
function toolSummary(firstLine: string): string {
  const m = /^\[Tool: (.+)\]$/.exec(firstLine.trim());
  if (m) return m[1];
  return firstLine.trim() === "[Tool result]" ? "Tool result" : firstLine.trim() || "Tool";
}

function plural(n: number, one: string, many: string): string {
  return `${n} ${n === 1 ? one : many}`;
}

/** What a run of blocks did: "3 tool calls, thinking" and the tools' names. */
function describeSteps(blocks: ContentBlock[]): { label: string; names: string[] } {
  const calls = blocks.filter((b) => b.kind === "tool" && b.text.startsWith("[Tool: ")).map((b) => toolSummary(b.text.split("\n")[0]));
  const thinking = blocks.some((b) => b.kind === "thinking");
  const results = blocks.some((b) => b.kind === "tool");
  const parts = [calls.length ? plural(calls.length, "tool call", "tool calls") : results ? "Tool results" : "", thinking ? "thinking" : ""].filter(Boolean);
  const label = parts.join(", ");
  return { label: label ? label.charAt(0).toUpperCase() + label.slice(1) : "Empty steps", names: [...new Set(calls)] };
}

function names(list: string[]): string {
  return list.length ? ` · ${list.slice(0, 4).join(", ")}${list.length > 4 ? ", …" : ""}` : "";
}

/**
 * The agent's work between your message and its answer, folded into one quiet
 * line: "12 updates, 31 tool calls · Read, Edit, Bash". Open, it shows the
 * running notes and each run of steps, each folded again.
 */
function renderWork(items: ViewerItem[], extra: ContentBlock[], answerAt: string | undefined, agent: AgentId, key: string): string {
  if (items.length === 0 && extra.length === 0) return "";
  const all: ContentBlock[] = [];
  let updates = 0;
  const parts = items.map((item) => {
    if (item.kind === "message") {
      updates++;
      const blocks = extractBlocks(item.message);
      all.push(...blocks);
      return `<div class="note unit" data-who="${AGENT_NAMES[agent]}" data-when="${escapeHtml(dateTime(item.message.timestamp))}">${renderBlocks(blocks)}</div>`;
    }
    const blocks = item.messages.flatMap((m) => extractBlocks(m));
    all.push(...blocks);
    const { label, names: tools } = describeSteps(blocks);
    return `<details class="step unit" data-key="${escapeHtml(item.messages[0].uuid)}" data-who="${escapeHtml(label)}" data-when="${escapeHtml(dateTime(item.messages[0].timestamp))}"><summary>${icon(blocks.some((b) => b.kind === "tool") ? "tool" : "brain")}<span>${escapeHtml(label)}${escapeHtml(names(tools))}</span></summary><div class="step-body">${renderBlocks(blocks)}</div></details>`;
  });
  if (extra.length) {
    all.push(...extra);
    const { label, names: tools } = describeSteps(extra);
    parts.push(`<details class="step unit" data-who="${escapeHtml(label)}" data-when="${escapeHtml(dateTime(answerAt))}"><summary>${icon(extra.some((b) => b.kind === "tool") ? "tool" : "brain")}<span>${escapeHtml(label)}${escapeHtml(names(tools))}</span></summary><div class="step-body">${renderBlocks(extra)}</div></details>`);
  }
  const { names: tools } = describeSteps(all);
  const calls = all.filter((b) => b.kind === "tool" && b.text.startsWith("[Tool: ")).length;
  const summary = [updates ? plural(updates, "update", "updates") : "", calls ? plural(calls, "tool call", "tool calls") : ""].filter(Boolean).join(", ") || "Thinking";
  return `<details class="work" data-key="${escapeHtml(`work:${key}`)}"><summary>${icon("chevronRight")}<span>${escapeHtml(summary + names(tools))}</span></summary><div class="work-body">${parts.join("")}</div></details>`;
}

/** `open`: which of the exchange's messages starts open, if any. */
function renderTurn(turn: Turn, agent: AgentId, open: "you" | "claude" | null): RenderedTurn {
  let you = "";
  if (turn.user) {
    const { own, attached } = splitAttachments(extractBlocks(turn.user));
    you = article({ who: "you", agent, message: turn.user, body: renderAttachments(attached) + renderBlocks(own), blocks: own, open: open === "you" });
  }
  // The answer's bubble holds its text; its thinking or tool calls join the work.
  const answerBlocks = turn.answer ? extractBlocks(turn.answer) : [];
  const text = answerBlocks.filter((b) => b.kind === "text");
  const key = turn.user?.uuid ?? turn.answer?.uuid ?? "";
  const work = renderWork(turn.work, answerBlocks.filter((b) => b.kind !== "text"), turn.answer?.timestamp, agent, key);
  const answer = turn.answer ? article({ who: "claude", agent, message: turn.answer, body: renderBlocks(text), blocks: text, open: open === "claude" }) : "";
  const inner = `${you}${work}${answer}`;
  const h = fingerprint(inner);
  return { h, html: `<section class="turn" data-h="${h}">${inner}</section>` };
}

/** JSON inside a <script>: no "</script>" can close it early. */
function scriptJson(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

/** The agent's stripe takes the project's color; without one, the Benefits green. */
const DEFAULT_BUBBLE = "#10B981";

export function viewerParts({ meta, records }: Pick<ViewerInput, "meta" | "records">): ViewerParts {
  const messages = records.filter(isRealMessage) as MessageRecord[];
  const stats = contextStats(records, messages);
  // Like a messaging app: the oldest exchange at the top, the newest at the
  // bottom, and the page opens at the bottom. Inside an exchange, top to
  // bottom: your message, the work, the answer.
  const agent = meta.source;
  const agentName = AGENT_NAMES[agent];
  // Every message starts closed but the latest answer (or, with no answer
  // yet, the latest message): the conversation reads like a closed thread.
  const turns = toTurns(messages);
  const lastAnswer = turns.map((t) => Boolean(t.answer)).lastIndexOf(true);
  const opened = (i: number): "you" | "claude" | null =>
    lastAnswer >= 0 ? (i === lastAnswer ? "claude" : null) : i === turns.length - 1 ? "you" : null;
  const started = dateTime(meta.firstMessageAt ?? messages[0]?.timestamp);
  return {
    title: meta.title,
    meta: `${started ? `<span>${escapeHtml(started)}</span>` : ""}
      <span>${messages.length} ${messages.length === 1 ? "message" : "messages"}</span>
      <span class="agent">${agentMark(agent)}${escapeHtml(stats.model && agent === "claude" ? `${agentName} ${stats.model}` : agentName)}</span>`,
    // Cursor's and Antigravity's files carry no usage: no context bar.
    context: agent !== "claude" ? "" : `<div class="context" title="${escapeHtml(stats.tooltip)}">
      <span>Context<strong>${Math.round(stats.pct)}%</strong></span>
      <div class="bar"><i class="tier-${stats.tier}" style="width:${stats.pct.toFixed(1)}%"></i></div>
      <span>${stats.estimate ? '<span class="est">Estimated</span> · ' : ""}${stats.used} / ${stats.window}</span>
    </div>`,
    turns: turns.map((t, i) => renderTurn(t, agent, opened(i))),
  };
}

/** The header's button into the agent's own chat; hidden when this window cannot open it. */
export function openInButton(openIn: OpenableAgent | null): string {
  const label = openIn ? `Open in ${OPEN_IN_AGENT_NAMES[openIn]}` : "";
  return `<button class="btn open-in" type="button" id="open-in" title="${label}"${openIn ? "" : " hidden"}>${openIn ? agentMark(openIn) : ""}<span>${label}</span>${icon("arrowUpRight")}</button>`;
}

export function buildViewerHtml(input: ViewerInput): string {
  const { meta, prefs, flags } = input;
  const parts = viewerParts(input);
  const agent = meta.source;
  const agentName = AGENT_NAMES[agent];
  // Cursor's and Antigravity's files belong to them: no rename, archive or delete.
  const readOnly = agent !== "claude";
  const projectColor = input.projectColor && /^#[0-9a-f]{6}$/i.test(input.projectColor) ? input.projectColor : null;
  const color = projectColor ? ` style="--c:${projectColor}"` : "";
  const textSize = cleanTextSize(flags.textSize);

  const body = `
<div class="viewer" style="--proj:${projectColor ?? DEFAULT_BUBBLE}">
  <header class="vhead">
    <div class="eyebrow"><i class="pdot"${color}></i><span>${escapeHtml(meta.projectDisplayName)}</span><span class="kind">Conversation</span></div>
    <div class="heading-row">
      <h1 dir="auto">${escapeHtml(parts.title)}</h1>
      ${openInButton(input.openIn ?? null)}
      <button class="btn" type="button" id="more" aria-haspopup="menu" aria-expanded="false"><span>More</span>${icon("dots")}</button>
    </div>
    <div class="meta" id="meta">
      ${parts.meta}
    </div>
    <div class="tools">
      <div class="find" role="search">
        ${icon("search")}
        <input id="find" type="search" placeholder="Find in conversation" aria-label="Find in conversation" spellcheck="false" autocomplete="off" />
        <span class="count" id="find-count" aria-live="polite"></span>
        <button class="icon-btn" type="button" id="prev" aria-label="Previous match" disabled>${icon("arrowUp")}</button>
        <button class="icon-btn" type="button" id="next" aria-label="Next match" disabled>${icon("arrowDown")}</button>
      </div>
      <div class="seg" role="group" aria-label="Text direction">
        <button class="glyph" type="button" data-dir="ltr" aria-pressed="false" title="Left to right" aria-label="Left to right">${icon("letterB")}</button>
        <button class="glyph" type="button" data-dir="rtl" aria-pressed="false" title="Right to left" aria-label="Right to left">${icon("letterBet")}</button>
      </div>
      <div class="seg text-size" role="group" aria-label="Text size">
        <button class="glyph" type="button" id="text-smaller" title="Smaller text" aria-label="Smaller text">${icon("textSmaller")}</button>
        <button class="pct" type="button" id="text-reset" title="Back to 100%" aria-label="Text size ${textSize}%, back to 100%">${textSize}%</button>
        <button class="glyph" type="button" id="text-larger" title="Larger text" aria-label="Larger text">${icon("textLarger")}</button>
      </div>
      <button class="btn" type="button" id="display" aria-haspopup="true" aria-expanded="false">${icon("adjustments")}<span>Display</span></button>
      <button class="btn" type="button" id="collapse">${icon("chevronsUp")}<span>Collapse all</span></button>
    </div>
    <div id="context-slot">${parts.context}</div>
    <div class="hidden-matches" id="hidden-matches" hidden><span id="hidden-count"></span> in hidden parts. <button class="link" type="button" id="show-hidden">Show them</button></div>
  </header>
  <main class="messages" id="messages">
    <div class="column" id="column" dir="${prefs.direction}" style="zoom:${textSize / 100}">
${parts.turns.map((t) => t.html).join("\n") || EMPTY_CONVERSATION}
    </div>
  </main>
  <footer class="vfoot">
    <span>Read-only conversation</span>
    <a href="${BENEFITS_URL}">Part of Benefits${icon("externalLink")}</a>
  </footer>
</div>
<button class="icon-btn framed to-latest" type="button" id="to-latest" title="Go to the latest message" aria-label="Go to the latest message" hidden>${icon("arrowDown")}</button>
<div class="menu" id="more-menu" role="menu" aria-label="Conversation actions" hidden>
  ${readOnly ? "" : `<button type="button" role="menuitem" data-action="rename">${icon("pencil")}Rename</button>
  <hr />`}
  <button type="button" role="menuitem" data-action="exportFull">${icon("download")}Save full conversation</button>
  <button type="button" role="menuitem" data-action="exportVisible">${icon("download")}Save visible messages</button>
  <hr />
  ${readOnly ? "" : meta.archived
    ? `<button type="button" role="menuitem" data-action="restore">${icon("restore")}Restore from archive</button>`
    : `<button type="button" role="menuitem" data-action="archive">${icon("archive")}Archive</button>`}
  <button type="button" role="menuitem" data-action="reveal">${icon("list")}Show in list</button>
  ${readOnly ? "" : `<hr />
  <button type="button" role="menuitem" class="danger" data-action="delete">${icon("trash")}Delete</button>`}
</div>
<div class="menu" id="display-menu" aria-label="Display" hidden>
  <label>Hide ${escapeHtml(agentName)}'s work<input type="checkbox" class="switch" role="switch" data-pref="hideWork" /></label>
  <label>Hide thinking<input type="checkbox" class="switch" role="switch" data-pref="hideThinking" /></label>
  <p class="menu-note">Applies to every conversation viewer.</p>
</div>
<div class="toast" id="toast" role="status" aria-live="polite"></div>`;

  const script = `
  const INITIAL = ${scriptJson({ prefs, title: meta.title, textSize, textSizes: TEXT_SIZES })};
  document.body.classList.toggle('no-code-copy', ${!flags.codeCopy});
  document.body.classList.toggle('no-mdhe', ${!flags.mdHe});
${VIEWER_SCRIPT}`;

  return renderWebviewPage({ fonts: input.fonts, theme: input.theme, title: meta.title, css: VIEWER_CSS + agentMarkCss(), body, script });
}
