import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { basename, join } from "node:path";
import { describe, test } from "node:test";
import { loadCommunity, loadSession, loadSig } from "../src/load.ts";
import { formatsFor } from "../src/pipeline.ts";
import { Renderer } from "../src/render.ts";
import { FORMATS, POST_TYPES } from "../src/types.ts";
import { TEMPLATES } from "../templates/index.ts";

const SESSION = loadSession("test/fixtures/valid-session.yaml", "test/fixtures/sigs");
const SIG = loadSig("test/fixtures/sigs/sig-cn.yaml");
const COMMUNITY = loadCommunity("test/fixtures/community.yaml");
const PAIR = FORMATS.find((f) => f.id === "x-pair")!;

describe("x-pair", () => {
  test("is made for announce only", () => {
    for (const type of POST_TYPES) {
      assert.equal(formatsFor(type).includes(PAIR), type === "announce", type);
    }
  });

  test("announce renders two 1400×1600 images: the poster, then the topics without the description", async () => {
    const bodies = TEMPLATES.announce({ session: SESSION, sig: SIG, community: COMMUNITY, format: PAIR, asset: (path) => path });
    assert.equal(bodies.length, 2);
    const [poster = "", topics = ""] = bodies;
    assert.ok(poster.includes(SESSION.title));
    for (const topic of SESSION.topics) assert.ok(topics.includes(topic), topic);
    assert.ok(!topics.includes(SESSION.description));

    const out = await mkdtemp(join(tmpdir(), "fora-x-pair-test-"));
    const renderer = await Renderer.open();
    try {
      const job = { session: SESSION, sig: SIG, community: COMMUNITY, postType: "announce" as const, format: PAIR, template: TEMPLATES.announce };
      const paths = await renderer.render(job, out);
      assert.deepEqual(paths.map((path) => basename(path)), ["announce-01.png", "announce-02.png"]);
      for (const path of paths) {
        const png = await readFile(path);
        assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1400, 1600]);
      }
    } finally {
      await renderer.close();
      await rm(out, { recursive: true, force: true });
    }
  });
});
