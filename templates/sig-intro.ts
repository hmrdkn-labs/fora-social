// SIG intro: what the SIG is, who it is for, how to join, and the nearest session. White
// surface with the lockup as the hero.
import { formatDateShort, formatTime } from "../src/format.ts";
import type { Person, Template, TemplateContext } from "../src/types.ts";
import launchPost from "./launch.ts";
import { emWidth, fitList, REGULAR, textHeight } from "./fit.ts";
import { escapeHtml as e } from "./html.ts";
import {
  avatar,
  type Block,
  byline,
  channel,
  deck,
  dotted,
  FOOT,
  fact,
  factHeight,
  GAP,
  header,
  heading,
  joinBar,
  joinMain,
  layoutOf,
  MAIN_WIDTH,
  post,
  TALL_WIDTH,
  tallRoom,
  tidy,
  WAVE_MIN,
  WIDE_GAP,
  wave,
  whenWhere,
  wide,
  wideRoom,
} from "./parts.ts";

const TAG = "Kenalan";

const TALL_SIZES = [68, 60, 52, 46, 40, 36];
const WIDE_SIZES = [46, 40, 36, 32, 28];
const NAME_SIZES = [176, 152, 128, 108, 88, 72];
const NEXT_SIZES = [88, 76, 66, 56, 48, 42];

const WHO = "Yang penasaran. Pemula juga boleh nanya";
const HOW = "Ngobrol lewat suara di voice channel Discord";

/** The nearest session, on the accent colour. `width` is the strip's inner width. */
function nextSession(ctx: TemplateContext, width: number, titleSize: number, withTitle = true, withChannel = false, stacked = false): Block {
  const { session } = ctx;
  const day = formatDateShort(session);
  const time = formatTime(session);
  const when = `${day} · ${time}`;
  const title = withTitle ? `<p class="next__title">${e(tidy(session.title))}</p>` : "";
  const titleHeight = withTitle ? 6 + textHeight(session.title, titleSize, width, 1.15) : 0;
  if (stacked) {
    // The side panel: day and time as two big lines, easy to take in at a glance. A day that is
    // still open ("Minggu depan, harinya menyusul") wraps onto more lines.
    return {
      html: `<div class="next" data-fit>
  <p class="label">Sesi terdekat</p>
  <p class="next__big">${e(day)}</p>
  <p class="next__big">${e(time)}</p>
  ${title}
</div>`,
      height: 48 + 22 + 2 * 6 + textHeight(day, 30, width, 1.1) + textHeight(time, 30, width, 1.1) + titleHeight,
    };
  }
  // Label and day share a line when both fit; otherwise the day wraps under the label.
  const labelWidth = emWidth("SESI TERDEKAT") * 24 * 1.1 + 13 * 2.4;
  const shared = labelWidth + 24 + emWidth(when) * 20 * 1.05 <= width;
  const meta = shared ? 31 : 22 + 2 + textHeight(when, 20, width, 1.3);
  return {
    html: `<div class="next" data-fit>
  <p class="next__meta"><span class="label">Sesi terdekat</span><span class="next__when">${e(dotted(when))}</span></p>
  ${title}
  ${withChannel ? `<p class="next__where">voice channel ${channel(session.voiceChannel)}</p>` : ""}
</div>`,
    height: 48 + meta + titleHeight + (withChannel ? 6 + 26 * 1.3 : 0),
  };
}

/** The description's second sentence: the everyday example, short enough for the wide image. */
const example = (text: string): string => text.split(/(?<=[.!?])\s+/)[1] ?? text;

/** The first `count` sentences of `text`. */
const sentences = (text: string, count: number): string => text.split(/(?<=[.!?])\s+/).slice(0, count).join(" ");

/** `text` (the SIG's description by default) at the largest of `sizes` that fits `room`; `fits` is false when none does. */
function description(ctx: TemplateContext, width: number, room: number, sizes: readonly number[], text = ctx.sig.description): Block & { fits: boolean } {
  const { size } = fitList([text], width, room, sizes, { lineHeight: 1.45, factor: REGULAR });
  const height = textHeight(text, size, width, 1.45, REGULAR);
  return { html: `<p class="lead" style="font-size:${size}px">${e(text)}</p>`, height, fits: height <= room };
}


/** Sizes of one person card of the crew list. */
interface CrewScale {
  avatar: number;
  name: number;
  about: number;
  gap: number;
}

const CREW_SLIDE: readonly CrewScale[] = [
  { avatar: 104, name: 40, about: 30, gap: 26 },
  { avatar: 88, name: 36, about: 28, gap: 22 },
  { avatar: 72, name: 30, about: 26, gap: 16 },
];
const CREW_PAD = 18;

/** The people active in the SIG, one card per row: silhouette or photo, name, and what they are doing. */
function crew(ctx: TemplateContext, people: readonly Person[], width: number, s: CrewScale): Block {
  const textWidth = width - s.avatar - CREW_PAD;
  // An `about` is a fragment that follows the name in captions ("lagi persiapan …"); on its own line it starts with a capital.
  const about = (p: Person) => (p.about ? p.about.charAt(0).toUpperCase() + p.about.slice(1) : "");
  const heights = people.map((p) =>
    Math.max(s.avatar, textHeight(p.name, s.name, textWidth, 1.2) + (p.about ? 4 + textHeight(about(p), s.about, textWidth, 1.3, REGULAR) : 0)),
  );
  const cards = people.map(
    (p) => `<div class="crew__card">${avatar(ctx, p, s.avatar)}<p class="crew__text"><span class="crew__name">${e(p.name)}</span>${p.about ? `<span class="crew__about">${e(about(p))}</span>` : ""}</p></div>`,
  );
  return {
    html: `<div class="crew" style="--name:${s.name}px;--about:${s.about}px;gap:${s.gap}px">${cards.join("")}</div>`,
    height: heights.reduce((sum, h) => sum + h, 0) + s.gap * Math.max(0, people.length - 1),
  };
}

/** The first scale of `scales` whose crew takes at most `room`; the smallest when none does. */
function fitCrew(ctx: TemplateContext, people: readonly Person[], width: number, room: number, scales: readonly CrewScale[]): Block & { fits: boolean } {
  let block: Block = { html: "", height: 0 };
  for (const s of scales) {
    block = crew(ctx, people, width, s);
    if (block.height <= room) return { ...block, fits: true };
  }
  return { ...block, fits: false };
}

/** The SIG's agenda as a numbered list at the largest of `sizes` that holds every item in `room`. */
function agenda(items: readonly string[], width: number, room: number, sizes: readonly number[]): Block & { fits: boolean } {
  const options = { lineHeight: 1.25, gap: 0.6, factor: 1, rowMin: 1.5, indent: 2.1 };
  const height = (size: number) =>
    items.reduce((sum, item) => sum + Math.max(1.5, textHeight(item, size, width - 2.1 * size, 1.25) / size) * size, 0) + Math.max(0, items.length - 1) * 0.6 * size;
  const { size, count } = fitList(items, width, room, sizes, options);
  const rows = items.map((item, index) => `<li><span class="n">${index + 1}</span><p>${e(item)}</p></li>`);
  return { html: `<ol class="list" style="font-size:${size}px">${rows.join("")}</ol>`, height: height(size), fits: count === items.length };
}

function who(): Block {
  return {
    html: `<div class="facts facts--text">${fact("Untuk siapa", WHO)}${fact("Format", HOW)}</div>`,
    height: factHeight(Math.max(textHeight(WHO, 28, 448, 1.3), textHeight(HOW, 28, 448, 1.3))),
  };
}

function tallPlain(ctx: TemplateContext): string {
  const bar = joinBar(ctx);
  const next = nextSession(ctx, TALL_WIDTH - 64, 32);
  const facts = who();
  const room = tallRoom(ctx, "paper", bar.height, true) - next.height - 2 * GAP - 8;
  const tagline = heading(ctx.sig.tagline, TALL_WIDTH, TALL_SIZES, room * 0.3);
  // "Who it is for" gives way when the description needs its room.
  const sizes = [34, 30, 28, 26, 24];
  const withFacts = description(ctx, TALL_WIDTH, room - tagline.height - facts.height - GAP, sizes);
  const about = withFacts.fits ? withFacts : description(ctx, TALL_WIDTH, room - tagline.height, sizes);
  return post(
    ctx,
    "paper",
    `${header(ctx, "paper", TAG, "head--hero")}
<main class="main" data-fit>
  ${tagline.html}
  ${about.html}
  ${withFacts.fits ? facts.html : ""}
  ${next.html}
</main>
${bar.html}`,
  );
}

function landscapePlain(ctx: TemplateContext): string {
  const room = wideRoom(ctx, "paper") - WIDE_GAP;
  const tagline = heading(ctx.sig.tagline, MAIN_WIDTH, WIDE_SIZES, room * 0.5);
  return wide(
    ctx,
    "paper",
    `${header(ctx, "paper", TAG)}
${tagline.html}
${description(ctx, MAIN_WIDTH, room - tagline.height, [34, 30, 28, 26, 24], example(ctx.sig.description)).html}`,
    [{ ...nextSession(ctx, 260, 24, true, false, true), fallback: nextSession(ctx, 260, 24, false, false, true) }],
  );
}

function slidesPlain(ctx: TemplateContext): string[] {
  const { sig, session } = ctx;
  const room = tallRoom(ctx, "paper", FOOT);
  const facts = who();
  const where = whenWhere(ctx);
  const by = byline(ctx, TALL_WIDTH);
  const nextRoom = room - 50 - by.height - 20 - where.height - 2 * GAP - 8;
  const upNext = nextSession(ctx, TALL_WIDTH - 64, 32, true, true);
  const nextTitle = heading(session.title, TALL_WIDTH, NEXT_SIZES, nextRoom * 0.45);
  return deck(
    ctx,
    "paper",
    TAG,
    [
      `<main class="main" data-fit>
  <div class="lede">
    <p class="kicker">Kenalan dengan ${e(sig.short)}</p>
    ${heading(sig.name, TALL_WIDTH, NAME_SIZES, room - 50 - 2 * 20 - 160 - 2 * GAP - WAVE_MIN - upNext.height).html}
    <p class="subtitle">${e(sig.tagline)}</p>
  </div>
  ${wave(session.id, 52)}
  ${upNext.html}
</main>`,
      `<main class="main" data-fit>
  <div class="lede">
    <p class="kicker">Soal ${e(sig.short)}</p>
    ${description(ctx, TALL_WIDTH, room - 50 - facts.height - GAP - 8, [48, 44, 40, 36, 32, 28]).html}
  </div>
  ${facts.html}
</main>`,
      `<main class="main" data-fit>
  <div class="lede">
    <p class="kicker">Sesi terdekat</p>
    ${nextTitle.html}
    ${by.html}
  </div>
  ${where.html}
</main>`,
    ],
    joinMain(ctx, "paper"),
  );
}

// ── Launch layout: a SIG with an agenda or people. The first frame says what the SIG is, what is
// next and who may join; people and the nearest session's details come after it. ──

const LAUNCH_SIZES = [150, 128, 108, 92, 80, 72, 64, 56, 48];
const LAUNCH_TALL = [96, 84, 72, 64, 56, 48, 40];
const SLIDE_SIZES = [44, 40, 38, 36, 34, 32, 30, 28];
const NEXT_HEADING = "Berikutnya kita belajar bareng.";
const PEOPLE_HEADING = "Yang aktif sekarang.";
const WELCOME_PAD = 32;

const launchTitle = (ctx: TemplateContext): string => `${ctx.sig.short} mulai jalan.`;

/** An agenda item without its explanation in parentheses: the single images have no room for it. */
const brief = (item: string): string => item.replace(/\s*\(.*\)$/, "");

/** The invitation, set off by a bar in the SIG's colour; empty when the SIG has none. */
function welcome(ctx: TemplateContext, width: number, size: number): Block {
  const text = ctx.sig.invite;
  if (!text) return { html: "", height: 0 };
  return {
    html: `<p class="welcome" style="font-size:${size}px">${e(text)}</p>`,
    height: textHeight(text, size, width - WELCOME_PAD, 1.3),
  };
}

function tallLaunch(ctx: TemplateContext): string {
  const { sig } = ctx;
  const items = (sig.agenda ?? []).map(brief);
  const bar = joinBar(ctx);
  const next = nextSession(ctx, TALL_WIDTH - 64, 32);
  const title = launchTitle(ctx);
  const room = tallRoom(ctx, "paper", bar.height, true);
  const pieces = 2 + (items.length > 0 ? 1 : 0) + (sig.invite ? 1 : 0);
  const minimum = heading(title, TALL_WIDTH, [LAUNCH_TALL[LAUNCH_TALL.length - 1] ?? 40], Infinity).height;
  // The text takes the largest step at which the title still fits at its smallest size.
  const steps = [[40, 38, 36], [36, 34, 34], [32, 30, 32], [30, 28, 30], [28, 26, 28], [26, 24, 26], [24, 22, 24]] as const;
  let what!: Block;
  let list: Block | undefined;
  let invite!: Block;
  let left = 0;
  for (const [w, a, i] of steps) {
    what = description(ctx, TALL_WIDTH, Infinity, [w]);
    list = items.length > 0 ? agenda(items, TALL_WIDTH, Infinity, [a]) : undefined;
    invite = welcome(ctx, TALL_WIDTH, i);
    left = room - next.height - pieces * GAP - 8 - what.height - (list?.height ?? 0) - invite.height - minimum;
    if (left >= 0) break;
  }
  const head = heading(title, TALL_WIDTH, LAUNCH_TALL, Math.max(minimum, Math.min(minimum + left, room * 0.22)));
  return post(
    ctx,
    "paper",
    `${header(ctx, "paper", TAG, "head--hero")}
<main class="main" data-fit>
  ${head.html}
  ${what.html}
  ${list?.html ?? ""}
  ${invite.html}
  ${next.html}
</main>
${bar.html}`,
  );
}

function landscapeLaunch(ctx: TemplateContext): string {
  const { sig } = ctx;
  const items = (sig.agenda ?? []).map(brief);
  const title = launchTitle(ctx);
  const room = wideRoom(ctx, "paper") - WIDE_GAP;
  const pieces = 2 + (items.length > 0 ? 1 : 0) + (sig.invite ? 1 : 0);
  const avail = room - (pieces - 1) * WIDE_GAP;
  const minimum = heading(title, MAIN_WIDTH, [WIDE_SIZES[WIDE_SIZES.length - 1] ?? 28], Infinity).height;
  // Both sentences when they fit with the rest at a readable size, otherwise the first one.
  const sizes = [26, 24, 22, 21, 20] as const;
  let what!: Block;
  let list: Block | undefined;
  let invite!: Block;
  let left = -1;
  search: for (const text of [sig.description, sentences(sig.description, 1)]) {
    for (const size of sizes) {
      what = description(ctx, MAIN_WIDTH, Infinity, [size], text);
      list = items.length > 0 ? agenda(items, MAIN_WIDTH, Infinity, [size]) : undefined;
      invite = welcome(ctx, MAIN_WIDTH, size);
      left = avail - what.height - (list?.height ?? 0) - invite.height - minimum;
      if (left >= 0) break search;
    }
  }
  const head = heading(title, MAIN_WIDTH, WIDE_SIZES, Math.max(minimum, minimum + left));
  return wide(
    ctx,
    "paper",
    `${header(ctx, "paper", TAG)}
${head.html}
${what.html}
${list?.html ?? ""}
${invite.html}`,
    [{ ...nextSession(ctx, 260, 24, true, false, true), fallback: nextSession(ctx, 260, 24, false, false, true) }],
  );
}

/** Slide 01: what the SIG is, and who may join. */
function launchFirst(ctx: TemplateContext): string {
  const { sig } = ctx;
  const room = tallRoom(ctx, "paper", FOOT);
  const title = launchTitle(ctx);
  const minimum = heading(title, TALL_WIDTH, [LAUNCH_SIZES[LAUNCH_SIZES.length - 1] ?? 48], Infinity).height;
  let what!: Block;
  let invite!: Block;
  let left = 0;
  for (const size of SLIDE_SIZES) {
    what = description(ctx, TALL_WIDTH, Infinity, [size]);
    invite = welcome(ctx, TALL_WIDTH, size);
    left = room - 50 - 2 * 20 - (sig.invite ? GAP : 0) - 8 - what.height - invite.height - minimum;
    if (left >= 0) break;
  }
  return `<main class="main" data-fit>
  <div class="lede">
    <p class="kicker">Kenalan dengan ${e(sig.short)}</p>
    ${heading(title, TALL_WIDTH, LAUNCH_SIZES, minimum + left).html}
    ${what.html}
  </div>
  ${invite.html}
</main>`;
}

/** Slide 02: the agenda and the nearest session. */
function launchAgenda(ctx: TemplateContext): string | undefined {
  const items = ctx.sig.agenda ?? [];
  if (items.length === 0) return undefined;
  const room = tallRoom(ctx, "paper", FOOT);
  const next = nextSession(ctx, TALL_WIDTH - 64, 32, true, true);
  const headHeight = textHeight(NEXT_HEADING, 72, TALL_WIDTH, 1.04);
  const list = agenda(items, TALL_WIDTH, room - 50 - 2 * 20 - headHeight - 2 * GAP - 8 - next.height, [40, 36, 34, 32, 30, 28, 26, 24]);
  return `<main class="main" data-fit>
  <div class="lede">
    <p class="kicker">Agenda ${e(ctx.sig.short)}</p>
    <h2 class="h2">${e(NEXT_HEADING)}</h2>
  </div>
  ${list.html}
  ${next.html}
</main>`;
}

/** Slide 03: who is active now. */
function launchPeople(ctx: TemplateContext): string | undefined {
  const people = ctx.sig.people ?? [];
  if (people.length === 0) return undefined;
  const room = tallRoom(ctx, "paper", FOOT);
  const headHeight = textHeight(PEOPLE_HEADING, 72, TALL_WIDTH, 1.04);
  const block = fitCrew(ctx, people, TALL_WIDTH, room - 50 - 2 * 20 - headHeight - GAP - 8, CREW_SLIDE);
  return `<main class="main" data-fit>
  <div class="lede">
    <p class="kicker">Orang-orangnya</p>
    <h2 class="h2">${e(PEOPLE_HEADING)}</h2>
  </div>
  ${block.html}
</main>`;
}

function slidesLaunch(ctx: TemplateContext): string[] {
  const mains = [launchFirst(ctx), launchAgenda(ctx), launchPeople(ctx)].filter((main): main is string => main !== undefined);
  return deck(ctx, "paper", TAG, mains, joinMain(ctx, "paper"));
}

/** A SIG with an agenda or people gets the launch layout; the others keep the plain one. */
const isLaunch = (ctx: TemplateContext): boolean => (ctx.sig.agenda?.length ?? 0) > 0 || (ctx.sig.people?.length ?? 0) > 0;

const sigIntro: Template = (ctx) => {
  if (ctx.sig.launch) return launchPost(ctx);
  const launch = isLaunch(ctx);
  if (ctx.format.multi) return launch ? slidesLaunch(ctx) : slidesPlain(ctx);
  if (layoutOf(ctx.format) === "wide") return [launch ? landscapeLaunch(ctx) : landscapePlain(ctx)];
  return [launch ? tallLaunch(ctx) : tallPlain(ctx)];
};

export default sigIntro;
