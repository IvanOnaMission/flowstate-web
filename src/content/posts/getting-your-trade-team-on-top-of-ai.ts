import type { Post } from "@/lib/post-rules";

/**
 * Ivan Barnett's post, from the draft supplied for publishing on 2026-12-22.
 * Copy is the draft, formatted into the post template. No hero photo.
 */
const post: Post = {
  slug: "getting-your-trade-team-on-top-of-ai",
  h1: "Getting your trade team on top of AI",
  metaTitle: "Getting Your Trade Team On Top Of AI For Daily Admin",
  description:
    "Most tradies still use AI as a chatbot. Wire it into quoting, scheduling and unpaid invoices, train the team, and get more done in the same admin hours.",
  card: "Most tradies still use AI as a chatbot. How to wire it into quoting, scheduling and chasing unpaid invoices, and train the team to use it properly.",
  author: "ivan",
  published: "2026-12-22",
  intro:
    "Most tradies who say they use AI are still just using it as a chatbot. They open ChatGPT on their phone, rewrite an email, copy it, and close the app.",
  directAnswer:
    "Most tradies who say they use AI still use it as a chatbot. Flow State's advice is to wire AI into quoting, scheduling and chasing unpaid invoices, then train the team to use it properly, so you can get 3 to 5 times more done in the same admin hours.",
  sections: [
    {
      q: "Are most tradies still just using AI as a chatbot?",
      a: [
        "Yes. Most tradies who say they use AI are still just using it as a chatbot. They open ChatGPT on their phone, rewrite an email, copy it, and close the app.",
        "Almost nobody is building it into the actual work: quoting, scheduling, and chasing unpaid invoices. When you wire AI into those jobs and train your team to use it properly, you can get 3 to 5 times more done in the same admin hours.",
      ],
    },
    {
      q: "Why is nobody teaching staff how to use AI properly?",
      a: [
        "The tools are already there. The gap is that nobody is teaching staff best practices.",
        "People are left messing around on free personal accounts, with no idea what to use it for, what to double-check, or what company info shouldn't go in there.",
      ],
    },
    {
      q: "How do you get your trade team on top of AI?",
      a: [
        "Here is how to fix it without overcomplicating things:",
        {
          list: [
            "Pick one repetitive job first, like quoting from site notes or chasing overdue invoices. Nail that before adding more.",
            "Put the team on a shared business account so templates and job context live in one place, not on personal phones.",
            "Walk your office staff and senior tradies through real jobs together. Show them where AI saves time and where they still need to check the numbers.",
            "Set two basic rules: always check quotes and client messages before sending, and keep client info inside the business account.",
          ],
        },
      ],
    },
    {
      q: "What do you do once the first job is running smoothly?",
      a: [
        "Once one job is running smoothly, move to the next.",
        "That's how you go from messing around with a chatbot to getting 3 to 5x efficiency across the team.",
      ],
    },
  ],
  inShort:
    "Most tradies who say they use AI are still just using it as a chatbot. Almost nobody is building it into quoting, scheduling, and chasing unpaid invoices. The tools are already there. The gap is that nobody is teaching staff best practices. Flow State's advice is to pick one repetitive job, put the team on a shared business account, walk staff through real jobs, and set two basic rules, then move to the next job.",
  faq: [],
  claims: [
    "Every line of the post: Ivan Barnett's draft supplied for publishing on 2026-12-22, as written; only formatting changed: the opening paragraph is the intro; the four numbered steps are a list; headings are the draft's questions in searched words; the direct answer and In short restate the draft and name Flow State, as the post template requires",
    "Most tradies who say they use AI are still just using it as a chatbot, opening ChatGPT on their phone, rewriting an email, copying it, and closing the app: Ivan Barnett draft, 2026-12-22",
    "Almost nobody is building AI into quoting, scheduling, and chasing unpaid invoices; wiring AI into those jobs and training the team can get 3 to 5 times more done in the same admin hours: Ivan Barnett draft, 2026-12-22. This is general advice in the draft, not a named Flow State client result",
    "The tools are already there; the gap is that nobody is teaching staff best practices; people are left on free personal accounts with no idea what to use AI for, what to double-check, or what company info shouldn't go in: Ivan Barnett draft, 2026-12-22",
    "The four steps (one repetitive job first; a shared business account; walk office staff and senior tradies through real jobs; two rules to check quotes and client messages and keep client info in the business account): Ivan Barnett draft, 2026-12-22",
    "Once one job is running smoothly, move to the next; that is how you go from a chatbot to 3 to 5x efficiency across the team: Ivan Barnett draft, 2026-12-22",
    "Byline: Ivan Barnett, Founder. D36 covers Ivan's batch 1 answers under his name; this post is a later draft supplied for publishing under the same byline",
  ],
};

export default post;
