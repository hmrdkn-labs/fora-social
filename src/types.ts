// Shared contract between the loader, templates and captions.
// Change it only through the orchestrator (briefs/00-orchestrator.md).

export type PostType = "announce" | "reminder" | "live" | "recap" | "cover" | "sig-intro" | "speakers";

export const POST_TYPES: readonly PostType[] = ["announce", "reminder", "live", "recap", "cover", "sig-intro", "speakers"];

export type FormatId = "ig-feed" | "ig-carousel" | "ig-story" | "x" | "x-pair" | "li-link" | "li-doc";

export type Platform = "instagram" | "x" | "linkedin";

export interface Format {
  id: FormatId;
  platform: Platform;
  width: number;
  height: number;
  /** true: the template returns several slides/pages; false: exactly one image. */
  multi: boolean;
}

export const FORMATS: readonly Format[] = [
  { id: "ig-feed", platform: "instagram", width: 1080, height: 1350, multi: false },
  { id: "ig-carousel", platform: "instagram", width: 1080, height: 1350, multi: true },
  { id: "ig-story", platform: "instagram", width: 1080, height: 1920, multi: false },
  { id: "x", platform: "x", width: 1600, height: 900, multi: false },
  // The two images of one X post, which shows each at 7:8. Made for announce only (src/pipeline.ts).
  { id: "x-pair", platform: "x", width: 1400, height: 1600, multi: true },
  { id: "li-link", platform: "linkedin", width: 1200, height: 627, multi: false },
  { id: "li-doc", platform: "linkedin", width: 1080, height: 1350, multi: true },
];

/**
 * Whether a job returns several images: always for a multi format, and for X when the SIG has a
 * hand-written launch post, which goes out as one tweet with up to four images.
 */
export function isMultiImage(format: Format, postType: PostType, sig: Sig): boolean {
  return format.multi || (format.id === "x" && postType === "sig-intro" && sig.launch !== undefined);
}

export interface Person {
  name: string;
  /**
   * Optional display name for tight spots: the "ngobrol bareng …" line, wide formats and X
   * captions ("Dika" for "Dika (Azzam Muhammadi Rizqun Karima)"). Person cards and the announce
   * people block keep using `name`.
   */
  short?: string;
  /**
   * Optional, which pixel cat stands in for this person when there's no `photo`: one of the
   * `brand/people/cat-<id>.svg` names ("gray-tabby-1", "calico-2", "black-1", …). Without it
   * the cat is picked by the person's place in the post.
   */
  cat?: string;
  role?: string;
  /** Social handle without "@", shown as "@handle". */
  handle?: string;
  /**
   * Repo-relative path of a portrait (JPEG or PNG, square, at least 512 px). Without it,
   * templates show one of the pixel cats from brand/people/.
   */
  photo?: string;
  /**
   * One concrete thing they did or will show, in the third person ("Menunjukkan cara membaca
   * kubectl describe …"). Cards and captions print it as it stands, so no instructions to the
   * host and no question to the audience.
   */
  about?: string;
}

export interface RecapPoint {
  title: string;
  body?: string;
}

export interface Link {
  label: string;
  url: string;
}

/** One session, from a YAML file. `id` is the file name without extension. */
export interface Session {
  id: string;
  /** Sig.id, or "fora" for a general FORA session. */
  sig: string;
  /** Series or theme name shared by several sessions, e.g. "Cloud Native 101". */
  series?: string;
  /** Theme of this session, e.g. "Kubernetes". */
  theme: string;
  title: string;
  subtitle?: string;
  /**
   * "YYYY-MM-DD", in WIB (Asia/Jakarta, UTC+7). Leave it out while the day isn't fixed and set
   * `when` instead; exactly one of the two is required.
   */
  date?: string;
  /**
   * Free text for a session whose day isn't fixed yet ("Minggu depan, harinya menyusul").
   * Without `date`, only post types that don't need the day are made: cover, sig-intro and
   * speakers. Announce, reminder, live and recap wait for `date`.
   */
  when?: string;
  /** "HH:MM", 24-hour, WIB. */
  time: string;
  /** Default 90. */
  durationMinutes: number;
  /** Discord voice channel name, e.g. "sig-cn-voice". */
  voiceChannel: string;
  host: Person;
  /**
   * Optional, people hosting together with `host`, shown beside the host in the order given
   * (e.g. a launch run by four organisers). Not speakers.
   */
  coHosts?: Person[];
  /** May be empty: an open discussion led by the host. */
  speakers: Person[];
  /** Short description, at most 280 characters. */
  description: string;
  /**
   * Optional, one or two sentences in the host's own words (why this topic, what went wrong
   * for them once, what they want to hear from others). Captions lead with it when present.
   */
  note?: string;
  /**
   * Optional, one plain line: the everyday problem this session is about, in words a newcomer
   * knows ("Aplikasinya jalan tapi lambat, dan kita nggak tahu kenapa."). Short posts (X, live,
   * cover) use it instead of repeating `subtitle` or `description`.
   */
  problem?: string;
  /**
   * Optional, a few words on how the session runs, shown as "Format" on posters
   * ("Open space, ngobrol di general"). Default for sessions without speakers: an open
   * discussion with no guests.
   */
  format?: string;
  /**
   * Optional, overrides the default "Join, dengarkan, dan nyalakan mic-mu!" line on posters and
   * captions when a session wants a different invitation.
   */
  joinNote?: string;
  /**
   * Optional logo or artwork of the thing the session is about (a project, a book, a tool),
   * never a person. Repo-relative path to a PNG or SVG with a transparent background, plus alt
   * text. Posters show it as a supporting mark next to the theme; dark line art is inverted to
   * read on the dark background.
   */
  image?: { src: string; alt: string };
  /** What will be discussed, 0 to 6 short items. */
  topics: string[];
  /** Overrides Community.discord. */
  discord?: string;
  /** Filled in after the talk; recap posts are rendered only when present. */
  recap?: {
    points: RecapPoint[];
    links?: Link[];
    attendees?: number;
    /**
     * Optional, the host's own closing question: one thing people can answer from their own
     * experience, a tutorial or a class project ("Pod kamu pernah ganti IP dan bikin app error?").
     * Recap posts end with it. Without it they end without a question; never generate one.
     */
    question?: string;
  };
  /** Extra hashtags without "#". */
  hashtags?: string[];
}

/** A SIG, from sigs/<id>.yaml. The general community is the pseudo-SIG "fora". */
export interface Sig {
  id: string;
  /** "SIG CN" */
  short: string;
  /** "CN" */
  code: string;
  /** "Cloud Native" */
  name: string;
  /** Accent colour, "#RRGGBB". */
  color: string;
  /** Text colour readable on `color`. */
  colorInk: string;
  /** Repo-relative path of the lockup SVG. */
  lockup: string;
  /** One line, Indonesian. */
  tagline: string;
  /** Two to four sentences, Indonesian. */
  description: string;
  /** Without "#". */
  hashtags: string[];
  /** Optional, what the SIG is working on now, 1 to 5 short items. Shown on sig-intro. */
  agenda?: string[];
  /**
   * Optional, the people active in the SIG now, each with an optional `about` line on what
   * they're doing ("lagi persiapan sertifikasi Kubernetes"). Shown on sig-intro.
   */
  people?: Person[];
  /**
   * Optional, one plain sentence saying who may join, for the launch-style sig-intro (the
   * first frame of every image and the opening of every caption). Without it that post just
   * leaves the invitation out.
   */
  invite?: string;
  /**
   * Optional, a launch post written by hand. When present, the sig-intro post of this SIG is
   * this post instead of the generated intro: one image per slide (ig-carousel, li-doc and X;
   * the first slide is the hook, the last one is how to join, the last body line of the last
   * slide is the invite URL), the hook slide alone for the single-image formats, and
   * `captions` printed as they stand. Words are used verbatim, never shortened or reworded.
   */
  launch?: {
    slides: { kicker?: string; headline: string; body?: string[] }[]; // 2 to 5
    captions: { instagram: string; x: string; linkedin: string };
  };
}

/** From community.yaml. */
export interface Community {
  /** "FORA" */
  name: string;
  /** "Forum Rangkai" */
  fullName: string;
  /** Default Discord invite URL. */
  discord: string;
  handles: { instagram?: string; x?: string; linkedin?: string };
  /** Without "#". */
  hashtags: string[];
  /** Repo-relative path of the FORA mark SVG. */
  logo: string;
}

export interface Captions {
  instagram: string;
  /** One post, or a thread: each item is one post within X's 280-character limit. */
  x: string[];
  linkedin: string;
}

export interface TemplateContext {
  session: Session;
  sig: Sig;
  community: Community;
  format: Format;
  /** Absolute file:// URL for a repo-relative path (logos, fonts). */
  asset(path: string): string;
}

/** Returns the HTML body of each image: exactly one unless `isMultiImage`. */
export type Template = (ctx: TemplateContext) => string[];

export type CaptionBuilder = (session: Session, sig: Sig, community: Community, type: PostType) => Captions;
