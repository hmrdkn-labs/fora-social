import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, test } from "node:test";
import { parse, stringify } from "yaml";
import { speakerLine } from "../src/format.ts";
import { loadCommunity, loadSig, parseSession } from "../src/load.ts";
import { FORMATS, type FormatId, type PostType, type Session } from "../src/types.ts";
import { TEMPLATES } from "../templates/index.ts";

const SIGS = "test/fixtures/sigs";
const BASE = parse(readFileSync("test/fixtures/valid-session.yaml", "utf8")) as Record<string, unknown>;
const IMAGE = { src: "sessions/assets/kacabenggala.png", alt: "Bingkai cermin" };
const SIG = loadSig("test/fixtures/sigs/sig-cn.yaml");
const COMMUNITY = loadCommunity("test/fixtures/community.yaml");

function session(image?: unknown): Session {
  return parseSession(stringify({ ...BASE, image }), "sessions/with-image.yaml", SIGS);
}

function html(s: Session, postType: PostType, id: FormatId): string {
  const format = FORMATS.find((f) => f.id === id);
  assert.ok(format);
  return TEMPLATES[postType]({ session: s, sig: SIG, community: COMMUNITY, format, asset: (path) => `file:///${path}` }).join("\n");
}

describe("session format line", () => {
  const withFormat = (format?: string) => parseSession(stringify({ ...BASE, speakers: [], format }), "sessions/f.yaml", SIGS);

  test("announce shows the session's own format", () => {
    const out = html(withFormat("Open space, ngobrol di general"), "announce", "ig-feed");
    assert.match(out, /Open space, ngobrol di general/);
    assert.doesNotMatch(out, /Diskusi terbuka/);
  });

  test("announce falls back to the open-discussion line without one", () => {
    assert.match(html(withFormat(), "announce", "ig-feed"), /Diskusi terbuka, tanpa tamu/);
  });
});

describe("cat picks", () => {
  const catsOf = (out: string) => [...out.matchAll(/data:image\/svg\+xml;base64,([A-Za-z0-9+/=]+)/g)].map((m) => m[1] ?? "");
  const dataOf = (name: string) => readFileSync(`brand/people/cat-${name}.svg`).toString("base64");
  const withPeople = (host: object, coHosts: object[]) =>
    parseSession(stringify({ ...BASE, host, coHosts, speakers: [] }), "sessions/cats.yaml", SIGS);

  test("a person with cat gets that cat, and the others skip it", () => {
    const s = withPeople({ name: "A" }, [{ name: "B", cat: "orange-tabby-1" }, { name: "C" }]);
    const out = html(s, "announce", "ig-feed");
    const cats = catsOf(out);
    assert.equal(cats.length, 3);
    assert.equal(new Set(cats).size, 3, "nobody shares a cat");
    assert.ok(cats.includes(dataOf("orange-tabby-1")));
    assert.equal(cats.filter((c) => c === dataOf("orange-tabby-1")).length, 1);
  });

  test("an unknown cat name fails and lists the valid ones", () => {
    assert.throws(() => withPeople({ name: "A", cat: "purple-9" }, []), /unknown cat "purple-9".*black-1/s);
  });
});

describe("co-hosts", () => {
  const hosts = parseSession(
    stringify({
      ...BASE,
      host: { name: "Dika (Azzam)", short: "Dika" },
      coHosts: [{ name: "Hamzah Salim", short: "Hamzah" }, { name: "Mustafa Assegaf", short: "Mustafa" }, { name: "Ammar Alfian", short: "Ammar" }],
      speakers: [],
    }),
    "sessions/hosts.yaml",
    SIGS,
  );

  test("announce and speakers name everyone, with no Host label and nobody a Pembicara", () => {
    for (const type of ["announce", "speakers"] as const) {
      for (const id of ["ig-feed", "x", "ig-carousel"] as const) {
        const out = html(hosts, type, id);
        assert.doesNotMatch(out, /Pembicara|Host/, `${type} ${id}`);
        for (const name of ["Dika", "Hamzah", "Mustafa", "Ammar"]) assert.ok(out.includes(name), `${type} ${id}: ${name}`);
      }
    }
  });

  test("the line names all hosts by short name", () => {
    assert.equal(speakerLine(hosts), "ngobrol bareng Dika, Hamzah, Mustafa dan Ammar");
  });
});

describe("session image", () => {
  test("is drawn as a mark on cover, announce, reminder and live, in tall and wide formats", () => {
    const s = session(IMAGE);
    for (const postType of ["cover", "announce", "reminder", "live"] as const) {
      for (const id of ["ig-feed", "x"] as const) {
        const out = html(s, postType, id);
        assert.match(out, /<img class="mark [a-z-]+"[^>]*src="file:\/\/\/sessions\/assets\/kacabenggala\.png" alt="Bingkai cermin">/, `${postType} ${id}`);
      }
    }
  });

  test("shows on the first slide of a deck only", () => {
    const slides = TEMPLATES.live({ session: session(IMAGE), sig: SIG, community: COMMUNITY, format: FORMATS.find((f) => f.id === "ig-carousel")!, asset: (p) => p });
    assert.deepEqual(slides.map((slide) => slide.includes('class="mark ')), [true, false, false]);
  });

  test("a session without an image has no mark", () => {
    assert.doesNotMatch(html(session(), "announce", "ig-feed"), /class="mark /);
  });

  test("rejects a missing image file and an unsupported type, naming the file and field", () => {
    assert.throws(() => session({ src: "sessions/assets/nope.png", alt: "x" }), {
      message: 'sessions/with-image.yaml: image.src must name an existing .png or .svg file in the repo, got "sessions/assets/nope.png"',
    });
    assert.throws(() => session({ src: "README.md", alt: "x" }), /image\.src must name an existing \.png or \.svg file/);
  });
});
