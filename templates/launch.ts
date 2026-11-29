// Hand-written launch post of a SIG (`Sig.launch`): the sig-intro post when the SIG has one.
// Slide 1 is the hook, set as a poster; the slides between are headline plus body lines; the last
// one is how to join, with the invite URL (the last body line) as large as it goes. The copy is
// printed verbatim: nothing here shortens or rewords it. Single-image formats get the hook with
// a small join line under it.
import type { Template, TemplateContext } from "../src/types.ts";
import { emWidth, fitBlock, fitLine, REGULAR, textHeight } from "./fit.ts";
import { escapeHtml as e } from "./html.ts";
import {
  type Block,
  FOOT,
  footer,
  GAP,
  header,
  layoutOf,
  post,
  SOLO_WIDTH,
  TALL_WIDTH,
  tallRoom,
  type Theme,
  WAVE_MIN,
  WIDE_WAVE_MIN,
  wave,
  wideRoom,
} from "./parts.ts";

type Slide = NonNullable<TemplateContext["sig"]["launch"]>["slides"][number];

const INTEGRAL = '<span class="integral" aria-hidden="true">∫</span>';

const HOOK_TALL = [176, 168, 160, 152, 144, 136, 128, 120, 112, 104, 96, 88, 80];
const HOOK_WIDE = [128, 120, 112, 104, 96, 88, 80, 72, 64, 56];
const HEAD_TALL = [88, 80, 72, 68, 64, 60, 56];
const HEAD_JOIN = [128, 120, 112, 104, 96, 88, ...HEAD_TALL];
const HEAD_WIDE = [60, 56, 52, 48, 44, 40, 36];
const BODY_TALL = [44, 40, 38, 36, 34, 32, 30, 28];
const BODY_WIDE = [34, 32, 30, 28, 26, 24, 22];

/** The one camel-case word of a headline (an error name such as CrashLoopBackOff), set as code. */
const CODE = /(?<![A-Za-z])[A-Z][a-z]+(?:[A-Z][a-z]+)+(?![A-Za-z])/;
/** The pill's side padding in em and the spare its text keeps (the estimate in fit.ts runs narrow on ExtraBold). */
const PILL_PAD = 0.4;
const PILL_SLACK = 1.06;

const launchOf = (ctx: TemplateContext) => {
  const launch = ctx.sig.launch;
  if (launch === undefined) throw new Error(`${ctx.sig.id} has no launch post`);
  return launch;
};

/** How the last slide closes: its lead lines, and the invite URL (its last body line). */
function joinParts(slide: Slide): { lead: string[]; url: string } {
  const lines = slide.body ?? [];
  return { lead: lines.slice(0, -1), url: lines[lines.length - 1] ?? "" };
}

/** A hook headline split around its code word; without one the whole text is `rest`. */
function split(text: string): { before: string; code: string; after: string } {
  const match = CODE.exec(text);
  if (!match) return { before: "", code: "", after: text };
  return { before: text.slice(0, match.index).trim(), code: match[0], after: text.slice(match.index + match[0].length).trim() };
}

interface HookBox {
  /** Content width and the height `<main>` has. */
  width: number;
  room: number;
  sizes: readonly number[];
  wide: boolean;
  /** Extra height taken by the join line, already part of the post but not of `<main>`. */
  join?: Block;
}

/**
 * The hook as `<main>`: kicker, the headline as large as `room` allows (the code word as a pill
 * the width of the column), the body line and the wave when they fit beside a headline that
 * keeps at least 55% of the largest size.
 */
function hookMain(slide: Slide, box: HookBox): string {
  const { width, room, sizes, wide } = box;
  const { before, code, after } = split(slide.headline);
  const kickerHeight = slide.kicker ? (wide ? 26 : 30) + 20 : 0;
  const lead = (slide.body ?? []).join(" ");
  const leadSize = wide ? 26 : 36;
  const leadHeight = textHeight(lead, leadSize, width, 1.4, REGULAR);
  const gap = wide ? 22 : GAP;
  const waveMin = wide ? WIDE_WAVE_MIN : WAVE_MIN;
  const options = [
    { lead: true, wave: true },
    { lead: true, wave: false },
    { lead: false, wave: false },
  ];
  const floor = (sizes[0] ?? 0) * 0.55;
  for (const [index, option] of options.entries()) {
    for (const size of sizes) {
      if (index < options.length - 1 && size < floor) break;
      const pill = code ? Math.min(Math.floor(width / (emWidth(code) * PILL_SLACK + 2 * PILL_PAD)), Math.round(size * 0.7)) : 0;
      const pillHeight = code ? pill * 1.15 + 2 * pill * 0.12 + Math.round(size * 0.1) : 0;
      const outer = [before, after].filter(Boolean);
      const textHeights = outer.reduce((sum, part) => sum + textHeight(part, size, width, 1.0), 0);
      const longest = Math.max(0, ...outer.flatMap((part) => part.split(/\s+/).map((word) => emWidth(word))));
      if (longest * size * 1.05 > width) continue;
      const title = pillHeight + textHeights;
      const parts = [kickerHeight + title, ...(option.lead && lead ? [leadHeight] : []), ...(option.wave ? [waveMin] : [])];
      const total = parts.reduce((sum, h) => sum + h, 0) + gap * (parts.length - 1);
      if (total > room) continue;
      return hookHtml(slide, { before, code, after, size, pill, lead: option.lead ? lead : "", leadSize, withWave: option.wave, wide });
    }
  }
  const last = sizes[sizes.length - 1] ?? 56;
  return hookHtml(slide, { before, code, after, size: last, pill: code ? Math.round(last * 0.7) : 0, lead: "", leadSize, withWave: false, wide });
}

function hookHtml(
  slide: Slide,
  o: { before: string; code: string; after: string; size: number; pill: number; lead: string; leadSize: number; withWave: boolean; wide: boolean },
): string {
  const text = (part: string) => (part ? `<span class="launch__line">${e(part)}</span>` : "");
  const pill = o.code
    ? `<span class="launch__code" style="font-size:${o.pill}px;margin-bottom:${Math.round(o.size * 0.1)}px">${e(o.code)}</span>`
    : "";
  return `<main class="main launch__hook" data-fit>
  <div class="lede">
    ${slide.kicker ? `<p class="kicker">${e(slide.kicker)}</p>` : ""}
    <h1 class="launch__title" style="font-size:${o.size}px">${text(o.before)}${pill}${text(o.after)}</h1>
  </div>
  ${o.lead ? `<p class="launch__lead" style="font-size:${o.leadSize}px">${e(o.lead)}</p>` : ""}
  ${o.withWave ? wave("launch", o.wide ? 72 : 52) : ""}
</main>`;
}

/** The small join line under a single-image hook: the join slide's headline, and the invite as a chip. */
function joinLine(ctx: TemplateContext, width: number, size: number): Block {
  const { slides } = launchOf(ctx);
  const last = slides[slides.length - 1];
  if (!last) return { html: "", height: 0 };
  const { url } = joinParts(last);
  const chip = emWidth(url) * size * 1.05 + 2 * 18;
  const chipHeight = size * 1.2 + 20;
  const textHeightPx = textHeight(last.headline, size, Math.max(1, width - chip - 24), 1.3, REGULAR);
  return {
    html: `<div class="launch__join" data-fit style="font-size:${size}px"><p>${e(last.headline)}</p><b>${e(url)}</b></div>`,
    height: Math.max(chipHeight, textHeightPx),
  };
}

function singleHook(ctx: TemplateContext): string {
  const hook = launchOf(ctx).slides[0];
  if (!hook) throw new Error(`${ctx.sig.id} launch has no slides`);
  const layout = layoutOf(ctx.format);
  if (layout === "wide") {
    const join = joinLine(ctx, SOLO_WIDTH, 22);
    const room = wideRoom(ctx, "ink") - join.height - 22;
    return post(
      ctx,
      "ink",
      `${INTEGRAL}${header(ctx, "ink")}${hookMain(hook, { width: SOLO_WIDTH, room, sizes: HOOK_WIDE, wide: true })}${join.html}`,
      "post--launch",
    );
  }
  const join = joinLine(ctx, TALL_WIDTH, 28);
  const room = tallRoom(ctx, "ink", join.height);
  return post(
    ctx,
    "ink",
    `${INTEGRAL}${header(ctx, "ink")}${hookMain(hook, { width: TALL_WIDTH, room, sizes: HOOK_TALL, wide: false })}${join.html}`,
    "post--launch",
  );
}

// ── Slides ──

/** Body lines as a list with an accent bar; returns the list's height at `size`. */
function listHeight(items: readonly string[], size: number, width: number, gap: number): number {
  return items.reduce((sum, item) => sum + textHeight(item, size, width - 36, 1.35, REGULAR), 0) + gap * Math.max(0, items.length - 1);
}

const list = (items: readonly string[], size: number, gap: number): string =>
  items.length === 0
    ? ""
    : `<ul class="launch__list" style="font-size:${size}px;gap:${gap}px">${items.map((item) => `<li>${e(item)}</li>`).join("")}</ul>`;

const lede = (slide: Slide, size: number): string =>
  `<div class="lede">${slide.kicker ? `<p class="kicker">${e(slide.kicker)}</p>` : ""}<h2 class="launch__head" style="font-size:${size}px">${e(slide.headline)}</h2></div>`;

/** Headline and body lines of a tall slide: the readable size of the body first, then the largest headline. */
function contentTall(ctx: TemplateContext, slide: Slide, theme: Theme): string {
  const room = tallRoom(ctx, theme, FOOT) - 8;
  const items = slide.body ?? [];
  const kickerHeight = slide.kicker ? 30 + 20 : 0;
  const gap = 28;
  for (const bodySize of BODY_TALL) {
    for (const headSize of HEAD_TALL) {
      if (fitBlock(slide.headline, TALL_WIDTH, Infinity, [headSize]) === undefined) continue;
      const total = kickerHeight + textHeight(slide.headline, headSize, TALL_WIDTH, 1.04) + GAP + listHeight(items, bodySize, TALL_WIDTH, gap);
      if (total <= room) return `<main class="main launch__main" data-fit>${lede(slide, headSize)}${list(items, bodySize, gap)}</main>`;
    }
  }
  const small = BODY_TALL[BODY_TALL.length - 1] ?? 28;
  return `<main class="main launch__main" data-fit>${lede(slide, HEAD_TALL[HEAD_TALL.length - 1] ?? 56)}${list(items, small, gap)}</main>`;
}

const LEFT = 380;
const SPLIT_GAP = 48;

/** Wide slide: headline on the left, body lines on the right. */
function contentWide(ctx: TemplateContext, slide: Slide, theme: Theme): string {
  const room = wideRoom(ctx, theme) - 4;
  const items = slide.body ?? [];
  const kickerHeight = slide.kicker ? 26 + 20 : 0;
  const right = SOLO_WIDTH - LEFT - SPLIT_GAP;
  const gap = 16;
  const head = HEAD_WIDE.find((size) => fitBlock(slide.headline, LEFT, room - kickerHeight, [size]) !== undefined) ?? HEAD_WIDE[HEAD_WIDE.length - 1] ?? 36;
  const body = BODY_WIDE.find((size) => listHeight(items, size, right, gap) <= room) ?? BODY_WIDE[BODY_WIDE.length - 1] ?? 22;
  return `<main class="main launch__main launch__split" data-fit>${lede(slide, head)}${list(items, body, gap)}</main>`;
}

/** The invite as a panel with the URL as large as the column allows. */
function invitePanel(url: string, width: number, sizes: readonly number[]): { html: string; height: number } {
  const size = fitBlock(url, width - 80, Infinity, sizes, 1.15) ?? sizes[sizes.length - 1] ?? 48;
  return {
    html: `<div class="invite launch__invite"><p class="invite__url" style="font-size:${size}px">${e(url)}</p></div>`,
    height: 2 * 36 + textHeight(url, size, width - 80, 1.15),
  };
}

function joinTall(ctx: TemplateContext, slide: Slide, theme: Theme): string {
  const { lead, url } = joinParts(slide);
  const room = tallRoom(ctx, theme, FOOT) - 8;
  const panel = invitePanel(url, TALL_WIDTH, [112, 104, 96, 88, 80, 72, 64, 56]);
  const text = lead.join(" ");
  const kickerHeight = slide.kicker ? 30 + 20 : 0;
  const rest = room - panel.height - 2 * GAP - kickerHeight;
  const headSize = HEAD_JOIN.find((size) => fitBlock(slide.headline, TALL_WIDTH, rest * 0.55, [size]) !== undefined) ?? 56;
  const headHeight = textHeight(slide.headline, headSize, TALL_WIDTH, 1.04);
  const leadSize = [52, 48, ...BODY_TALL].find((size) => textHeight(text, size, TALL_WIDTH, 1.35, REGULAR) <= (rest - headHeight) * 0.45) ?? 28;
  return `<main class="main" data-fit>
  ${lede(slide, headSize)}
  ${text ? `<p class="launch__lead launch__lead--solid" style="font-size:${leadSize}px">${e(text)}</p>` : ""}
  ${panel.html}
</main>`;
}

function joinWide(ctx: TemplateContext, slide: Slide, theme: Theme): string {
  const { lead, url } = joinParts(slide);
  const panel = invitePanel(url, SOLO_WIDTH, [88, 80, 72, 64, 56, 48]);
  const text = lead.join(" ");
  const kickerHeight = slide.kicker ? 26 + 20 : 0;
  const room = wideRoom(ctx, theme) - 4;
  const headSize = fitLine(slide.headline, SOLO_WIDTH, 56, 36);
  const headHeight = textHeight(slide.headline, headSize, SOLO_WIDTH, 1.04);
  const leadSize = BODY_WIDE.find((size) => kickerHeight + headHeight + textHeight(text, size, SOLO_WIDTH, 1.35, REGULAR) + panel.height + 2 * 22 <= room) ?? 22;
  return `<main class="main launch__wide-join" data-fit>
  ${lede(slide, headSize)}
  ${text ? `<p class="launch__lead launch__lead--solid" style="font-size:${leadSize}px">${e(text)}</p>` : ""}
  ${panel.html}
</main>`;
}

const THEMES = { hook: "ink", content: "paper", join: "accent" } as const satisfies Record<string, Theme>;

/** One body per slide for ig-carousel, li-doc and X. */
function slides(ctx: TemplateContext): string[] {
  const all = launchOf(ctx).slides;
  const wide = layoutOf(ctx.format) === "wide";
  return all.map((slide, index) => {
    const role = index === 0 ? "hook" : index === all.length - 1 ? "join" : "content";
    const theme: Theme = THEMES[role];
    const head = `${role === "hook" ? INTEGRAL : ""}${header(ctx, theme)}`;
    if (wide) {
      const main =
        role === "hook"
          ? hookMain(slide, { width: SOLO_WIDTH, room: wideRoom(ctx, theme) - 4, sizes: HOOK_WIDE, wide: true })
          : role === "join"
            ? joinWide(ctx, slide, theme)
            : contentWide(ctx, slide, theme);
      return post(ctx, theme, `${head}${main}`, "post--launch");
    }
    const main =
      role === "hook"
        ? hookMain(slide, { width: TALL_WIDTH, room: tallRoom(ctx, theme, FOOT), sizes: HOOK_TALL, wide: false })
        : role === "join"
          ? joinTall(ctx, slide, theme)
          : contentTall(ctx, slide, theme);
    return post(ctx, theme, `${head}${main}${footer(ctx, index, all.length)}`, "post--slide post--launch");
  });
}

const launch: Template = (ctx) => (ctx.format.multi || ctx.format.id === "x" ? slides(ctx) : [singleHook(ctx)]);

export default launch;
