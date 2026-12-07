// Announcement: what, when, who, and how to join. White surface; the details sit on a ruled
// grid in tall formats and in the side panel in wide ones. For X it is also a pair of 7:8
// images for one post: the poster, and the topics.
import { formatDate, formatTimeRange, hostsOf, joinNames } from "../src/format.ts";
import type { Template, TemplateContext } from "../src/types.ts";
import { fitLine, REGULAR, textHeight } from "./fit.ts";
import { escapeHtml as e } from "./html.ts";
import {
  aboutMain,
  type Block,
  byline,
  channel,
  DESIGN_WIDTH,
  deck,
  everyone,
  FOOT,
  fact,
  factHeight,
  GAP,
  header,
  joinBar,
  joinMain,
  kickerHeight,
  layoutOf,
  lede,
  MAIN_WIDTH,
  numbered,
  person,
  personHeight,
  post,
  renderSpeaker,
  TALL_WIDTH,
  tallRoom,
  WAVE_MIN,
  WIDE_GAP,
  WIDE_WAVE_MIN,
  wave,
  whenBar,
  wide,
  wideRoom,
} from "./parts.ts";

const TAG = "Sesi mendatang";

const TALL_SIZES = [104, 92, 80, 70, 60, 54, 48, 42];
const WIDE_SIZES = [64, 56, 48, 42, 36, 32, 28];

/** Widths of the two columns of the facts grid. */
const LEFT = 506;
const RIGHT = 390;
/** At most this much height for kicker, title and subtitle, so a long title stays a title. */
const LEDE_CAP = 520;

function when(ctx: TemplateContext): Block {
  const { session } = ctx;
  return {
    html: fact("Tanggal", e(formatDate(session))) + fact("Waktu", e(formatTimeRange(session))),
    height: factHeight(40),
  };
}

/**
 * Who speaks and who hosts. Up to two speakers get a person line each, more are named in one
 * sentence; an open discussion says so instead of leaving a gap. Hosts stand without a label.
 */
function people(ctx: TemplateContext): Block {
  const { host, speakers } = ctx.session;
  const hosts = hostsOf(ctx.session);
  if (hosts.length > 1 && speakers.length === 0) {
    // Several hosts need room: they span the full width as a grid of two columns.
    const format = ctx.session.format ?? "Diskusi terbuka, tanpa tamu";
    const full = LEFT + RIGHT + 40;
    const column = (full - 28) / 2;
    const rows = Math.ceil(hosts.length / 2);
    const rowHeights = Array.from({ length: rows }, (_, row) => Math.max(...hosts.slice(row * 2, row * 2 + 2).map((p) => personHeight(p, column))));
    const grid = rowHeights.reduce((sum, h) => sum + h, 16 * (rows - 1));
    return {
      html:
        fact("", `<div class="hosts">${hosts.map((p) => person(ctx, p)).join("")}</div>`, true) +
        fact("Format", renderSpeaker(e(format)), true),
      height: factHeight(grid, false) + 28 + factHeight(textHeight(format, 34, full, 1.18)),
    };
  }
  const hostStack = hosts.map((p) => person(ctx, p)).join("");
  const hostHeight = hosts.reduce((sum, p) => sum + personHeight(p, RIGHT), 16 * (hosts.length - 1));
  if (speakers.length === 0) {
    const format = ctx.session.format ?? "Diskusi terbuka, tanpa tamu";
    return {
      html: fact("", person(ctx, host)) + fact("Format", renderSpeaker(e(format))),
      height: Math.max(factHeight(personHeight(host, LEFT), false), factHeight(textHeight(format, 34, RIGHT, 1.18))),
    };
  }
  if (speakers.length > 2) {
    const names = joinNames(speakers.map((p) => p.name));
    return {
      html: fact("Pembicara", e(names)) + fact("", hostStack),
      height: Math.max(factHeight(textHeight(names, 34, LEFT, 1.18)), factHeight(hostHeight, false)),
    };
  }
  const stacked = speakers.reduce((sum, p) => sum + personHeight(p, LEFT), 16 * (speakers.length - 1));
  return {
    html: fact("Pembicara", speakers.map((p) => person(ctx, p)).join("")) + fact("", hostStack),
    height: Math.max(factHeight(stacked), factHeight(hostHeight, false)),
  };
}

function tall(ctx: TemplateContext): string {
  const bar = joinBar(ctx);
  const date = when(ctx);
  const who = people(ctx);
  const room = tallRoom(ctx, "paper", bar.height) - date.height - 28 - who.height - 2 * GAP - WAVE_MIN;
  return post(
    ctx,
    "paper",
    `${header(ctx, "paper", TAG)}
<main class="main" data-fit>
  ${lede(ctx, TALL_WIDTH, TALL_SIZES, Math.min(room, LEDE_CAP), true).html}
  ${wave(ctx.session.id, 52)}
  <div class="facts">${date.html}${who.html}</div>
</main>
${bar.html}`,
  );
}

function landscape(ctx: TemplateContext): string {
  const { session } = ctx;
  const [weekday = "", date = ""] = formatDate(session).split(", ");
  const room = wideRoom(ctx, "paper") - WIDE_GAP - WIDE_WAVE_MIN;
  return wide(
    ctx,
    "paper",
    `${header(ctx, "paper", TAG)}
${lede(ctx, MAIN_WIDTH, WIDE_SIZES, room, true).html}
${wave(session.id, 36)}`,
    [
      {
        html: `<div class="when">
  <p class="when__day">${e(weekday)}</p>
  <p class="when__date" style="font-size:${fitLine(date, 300, 34, 24)}px">${e(date)}</p>
  <p class="when__time">${e(formatTimeRange(session))}</p>
</div>`,
        height: 110,
      },
      byline(ctx, 304, 21),
    ],
  );
}

/** Speakers and host as cards: large for up to three people, smaller up to six, then a sentence. */
function cast(ctx: TemplateContext): string {
  const { speakers } = ctx.session;
  const labelled = everyone(ctx);
  const count = labelled.length;
  const heading =
    speakers.length > 0 ? "Yang cerita duluan." : "Bawa cerita dan pertanyaanmu.";
  const size = count <= 3 ? "person--card" : "person--mid";
  const cards =
    count <= 6
      ? labelled.map((p) => person(ctx, p, size)).join("")
      : `<p class="lead">${e(joinNames(speakers.map((p) => p.name)))}</p>${labelled.slice(speakers.length).map((p) => person(ctx, p, size)).join("")}`;
  return `<main class="main" data-fit>
  <div class="lede">
    <p class="kicker">${speakers.length > 0 ? "Bersama" : "Ngobrol bareng"}</p>
    ${count <= 3 ? `<h2 class="h2">${heading}</h2>` : ""}
  </div>
  <div class="cast">${cards}</div>
  <div class="facts">${when(ctx).html}</div>
</main>`;
}

function slides(ctx: TemplateContext): string[] {
  const { session } = ctx;
  const date = when(ctx);
  const place = `Voice channel ${session.voiceChannel} · Discord`;
  const length = `${session.durationMinutes} menit`;
  const placeHeight = factHeight(Math.max(textHeight(place, 34, LEFT, 1.18), textHeight(length, 34, RIGHT, 1.18)));
  const room = tallRoom(ctx, "paper", FOOT) - date.height - 28 - placeHeight - 2 * GAP - WAVE_MIN;
  return deck(
    ctx,
    "paper",
    TAG,
    [
      `<main class="main" data-fit>
  ${lede(ctx, TALL_WIDTH, TALL_SIZES, Math.min(room, LEDE_CAP), true).html}
  ${wave(session.id, 52)}
  <div class="facts">${date.html}${fact("Tempat", `Voice channel ${channel(session.voiceChannel)} · Discord`)}${fact("Durasi", e(length))}</div>
</main>`,
      aboutMain(ctx, "paper", session.topics.length > 0 ? "Yang kita bahas" : "Tentang sesi ini"),
      cast(ctx),
    ],
    joinMain(ctx, "paper"),
  );
}

/**
 * The X pair is shown small, two images side by side, so its canvas keeps a thinner margin and
 * tighter gaps than a tall post and gives the height to the type. base.css repeats both.
 */
const PAIR_PAD = 60;
const PAIR_GAP = 28;
const PAIR_WIDTH = DESIGN_WIDTH - 2 * PAIR_PAD;
const PAIR_LIST_SIZES = [56, 52, 48, 44, 40, 36, 32, 28];
const PAIR_LEAD_SIZES = [64, 58, 52, 48, 44, 40, 36, 32, 28];

/** Height left for `<main>` of a pair image, under the header and above a bar `foot` units high. */
function pairRoom(ctx: TemplateContext, foot: number): number {
  const units = ctx.format.height / (ctx.format.width / DESIGN_WIDTH);
  return units - 2 * PAIR_PAD - 116 - foot - 2 * PAIR_GAP;
}

/**
 * `inner`, then the wave in whatever height is left under it. How much is left is only known
 * once the page is laid out, so base.css draws the wave only where that is enough to read as one.
 */
function withSpareWave(ctx: TemplateContext, inner: string): string {
  return `<div class="fill">${inner}<div class="fill__rest">${wave(ctx.session.id, 52)}</div></div>`;
}

/** First image of the pair: the tall poster on the shorter canvas. The title comes before the wave. */
function pairPoster(ctx: TemplateContext): string {
  const bar = joinBar(ctx);
  const date = when(ctx);
  const who = people(ctx);
  const room = pairRoom(ctx, bar.height) - date.height - 28 - who.height - PAIR_GAP;
  return post(
    ctx,
    "paper",
    `${header(ctx, "paper", TAG)}
<main class="main" data-fit>
  ${withSpareWave(ctx, lede(ctx, PAIR_WIDTH, TALL_SIZES, Math.min(room, LEDE_CAP), true).html)}
  <div class="facts">${date.html}${who.html}</div>
</main>
${bar.html}`,
    "post--pair",
  );
}

/**
 * Second image of the pair: the topics as large as they fit, without the description, above
 * the day, time and voice channel. A session without topics shows its description instead.
 */
function pairTopics(ctx: TemplateContext): string {
  const { session, sig } = ctx;
  const bar = whenBar(ctx);
  const label = session.topics.length > 0 ? "Yang kita bahas" : "Tentang sesi ini";
  const room = pairRoom(ctx, bar.height) - kickerHeight(label, PAIR_WIDTH) - PAIR_GAP;
  let body: string;
  if (session.topics.length > 0) {
    body = numbered(session.topics, PAIR_WIDTH, room, PAIR_LIST_SIZES);
  } else {
    const text = session.description || sig.description;
    const size = PAIR_LEAD_SIZES.find((candidate) => textHeight(text, candidate, PAIR_WIDTH, 1.4, REGULAR) <= room) ?? 28;
    body = `<p class="lead" style="font-size:${size}px">${e(text)}</p>`;
  }
  return post(
    ctx,
    "paper",
    `${header(ctx, "paper", TAG)}
<main class="main" data-fit>
  <p class="kicker">${e(label)}</p>
  ${withSpareWave(ctx, body)}
</main>
${bar.html}`,
    "post--pair",
  );
}

const announce: Template = (ctx) => {
  if (ctx.format.id === "x-pair") return [pairPoster(ctx), pairTopics(ctx)];
  if (ctx.format.multi) return slides(ctx);
  return [layoutOf(ctx.format) === "wide" ? landscape(ctx) : tall(ctx)];
};

export default announce;
