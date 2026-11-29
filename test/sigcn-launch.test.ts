import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, test } from "node:test";
import { parse, stringify } from "yaml";
import { readFileSync } from "node:fs";
import { buildCaptions } from "../src/captions/index.ts";
import { formatDate, formatDateShort, formatTime, formatTimeRange } from "../src/format.ts";
import { loadCommunity, loadSession, loadSig, parseSession } from "../src/load.ts";
import { formatsFor, postTypesFor, skipReason } from "../src/pipeline.ts";
import { postsReadme } from "../src/posts.ts";
import { Renderer } from "../src/render.ts";
import { FORMATS, isMultiImage, POST_TYPES } from "../src/types.ts";
import { TEMPLATES } from "../templates/index.ts";

const SIGS = "test/fixtures/sigs";
const valid = parse(readFileSync("test/fixtures/valid-session.yaml", "utf8")) as Record<string, unknown>;

function session(changes: Record<string, unknown>): string {
  const doc: Record<string, unknown> = { ...valid, ...changes };
  for (const [key, value] of Object.entries(doc)) if (value === undefined) delete doc[key];
  return stringify(doc);
}

const WHEN = "Minggu depan, harinya menyusul";
const community = loadCommunity("community.yaml");
const realSig = loadSig("sigs/sig-cn.yaml");
// The generated launch layout (agenda, people) is what a SIG without a hand-written `launch` gets.
const sig = { ...realSig, launch: undefined };
const launch = loadSession("sessions/sigcn-cara-kerja-model-ai.yaml", "sigs");

describe("date or when", () => {
  test("accepts when instead of date, and shows it with the start time only", () => {
    const s = parseSession(session({ date: undefined, when: WHEN }), "sessions/x.yaml", SIGS);
    assert.equal(s.date, undefined);
    assert.equal(formatDate(s), WHEN);
    assert.equal(formatDateShort(s), WHEN);
    assert.equal(formatTime(s), "19.30 WIB");
    assert.equal(formatTimeRange(s), "19.30 WIB");
  });

  test("rejects a session with neither", () => {
    assert.throws(() => parseSession(session({ date: undefined }), "sessions/x.yaml", SIGS), {
      message: "sessions/x.yaml: needs date (YYYY-MM-DD) or when (free text); set one of them",
    });
  });

  test("rejects a session with both", () => {
    assert.throws(() => parseSession(session({ when: WHEN }), "sessions/x.yaml", SIGS), {
      message: "sessions/x.yaml: has both date and when; set only one",
    });
  });
});

describe("a session without a date", () => {
  test("gets only the posts that do not need the day, and says why for the others", () => {
    assert.deepEqual(postTypesFor(launch), ["cover", "sig-intro", "speakers"]);
    for (const type of ["announce", "reminder", "live", "recap"] as const) {
      assert.match(skipReason(launch, type) ?? "", new RegExp(`^${type}: skipped, the session has no date yet`));
    }
  });

  test("a dated session without a recap still skips only the recap", () => {
    const dated = loadSession("examples/sessions/sigcn-observability.yaml", "sigs");
    const types = postTypesFor({ ...dated, recap: undefined });
    assert.deepEqual(types, POST_TYPES.filter((type) => type !== "recap"));
  });

  test("every post type that is made has captions that say when without a date", () => {
    for (const type of postTypesFor(launch)) {
      const c = buildCaptions(launch, sig, community, type);
      const text = [c.instagram, ...c.x, c.linkedin].join("\n");
      assert.doesNotMatch(text, /undefined|Invalid Date|NaN/, type);
    }
  });
});

describe("SIG intro with people and agenda", () => {
  const c = buildCaptions(launch, sig, community, "sig-intro");

  test("Instagram and LinkedIn name every person with what they do, and list the agenda", () => {
    for (const text of [c.instagram, c.linkedin]) {
      for (const p of sig.people ?? []) assert.ok(text.includes(`${p.name} ${p.about}`), `${p.name}`);
      for (const item of sig.agenda ?? []) assert.ok(text.includes(item), item);
      assert.ok(text.includes(WHEN.toLowerCase()), "the open day, in lower case inside a sentence");
      assert.ok(!text.includes(WHEN), "the poster capital stays off the caption");
      assert.ok(text.startsWith(`${sig.short} mulai jalan. ${sig.description} ${sig.invite}`), "what the SIG is and who may join come first");
    }
  });

  test("X: the first post says what the SIG is and who may join, the agenda is the second", () => {
    assert.ok(c.x.length <= 4);
    assert.ok(c.x[0]?.includes(sig.invite ?? "?"), "the invitation is in post 1");
    assert.ok(c.x[0]?.includes("mulai jalan"));
    for (const item of sig.agenda ?? []) assert.ok(c.x[1]?.includes(item.replace(/\s*\(.*\)$/, "")), item);
    const text = c.x.join("\n");
    for (const name of ["Dika", "Hamzah Chairil Salim", "Ammar Alfian", "Mustafa Zaki Assegaf"]) assert.ok(text.includes(name), name);
  });

  test("every image opens with the SIG, its invitation, and the nearest session; the slides add the people", () => {
    for (const format of formatsFor("sig-intro")) {
      const ctx = { session: launch, sig, community, format, asset: (p: string) => `file:///${p}` };
      const html = TEMPLATES["sig-intro"](ctx).join("\n");
      assert.ok(html.includes(sig.invite ?? "?"), `${format.id} invitation`);
      assert.ok(html.includes("mulai jalan"), `${format.id} title`);
      for (const item of sig.agenda ?? []) assert.ok(html.includes(item.replace(/\s*\(.*\)$/, "")), `${format.id} agenda`);
      if (format.multi) for (const p of sig.people ?? []) assert.ok(html.includes(p.name.replaceAll("&", "&amp;")), `${format.id} ${p.name}`);
      assert.ok(!html.includes("Yang lagi dikerjakan"), `${format.id} no dangling label`);
    }
  });

  test("renders in every format without overflow", async () => {
    const renderer = await Renderer.open();
    const out = mkdtempSync(join(tmpdir(), "fora-intro-"));
    try {
      for (const format of formatsFor("sig-intro")) {
        await renderer.render({ session: launch, sig, community, postType: "sig-intro", format, template: TEMPLATES["sig-intro"] }, join(out, format.id));
      }
    } finally {
      await renderer.close();
      rmSync(out, { recursive: true, force: true });
    }
  });
});

describe("hand-written launch post", () => {
  const launchSig = realSig;
  const written = launchSig.launch;
  assert.ok(written, "sigs/sig-cn.yaml has a launch block");
  const words = (text: string): string[] => text.split(/\s+/).filter(Boolean);

  test("captions are printed as written", () => {
    const c = buildCaptions(launch, launchSig, community, "sig-intro");
    assert.equal(c.instagram, written.captions.instagram);
    assert.deepEqual(c.x, [written.captions.x]);
    assert.equal(c.linkedin, written.captions.linkedin);
  });

  test("every word of every slide is on the images, and X is four images in one post", () => {
    for (const format of formatsFor("sig-intro")) {
      const ctx = { session: launch, sig: launchSig, community, format, asset: (p: string) => `file:///${p}` };
      const bodies = TEMPLATES["sig-intro"](ctx);
      const html = bodies.join("\n").replaceAll("&amp;", "&").replaceAll("\u00a0", " ");
      const multi = isMultiImage(format, "sig-intro", launchSig);
      assert.equal(bodies.length, multi ? written.slides.length : 1, format.id);
      // A single image carries the hook's kicker and headline; its body line goes when the format has no room.
      const lines: string[] = multi
        ? written.slides.flatMap((slide) => [slide.kicker ?? "", slide.headline, ...(slide.body ?? [])])
        : [written.slides[0]?.kicker ?? "", written.slides[0]?.headline ?? ""];
      for (const line of lines) {
        for (const word of words(line)) assert.ok(html.includes(word), `${format.id}: ${word}`);
      }
    }
    assert.equal(isMultiImage(FORMATS.find((f) => f.id === "x")!, "sig-intro", launchSig), true);
    assert.equal(isMultiImage(FORMATS.find((f) => f.id === "x")!, "cover", launchSig), false);
  });

  test("renders every format without overflow", async () => {
    const renderer = await Renderer.open();
    const out = mkdtempSync(join(tmpdir(), "fora-launch-"));
    try {
      for (const format of formatsFor("sig-intro")) {
        await renderer.render({ session: launch, sig: launchSig, community, postType: "sig-intro", format, template: TEMPLATES["sig-intro"] }, join(out, format.id));
      }
    } finally {
      await renderer.close();
      rmSync(out, { recursive: true, force: true });
    }
  });
});

describe("posts README of a launch", () => {
  test("lists only the posts that exist, with the SIG intro first and labelled", () => {
    const dir = mkdtempSync(join(tmpdir(), "fora-posts-"));
    try {
      for (const type of ["cover", "sig-intro"]) {
        mkdirSync(join(dir, "x"), { recursive: true });
        writeFileSync(join(dir, "x", `${type}.png`), "");
      }
      const readme = postsReadme(dir, launch, sig, community);
      const headings = [...readme.matchAll(/^### (.+)$/gm)].map((m) => m[1]);
      assert.deepEqual(headings, ["SIG CN launch post (post this first)", "Cover"]);
      assert.doesNotMatch(readme, /Announce|Reminder|Live|Recap|Host/);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
