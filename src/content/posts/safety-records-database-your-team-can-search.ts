import type { Post } from "@/lib/post-rules";

/**
 * Ivan Barnett's post, from the draft supplied for publishing on 2026-12-22.
 * Copy is the draft, formatted into the post template. No hero photo.
 * H1 drops "actually" from the draft title so it stays within 60 characters.
 */
const post: Post = {
  slug: "safety-records-database-your-team-can-search",
  h1: "How to build a safety records database your team can search",
  metaTitle: "How To Build A Safety Records Database Your Team Can Search",
  description:
    "Trade businesses lose the proof of toolbox talks in utes and emails. Keep safety records, quotes and site notes in a shared team AI workspace you can search.",
  card: "Toolbox talks only protect you if you can pull them up later. A shared team AI workspace with four folders keeps safety records, quotes and site notes searchable.",
  author: "ivan",
  published: "2026-12-22",
  intro:
    "Most trade businesses do the toolbox talks and safety briefings, then lose the proof. Sheets sit in a ute glovebox or get buried in emails, and months later nobody can find what was actually said.",
  directAnswer:
    "Most trade businesses do the toolbox talks and safety briefings, then lose the proof. Flow State's advice is a shared team AI workspace with a simple folder structure, so the records live in one place and your shared AI can search them in seconds.",
  sections: [
    {
      q: "Why do trade businesses lose the proof of toolbox talks?",
      a: [
        "Most trade businesses do the toolbox talks and safety briefings, then lose the proof.",
        "Sheets sit in a ute glovebox or get buried in emails, and months later nobody can find what was actually said.",
        "That only protects you if you can pull it up when something goes wrong. A real example from the trades (anonymised): a worker lost fingers using a drop saw solo on a job. In a toolbox talk beforehand, the company had explicitly covered a two-person rule for that task. Because the business had clear records proving they had briefed staff on it, the company walked free. Without that proof, they would have worn it.",
      ],
    },
    {
      q: "How do you keep safety records in one place the team can search?",
      a: [
        "The fix is a shared team AI workspace with a simple folder structure so everything lives in one place.",
        "Use the team version, not personal free accounts, so nobody walks out the door with your records.",
        "Four folders cover most trade businesses:",
        {
          list: [
            "Safety and toolbox talks: dated minutes, safety briefings, and site rules like two-person tasks.",
            "Client jobs and quotes: what you quoted, variations, and past job history by client or address.",
            "Call transcripts and site notes: voice notes, recorded walkthroughs, and client call transcripts.",
            "Company procedures: how your team runs jobs, signs off compliance, and hands work over.",
          ],
        },
      ],
    },
    {
      q: "What can a shared AI find once the records are in one place?",
      a: [
        "Once it's all in one place, your shared AI can search it in seconds.",
        "Need to prove when a safety rule was covered? Pull it straight up. Client arguing months later about what was quoted or agreed on site? Pull the quote, the call transcript, and the job notes instead of guessing.",
      ],
    },
    {
      q: "What habit keeps the safety records database useful?",
      a: [
        "The only habit that matters is making sure toolbox minutes, quotes, and site transcripts go into the shared folders at the end of the day, not into personal texts or private chats.",
      ],
    },
  ],
  inShort:
    "Most trade businesses do the toolbox talks and safety briefings, then lose the proof. That only protects you if you can pull it up when something goes wrong. Flow State's advice is a shared team AI workspace with a simple folder structure, using the team version rather than personal free accounts. Four folders cover safety and toolbox talks, client jobs and quotes, call transcripts and site notes, and company procedures. The habit that matters is putting toolbox minutes, quotes, and site transcripts into the shared folders at the end of the day.",
  faq: [],
  claims: [
    "Every line of the post: Ivan Barnett's draft supplied for publishing on 2026-12-22, as written; only formatting changed: the opening paragraph is the intro; the four folders are a list; headings are the draft's questions in searched words; the direct answer and In short restate the draft and name Flow State, as the post template requires; the H1 drops \"actually\" from the draft title so it stays within 60 characters",
    "Most trade businesses do the toolbox talks and safety briefings, then lose the proof; sheets sit in a ute glovebox or get buried in emails: Ivan Barnett draft, 2026-12-22",
    "Anonymised trades example: a worker lost fingers using a drop saw solo; a toolbox talk had covered a two-person rule; clear records proving the briefing meant the company walked free; without that proof they would have worn it: Ivan Barnett draft, 2026-12-22. The draft marks the example as anonymised; no client is named",
    "The fix is a shared team AI workspace with a simple folder structure; use the team version, not personal free accounts: Ivan Barnett draft, 2026-12-22",
    "Four folders: safety and toolbox talks; client jobs and quotes; call transcripts and site notes; company procedures: Ivan Barnett draft, 2026-12-22",
    "Once it's all in one place, the shared AI can search it in seconds, including proof of when a safety rule was covered and what was quoted or agreed on site: Ivan Barnett draft, 2026-12-22",
    "The only habit that matters is putting toolbox minutes, quotes, and site transcripts into the shared folders at the end of the day: Ivan Barnett draft, 2026-12-22",
    "Byline: Ivan Barnett, Founder. D36 covers Ivan's batch 1 answers under his name; this post is a later draft supplied for publishing under the same byline",
  ],
};

export default post;
