// Shared pieces of every post: the canvas shell, header with logos, kicker and title, join
// block, person line, fact cell, voice-wave motif, slide footer and the slide deck with its
// closing "join" slide. Post types only arrange these; none of them writes this markup itself.
//
// Every post is designed on a canvas 1080 units wide and scaled to the format's pixels, so the
// two landscape formats share one layout and type sizes follow `width / 1080` (brand/README.md).
//
// Nothing overflows because every layout budgets its height here, from string lengths: a piece
// reports the height it will take, and the title, lists and optional pieces are sized or dropped
// to fit what is left. The numbers mirror templates/base.css; change them together.
import { readFileSync } from "node:fs";
import { join as joinPath } from "node:path";
import { discordUrl, displayUrl, formatDateShort, formatTime, formatTimeRange, hostsOf, speakerLine } from "../src/format.ts";
import { REPO_ROOT } from "../src/paths.ts";
import type { Format, Person, TemplateContext } from "../src/types.ts";
import { emWidth, fitBlock, fitLine, fitList, REGULAR, SERIF, textHeight } from "./fit.ts";
import { escapeHtml as e } from "./html.ts";

/** Surface of a post: white, light grey, near-black, or the SIG's accent colour. */
export type Theme = "paper" | "mist" | "ink" | "accent";

/** `tall` 4:5, `story` 9:16 with platform safe areas, `wide` landscape with a side panel. */
export type Layout = "tall" | "story" | "wide";

/** A piece of a layout with the height it is expected to take. */
export interface Block {
  html: string;
  height: number;
  /** Dropped, last first, when the layout runs out of room. */
  optional?: boolean;
  /** A shorter version to use, before dropping anything, when the layout runs out of room. */
  fallback?: Block;
}

export const DESIGN_WIDTH = 1080;
/** Content width of tall and story posts. */
export const TALL_WIDTH = 936;
/** Content width of the main column of a wide post that has a side panel. */
export const MAIN_WIDTH = 580;
/** Content width of a wide post without a side panel. */
export const SOLO_WIDTH = 960;
/** Content width of the side panel. */
const SIDE_WIDTH = 304;
/** Gap between the pieces inside `<main>` of a tall post, and between those of a wide one. */
export const GAP = 32;
export const WIDE_GAP = 22;
/** Smallest height the wave is drawn at. */
export const WAVE_MIN = 40;
export const WIDE_WAVE_MIN = 24;
/** Height of the slide footer. */
export const FOOT = 48;

export function layoutOf(format: Format): Layout {
  if (format.width > format.height) return "wide";
  return format.height / format.width > 1.5 ? "story" : "tall";
}

/** The canvas: sets the scale, the theme and the SIG's colours. `modifier` adds classes. */
export function post(ctx: TemplateContext, theme: Theme, inner: string, modifier = ""): string {
  const scale = ctx.format.width / DESIGN_WIDTH;
  const style = [
    `--k:${scale.toFixed(6)}`,
    `--h:${(ctx.format.height / scale).toFixed(3)}px`,
    `--accent:${e(ctx.sig.color)}`,
    `--accent-ink:${e(ctx.sig.colorInk)}`,
  ].join(";");
  const layout = layoutOf(ctx.format);
  const classes = ["post", `post--${layout}`, `t-${theme}`, modifier].filter(Boolean).join(" ");
  // Stories keep content out of the bottom 340 px; a faint wave there stops it looking unfinished.
  const zone = layout === "story" && !modifier.includes("post--cover") ? wave(ctx.session.id, 26, "wave--zone") : "";
  return `<div class="${classes}" style="${style}">${zone}${inner}</div>`;
}

function headHeight(layout: Layout, theme: Theme, hero: boolean): number {
  if (layout === "wide") return theme === "accent" ? 104 : 84;
  if (hero) return 152;
  return theme === "accent" ? 124 : 116;
}

/**
 * Height left for `<main>` on a tall or story post, under the header and above a join bar or
 * slide footer `foot` units high (0 for none).
 */
export function tallRoom(ctx: TemplateContext, theme: Theme, foot: number, hero = false): number {
  const layout = layoutOf(ctx.format);
  const inner = layout === "story" ? 1920 - 266 - 356 : 1350 - 144;
  return inner - headHeight(layout, theme, hero) - foot - 36 * (foot > 0 ? 2 : 1);
}

/** Height left under the header in the main column of a wide post. `padding` is top plus bottom. */
export function wideRoom(ctx: TemplateContext, theme: Theme): number {
  const units = ctx.format.height / (ctx.format.width / DESIGN_WIDTH);
  return units - 120 - headHeight("wide", theme, false) - WIDE_GAP;
}

/**
 * Logos on the left, the post-type tag on the right. On ink the lockup's `-white` variant is
 * used (brand/README.md: every logo has one). A general FORA post shows the mark with the
 * community's full name, since the mark alone is small.
 */
export function header(ctx: TemplateContext, theme: Theme, tag = "", modifier = ""): string {
  const { sig, community } = ctx;
  const path = theme === "ink" ? sig.lockup.replace(/\.svg$/, "-white.svg") : sig.lockup;
  const isCommunity = sig.lockup === community.logo;
  const alt = isCommunity ? community.name : `${sig.short} × ${community.name}`;
  const name = isCommunity ? `<span class="brand__name">${e(community.fullName)}</span>` : "";
  const brand = `<div class="brand"><img class="brand__logo" src="${e(ctx.asset(path))}" alt="${e(alt)}">${name}</div>`;
  const tagHtml = tag ? `<p class="tag">${e(tag)}</p>` : "";
  return `<header class="${["head", modifier].filter(Boolean).join(" ")}">${brand}${tagHtml}</header>`;
}

/** Crisp Discord-style speaker icon for voice channels, matching the surrounding text colour. */
export const SPEAKER_ICON =
  '<svg class="vc-icon" viewBox="0 0 24 24" width="0.95em" height="0.95em" fill="currentColor" aria-hidden="true" style="display:inline-block;vertical-align:-0.14em;margin-right:0.18em"><path d="M11.383 3.079a1 1 0 0 1 1.617.785v16.272a1 1 0 0 1-1.617.785L6.57 17H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h3.57l4.813-3.921ZM16.36 7.757a1 1 0 0 1 1.414 0 6 6 0 0 1 0 8.486 1 1 0 1 1-1.414-1.415 4 4 0 0 0 0-5.656 1 1 0 0 1 0-1.415Zm2.828-2.828a1 1 0 0 1 1.414 0 10 10 0 0 1 0 14.142 1 1 0 1 1-1.414-1.414 8 8 0 0 0 0-11.314 1 1 0 0 1 0-1.414Z"/></svg>';

/** Replace a speaker emoji in escaped text with the inline vector speaker icon. */
export function renderSpeaker(escaped: string): string {
  return escaped.replaceAll("🔊 ", SPEAKER_ICON).replaceAll("🔊", SPEAKER_ICON);
}

/** The voice channel's name in bold with a speaker icon; a short name never breaks at its hyphens. */
export function channel(name: string): string {
  return `<b${name.length <= 24 ? ' class="nowrap"' : ""}>${SPEAKER_ICON}${e(name)}</b>`;
}

/**
 * "Day · time" with the dots tied to the word before them and "WIB" to its time, so a line
 * breaks after a dot and never starts with one or splits "19.30 WIB".
 */
export function dotted(text: string): string {
  return text.replaceAll(" · ", "\u00a0· ").replaceAll(" WIB", "\u00a0WIB");
}

/**
 * Keeps short tokens with their neighbour, so a balanced title never breaks around them:
 * "Argo CD:" stays together, and "di" or "ke" stays with the word it introduces.
 */
export function tidy(text: string): string {
  const words = text.split(" ");
  return words
    .map((word, index) => {
      if (index === 0) return word;
      const short = /^[A-Z0-9]{1,3}$/.test(word.replace(/[:,.;!?]+$/, ""));
      const afterParticle = /^[a-z]{1,2}$/.test(words[index - 1] ?? "");
      return (short || afterParticle ? "\u00a0" : " ") + word;
    })
    .join("");
}

/** A heading at the largest of `sizes` that fits `room` units of height, with the height it takes. */
export function heading(text: string, width: number, sizes: readonly number[], room: number): Block {
  const size = fitBlock(text, width, room, sizes) ?? sizes[sizes.length - 1] ?? 24;
  return {
    html: `<h1 class="title" style="font-size:${size}px">${e(tidy(text))}</h1>`,
    height: textHeight(text, size, width, 1.04),
  };
}

/** Series and theme after `lead`, as the kicker shows them. */
export function kickerText(ctx: TemplateContext, lead: string): string {
  const { series, theme } = ctx.session;
  return [lead, series, theme].filter((part) => part !== undefined && part !== "").join(" · ");
}

/** "CLOUD NATIVE 101 · KUBERNETES": series and theme, or the theme alone, after `lead`. */
export function kicker(ctx: TemplateContext, lead = ""): string {
  return `<p class="kicker">${e(kickerText(ctx, lead))}</p>`;
}

/** Height of a kicker: caps with tracking, beside its square mark. */
export function kickerHeight(text: string, width: number, wideLayout = false): number {
  const size = wideLayout ? 21 : 24;
  return textHeight(text.toUpperCase(), size * 1.12, width - 34, 1.25);
}

/** Width over height of the session's `image` (PNG header; 1 for any other file, e.g. SVG). */
function aspectOf(path: string): number {
  const file = readFileSync(joinPath(REPO_ROOT, path));
  if (file.length < 24 || file.readUInt32BE(0) !== 0x89504e47) return 1;
  return file.readUInt32BE(16) / file.readUInt32BE(20);
}

/**
 * The session's `image` as the quiet figure behind a cover's text, in the place of the integral:
 * the right-hand side of the canvas, dim, inverted on ink (templates/base.css sizes it by layout).
 */
export function backdrop(ctx: TemplateContext, fallback: string): string {
  const image = ctx.session.image;
  if (image === undefined) return fallback;
  return `<img class="mark mark--back" src="${e(ctx.asset(image.src))}" alt="${e(image.alt)}">`;
}

/** Height of the session's `image` beside the title, at most, and the gap to the text. */
const MARK_HEIGHT = { tall: 280, wide: 170 };
const MARK_GAP = 28;

/**
 * Kicker, the session title at the largest of `sizes` that fits `room` units of height, and
 * the subtitle when the title can keep at least 60% of its largest size beside it. The session's
 * `image` stands to the right of all three, as tall as `room` allows, unless `withImage` is false.
 * `fits` is false when even the smallest title is too tall for `room`.
 */
export function lede(
  ctx: TemplateContext,
  width: number,
  sizes: readonly number[],
  room: number,
  withSubtitle: boolean,
  withImage = true,
): { html: string; fits: boolean } {
  const { title, subtitle = "" } = ctx.session;
  const isWide = layoutOf(ctx.format) === "wide";
  const gap = isWide ? 12 : 20;
  const image = withImage ? ctx.session.image : undefined;
  const markHeight = Math.min(room, isWide ? MARK_HEIGHT.wide : MARK_HEIGHT.tall);
  const markWidth = image === undefined ? 0 : Math.round(markHeight * aspectOf(image.src));
  const outer = width;
  width = image === undefined ? width : outer - markWidth - MARK_GAP;
  const topHeight = kickerHeight(kickerText(ctx, ""), width, isWide);
  const titleRoom = room - topHeight - gap;
  const subHeight = gap + textHeight(subtitle, isWide ? 28 : 44, width, 1.15, SERIF);
  const large = sizes.filter((size) => size >= (sizes[0] ?? 0) * 0.6);
  const withSub = withSubtitle && subtitle !== "" ? fitBlock(title, width, titleRoom - subHeight, large) : undefined;
  const size = withSub ?? fitBlock(title, width, titleRoom, sizes);
  const sub = withSub !== undefined ? `<p class="subtitle">${e(subtitle)}</p>` : "";
  const shown = size ?? sizes[sizes.length - 1] ?? 24;
  const text = `<div class="lede">${kicker(ctx)}<h1 class="title" style="font-size:${shown}px">${e(tidy(title))}</h1>${sub}</div>`;
  const img =
    image === undefined
      ? ""
      : `<img class="mark mark--side" style="width:${markWidth}px;height:${markHeight}px" src="${e(ctx.asset(image.src))}" alt="${e(image.alt)}">`;
  return {
    html: image === undefined ? text : `<div class="lede-row">${text}${img}</div>`,
    fits: size !== undefined,
  };
}

/**
 * The voice motif: a row of rounded bars like a recorded waveform. Heights come from `seed`
 * (the session id), so every session has its own, and the same one on every post.
 */
export function wave(seed: string, bars: number, modifier = ""): string {
  let state = 2166136261;
  for (const ch of seed) state = Math.imul(state ^ (ch.codePointAt(0) ?? 0), 16777619);
  const next = () => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    return (state >>> 0) / 4294967296;
  };
  const phase = next() * Math.PI * 2;
  const spans: string[] = [];
  for (let i = 0; i < bars; i += 1) {
    const envelope = 0.3 + 0.7 * Math.abs(Math.sin(i * 0.41 + phase) * Math.cos(i * 0.13 + phase / 2));
    const height = Math.max(8, Math.round((0.35 + 0.65 * next()) * envelope * 100));
    spans.push(`<i style="height:${height}%"></i>`);
  }
  return `<div class="${["wave", modifier].filter(Boolean).join(" ")}" aria-hidden="true">${spans.join("")}</div>`;
}

/** `soon` before the session, `now` while it is live, `next` after it. */
export type JoinMode = "soon" | "now" | "next";

const JOIN_LEAD: Record<JoinMode, string> = {
  soon: "Masuk",
  now: "Masuk sekarang ke",
  next: "Sesi berikutnya di",
};

const JOIN_ICON = '<span class="join__icon" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>';

/**
 * The join block, the same on every post: "Voice channel · Discord", the channel, that anyone
 * may join the talk, and the invite URL in short form. `bar` is the strip at the bottom of
 * tall posts, `stack` the column at the bottom of a wide post's side panel.
 */
function join(ctx: TemplateContext, variant: "bar" | "stack", mode: JoinMode): Block {
  const { session, community } = ctx;
  const url = displayUrl(discordUrl(session, community));
  const bar = variant === "bar";
  const [room, max, min] = bar ? [420, 28, 24] : [SIDE_WIDTH - 38, 22, 18];
  // A long invite URL gets its own row and breaks where it must; a normal one stays on one line.
  const long = emWidth(url) * min > room;
  const size = long ? min : fitLine(url, room, max, min);
  const note = session.joinNote ?? "Join, dengarkan, dan nyalakan mic-mu!";
  const line = `${JOIN_LEAD[mode]} 🔊 ${session.voiceChannel}. ${note}`;
  const chipWidth = emWidth(url) * size * 1.03 + (bar ? 56 : 36);
  const chipHeight = (long ? textHeight(url, size, (bar ? 864 : SIDE_WIDTH) - 56, 1.2) : size * 1.2) + (bar ? 32 : 20);
  const lineWidth = bar ? (long ? 864 : 864 - 32 - chipWidth) : SIDE_WIDTH;
  const lineHeight = textHeight(line, bar ? 28 : 21, lineWidth, 1.3, REGULAR);
  const height = bar
    ? 60 + 29 + 14 + (long ? lineHeight + 14 + chipHeight : Math.max(lineHeight, chipHeight)) + 6
    : 22 + 26 + 8 + lineHeight + 16 + chipHeight + 6;
  const html = `<aside class="join join--${variant}${long ? " join--long" : ""}" data-fit>
  <p class="join__label">${JOIN_ICON}Voice channel · Discord</p>
  <p class="join__line">${JOIN_LEAD[mode]} ${channel(session.voiceChannel)}. ${e(note)}</p>
  <p class="join__url" style="font-size:${size}px">${e(url)}</p>
</aside>`;
  return { html, height };
}

/** The join block as the strip that closes a tall post. */
export function joinBar(ctx: TemplateContext, mode: JoinMode = "soon"): Block {
  return join(ctx, "bar", mode);
}

/**
 * The join bar's twin on the second image of an X pair: the same label, the day and time where
 * the first image has the invitation, and the voice channel's name in the chip.
 */
export function whenBar(ctx: TemplateContext): Block {
  const { session } = ctx;
  const when = `${formatDateShort(session)} · ${formatTimeRange(session)}`;
  const name = session.voiceChannel;
  const room = 864 - 32 - ((emWidth(name) + 1.3) * 28 * 1.03 + 56);
  // A long channel name gets its own row and breaks where it must, like a long invite URL.
  const long = emWidth(when) * 28 * 1.05 > room;
  const size = fitLine(when, long ? 864 : room, 40, 28);
  const chipHeight = (long ? textHeight(name, 28, 864 - 56, 1.2) : 28 * 1.2) + 32;
  const height = 60 + 29 + 14 + (long ? size * 1.2 + 14 + chipHeight : Math.max(size * 1.2, chipHeight)) + 6;
  const html = `<aside class="join join--bar${long ? " join--long" : ""}" data-fit>
  <p class="join__label">${JOIN_ICON}Voice channel · Discord</p>
  <p class="join__when" style="font-size:${size}px">${e(dotted(when))}</p>
  <p class="join__channel">${SPEAKER_ICON}${e(name)}</p>
</aside>`;
  return { html, height };
}

/**
 * A wide post: `main` (it starts with the header) on the theme's surface, and an ink side
 * panel with `top` blocks above the join block. Optional blocks go, last first, when the
 * panel is too short for them.
 */
export function wide(
  ctx: TemplateContext,
  theme: Theme,
  main: string,
  top: readonly Block[],
  mode: JoinMode = "soon",
  modifier = "",
): string {
  const stack = join(ctx, "stack", mode);
  const room = ctx.format.height / (ctx.format.width / DESIGN_WIDTH) - 120 - stack.height - 20;
  const blocks = [...top];
  const total = () => blocks.reduce((sum, block) => sum + block.height, 0) + 16 * Math.max(0, blocks.length - 1);
  while (total() > room) {
    const at = blocks.findLastIndex((block) => block.fallback !== undefined || block.optional === true);
    const block = blocks[at];
    if (!block) break;
    if (block.fallback) blocks[at] = block.fallback;
    else blocks.splice(at, 1);
  }
  const side = `<div class="side__top">${blocks.map((block) => block.html).join("")}</div>${stack.html}`;
  return post(ctx, theme, `<div class="wide__main" data-fit>${main}</div><div class="side" data-fit>${side}</div>`, modifier);
}

/**
 * The pixel cats of brand/people (brand/tools/build_cats.py draws them), in the order people get
 * them: the five coats, then the second cat of each. Each is embedded as a data URL, so a post's
 * HTML carries its cats with it.
 */
const COATS = ["orange-tabby", "gray-tabby", "calico", "black", "white"];
const CAT_ORDER = [1, 2].flatMap((n) => COATS.map((coat) => `${coat}-${n}`));
const catUrl = (name: string): string =>
  `data:image/svg+xml;base64,${readFileSync(joinPath(REPO_ROOT, `brand/people/cat-${name}.svg`)).toString("base64")}`;
/** At most this many faces in one row. */
const MAX_FACES = 4;
const FACES_GAP = 16;
/** Space between two faces of a row, as a share of a face. base.css repeats it. */
const FACE_GAP = 0.1;

/**
 * The cat of a person without a photo: their `cat` when set, else by their place among the host, the co-hosts, the speakers
 * and then the SIG's people, skipping cats others chose, so everyone in one post has a different cat (until there are more
 * people than cats) and a person keeps theirs on every post of a session.
 */
function catOf(ctx: TemplateContext, p: Person): string {
  if (p.cat) return catUrl(p.cat);
  const people = [...hostsOf(ctx.session), ...ctx.session.speakers, ...(ctx.sig.people ?? [])];
  const chosen = new Set(people.flatMap((q) => q.cat ?? []));
  const free = CAT_ORDER.filter((name) => !chosen.has(name));
  const pool = free.length > 0 ? free : CAT_ORDER;
  const unpicked = [...new Set(people.filter((q) => !q.cat).map((q) => q.name))];
  const index = Math.max(0, unpicked.indexOf(p.name));
  return catUrl(pool[index % pool.length] ?? "");
}

/**
 * A square portrait `size` units across: the person's photo with a ring in the SIG's colour, or
 * one of the pixel cats from brand/people when they have none. A cat has no ring and no tile: it
 * stands directly on the poster.
 */
export function avatar(ctx: TemplateContext, p: Person, size: number): string {
  // The ring grows with the portrait: 3 units on a 60-unit face, 8 on a 440-unit one.
  const style = `--s:${size}px;--ring-w:${Math.max(3, Math.round(size / 56))}px`;
  if (p.photo) return `<span class="avatar" style="${style}"><img src="${e(ctx.asset(p.photo))}" alt=""></span>`;
  return `<span class="avatar avatar--cat" style="${style}" aria-hidden="true"><img src="${catOf(ctx, p)}" alt=""></span>`;
}

/** Width of a row of `count` faces of `size`. */
export function facesWidth(count: number, size: number): number {
  return count === 0 ? 0 : size + (count - 1) * size * (1 + FACE_GAP);
}

/** The portraits of `people` in one row. */
export function faces(ctx: TemplateContext, people: readonly Person[], size: number): string {
  return `<span class="faces" style="--s:${size}px">${people.map((p) => avatar(ctx, p, size)).join("")}</span>`;
}

/** Portrait sizes of `person`: a plain line, and the two card sizes of the people slide. */
const PERSON_SIZES: Record<string, number> = { "": 60, "person--mid": 88, "person--card": 128 };

/** A person: their portrait, name, role and handle. */
export function person(ctx: TemplateContext, p: Person, modifier = ""): string {
  const meta = [p.role ?? "", p.handle ? `@${p.handle}` : ""].filter((part) => part !== "");
  const metaHtml =
    meta.length > 0 ? `<span class="person__meta">${meta.map((part) => `<span>${e(part)}</span>`).join("")}</span>` : "";
  return `<div class="${["person", modifier].filter(Boolean).join(" ")}">
  ${avatar(ctx, p, PERSON_SIZES[modifier] ?? 60)}
  <span class="person__text"><span class="person__name">${e(p.name)}</span>${metaHtml}</span>
</div>`;
}

/** Height of `person(p)` as a plain line (not a card) in a column `width` wide. */
export function personHeight(p: Person, width: number): number {
  const textWidth = width - 60 - 16;
  const meta = [p.role ?? "", p.handle ? `@${p.handle}` : ""].filter((part) => part !== "").join("  ");
  return Math.max(60, textHeight(p.name, 28, textWidth, 1.2) + textHeight(meta, 24, textWidth, 1.25, REGULAR));
}

/**
 * A labelled cell, across both columns of the facts grid when `wide`. Without a label the value
 * sits at the bottom of the cell, level with its neighbour's. `value` is HTML: escape data before passing it.
 */
export function fact(label: string, value: string, wide = false): string {
  const classes = ["fact", wide ? "fact--wide" : "", label === "" ? "fact--plain" : ""].filter(Boolean).join(" ");
  const labelHtml = label === "" ? "" : `<p class="label">${e(label)}</p>`;
  return `<div class="${classes}">${labelHtml}<div class="fact__value">${value}</div></div>`;
}

/** Height of a fact cell around a value `value` units high: rule, label (unless `labelled` is false) and gap. */
export function factHeight(value: number, labelled = true): number {
  return 18 + 3 + (labelled ? 29 + 10 : 0) + value;
}

/** Slide footer: who is posting, a hint for the next slide, and the slide number. */
export function footer(ctx: TemplateContext, index: number, total: number): string {
  const { sig, community, session, format } = ctx;
  const account = community.handles[format.platform];
  const name = sig.lockup === community.logo ? community.fullName : `${sig.short} × ${community.name}`;
  const who = account ? `${name} · @${account}` : name;
  // A LinkedIn document may be read as a PDF, page by page: each page carries the invite.
  const hint =
    format.id === "li-doc" ? displayUrl(discordUrl(session, community)) : index + 1 < total ? "Geser" : "";
  const hintHtml = hint ? `<span class="foot__hint${hint === "Geser" ? " foot__hint--next" : ""}">${e(hint)}</span>` : "";
  const page = `${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
  return `<footer class="foot"><span class="foot__who">${e(who)}</span>${hintHtml}<span class="foot__page">${page}</span></footer>`;
}

/** The closing slide of a deck: how to join, in three steps, with the invite URL. */
export function joinMain(ctx: TemplateContext, theme: Theme, mode: JoinMode = "soon"): string {
  const { session, community } = ctx;
  const url = displayUrl(discordUrl(session, community));
  const when = mode === "now" ? "sekarang" : `pada ${formatDateShort(session)}, ${formatTime(session)}`;
  const urlSize = fitBlock(url, TALL_WIDTH - 80, 120, [48, 40, 34, 28], 1.15) ?? 28;
  const steps = [
    `Buka server Discord ${community.name} lewat link di bawah.`,
    `Masuk ke voice channel ${session.voiceChannel} ${when}.`,
    session.joinNote ?? "Join, dengarkan, dan nyalakan mic-mu!",
  ];
  const inviteHeight = 72 + 29 + 14 + textHeight(url, urlSize, TALL_WIDTH - 80, 1.15);
  const stepsRoom = tallRoom(ctx, theme, FOOT) - 50 - 150 - inviteHeight - 2 * GAP;
  const { size } = fitList(steps, TALL_WIDTH, stepsRoom, [38, 34, 30, 28], { lineHeight: 1.3, gap: 0.85, factor: REGULAR, rowMin: 1.5, indent: 2.1 });
  return `<main class="main" data-fit>
  <div class="lede">
    <p class="kicker">Cara ikut</p>
    <h2 class="h2">Link-nya ada di bawah.</h2>
  </div>
  <ol class="steps" style="font-size:${size}px">
    <li><span class="n">1</span><p>${e(steps[0] ?? "")}</p></li>
    <li><span class="n">2</span><p>Masuk ke voice channel ${channel(session.voiceChannel)} ${e(when)}.</p></li>
    <li><span class="n">3</span><p>${e(steps[2] ?? "")}</p></li>
  </ol>
  <div class="invite">
    <p class="label">Voice channel · Discord</p>
    <p class="invite__url" style="font-size:${urlSize}px">${e(url)}</p>
  </div>
</main>`;
}

/**
 * A carousel or document: every slide gets the header, its `<main>` and a numbered footer.
 * `closing` is the last slide's main, normally `joinMain`.
 */
export function deck(ctx: TemplateContext, theme: Theme, tag: string, mains: readonly string[], closing: string): string[] {
  const all = [...mains, closing];
  return all.map((main, index) => post(ctx, theme, `${header(ctx, theme, tag)}${main}${footer(ctx, index, all.length)}`, "post--slide"));
}

/** "Bersama A dan B, dipandu C", as one line; `size` and `width` give its height. */
export function byline(ctx: TemplateContext, width: number, size = 28): Block {
  const line = speakerLine(ctx.session);
  return withFaces(ctx, everyone(ctx), line.charAt(0).toUpperCase() + line.slice(1), width, size);
}

/** Speakers first, then the host and the co-hosts: the order every post names them in. */
export function everyone(ctx: TemplateContext): Person[] {
  return [...ctx.session.speakers, ...hostsOf(ctx.session)];
}

/** True for the host and the co-hosts; everyone else is a speaker. */
export function isHost(ctx: TemplateContext, p: Person): boolean {
  return hostsOf(ctx.session).includes(p);
}

/**
 * A line about `people` with their faces, as `.byline` text at `size`. The faces are twice the
 * text size and sit before the line, or above it where they would leave it less than 70% of
 * the column. When a side panel is too short, the fallback is the line alone.
 */
export function withFaces(ctx: TemplateContext, people: readonly Person[], text: string, width: number, size = 28): Block {
  const plain: Block = { html: `<p class="byline">${e(text)}</p>`, height: textHeight(text, size, width, 1.35), optional: true };
  const shown = people.slice(0, MAX_FACES);
  if (shown.length === 0) return plain;
  const face = size * 2;
  const textWidth = width - facesWidth(shown.length, face) - FACES_GAP;
  const above = textWidth < width * 0.7;
  return {
    html: `<div class="who${above ? " who--above" : ""}">${faces(ctx, shown, face)}<p class="byline">${e(text)}</p></div>`,
    height: above ? face + 10 + plain.height : Math.max(face, textHeight(text, size, textWidth, 1.35)),
    optional: true,
    fallback: plain,
  };
}

/** A numbered row: the chip takes 2.1 em of the width and makes the row at least 1.5 em high. */
const LIST = { rowMin: 1.5, indent: 2.1 };

/**
 * A numbered list sized to fit `width` × `height`. When even the smallest size cannot hold
 * every item, the rest is counted in a last line instead of overflowing.
 */
export function numbered(items: readonly string[], width: number, height: number, sizes: readonly number[]): string {
  if (items.length === 0) return "";
  const fit = fitList(items, width, height, sizes, LIST);
  // The "+N" line needs a row too, so it replaces the last item that fitted.
  const shown = fit.count < items.length ? Math.max(1, fit.count - 1) : fit.count;
  const rows = items.slice(0, shown).map((item, index) => `<li><span class="n">${index + 1}</span><p>${e(item)}</p></li>`);
  if (shown < items.length) rows.push(`<li class="list__more"><p>+${items.length - shown} lagi di caption</p></li>`);
  return `<ol class="list" style="font-size:${fit.size}px">${rows.join("")}</ol>`;
}

/** "Sab, 12 Des · 19.30–21.00 WIB · voice channel x": lets a slide stand on its own. */
export function whenWhere(ctx: TemplateContext): Block {
  const { session } = ctx;
  const when = `${formatDateShort(session)} · ${formatTimeRange(session)} · voice channel`;
  return {
    html: `<p class="byline">${e(dotted(when))} ${channel(session.voiceChannel)}</p>`,
    height: textHeight(`${when} ${session.voiceChannel}`, 28, TALL_WIDTH, 1.35),
  };
}

/**
 * When and where as a block a scroller reads after the theme: the day and time large, the voice
 * channel under it. `wide` is the landscape size. Covers and the first slide use it.
 */
export function schedule(ctx: TemplateContext, wide: boolean, withWhere = true, maxWidth?: number): Block {
  const { session } = ctx;
  const when = `${formatDateShort(session)} · ${formatTimeRange(session)}`;
  const where = `voice channel ${session.voiceChannel}`;
  const [big, small] = wide ? [34, 24] : [44, 30];
  const width = maxWidth ?? (wide ? SOLO_WIDTH : TALL_WIDTH);
  if (!withWhere) return { html: `<div class="sched"><p class="sched__when">${e(when)}</p></div>`, height: textHeight(when, big, width, 1.2) };
  return {
    html: `<div class="sched"><p class="sched__when">${e(when)}</p><p class="sched__where">voice channel ${channel(session.voiceChannel)}</p></div>`,
    height: textHeight(when, big, width, 1.2) + 6 + textHeight(where, small, width, 1.3),
  };
}

/** The "about" slide of a deck: the description, the topics (unless `withTopics` is false), and when and where. */
export function aboutMain(ctx: TemplateContext, theme: Theme, label: string, withTopics = true, lead?: string): string {
  const topics = withTopics ? ctx.session.topics : [];
  // A session without a description still says what its SIG is about. A `lead` replaces it, but only above a topic list.
  const description = lead !== undefined && topics.length > 0 ? lead : ctx.session.description || ctx.sig.description;
  const where = whenWhere(ctx);
  const room = tallRoom(ctx, theme, FOOT) - 50 - where.height - 2 * GAP - 8;
  // The description goes down a size at a time until every topic fits under it at a size that still reads as a list.
  const listSizes = [44, 40, 36, 32, 28];
  const used = (candidate: number) => textHeight(description, candidate, TALL_WIDTH, 1.4, REGULAR);
  const sizes = topics.length === 0 ? [64, 58, 52, 48, 44, 40, 36, 32, 28] : [48, 44, 40, 36, 32, 28];
  const size =
    sizes.find((candidate) => {
      if (topics.length === 0) return used(candidate) <= room;
      const list = fitList(topics, TALL_WIDTH, room - used(candidate) - 24, listSizes, LIST);
      return list.count === topics.length && list.size >= 36;
    }) ?? 28;
  return `<main class="main" data-fit>
  <div class="lede">
    <p class="kicker">${e(label)}</p>
    ${description === "" ? "" : `<p class="lead" style="font-size:${size}px">${e(description)}</p>`}
  </div>
  ${numbered(topics, TALL_WIDTH, room - used(size) - 24, listSizes)}
  ${where.html}
</main>`;
}
