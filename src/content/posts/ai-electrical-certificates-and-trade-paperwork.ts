import type { Post } from "@/lib/post-rules";

/**
 * Jordan's third post, as he wrote it (docs/interviews/ai-electrical-certificates-and-trade-paperwork-answers-jordan.md).
 * Flow State lines rest on Jordan as co-founder (D48). Plan: docs/plans/2026-12-01-blog-post-3.md.
 */
const post: Post = {
  slug: "ai-electrical-certificates-and-trade-paperwork",
  h1: "Can AI fill in electrical certificates and trade paperwork?",
  metaTitle: "Can AI Fill In Electrical Certificates and Trade Paperwork?",
  description:
    "Jordan Statham on how AI drafts and checks electrical certificates and trade paperwork from job notes and photos, and why Flow State keeps a person signing.",
  card: "How AI drafts, checks, and sends compliance certificates for a trade business from job notes, test results, and photos, and why a person still reads and signs every one.",
  author: "jordan",
  published: "2026-12-07",
  intro:
    "Paperwork is the job after the job in any trade, and certificates are the part you can't skip. I'm a registered electrician and inspector, so the examples here are electrical: the Certificate of Compliance (CoC), the Electrical Safety Certificate (ESC), and the Record of Inspection. If your trade has its own sign-off paperwork, the same approach is worth a look.",
  directAnswer:
    "Yes, AI can do the paperwork, but not the signing. In Flow State's systems, AI drafts it from the job notes, test results, and photos, and checks every required field. The person named on the certificate reads it, edits it, and signs it.",
  sections: [
    {
      q: "Can AI write a certificate of compliance from job notes, and should it?",
      a: [
        "It can, and in the businesses Flow State has set it up for, it does. But a certificate of compliance is a legal document. The person signing it is putting their name to it. So AI can build the certificate and format it correctly, but it should never sign on someone's behalf without their explicit approval.",
        "Here's how Flow State sets it up:",
        {
          list: [
            "The system pulls the job details from whatever job software the business uses.",
            "It pulls in the job notes, the test results, and the photos from the job.",
            "It writes the full certificate of compliance.",
            "It puts that certificate on a secure web page as an editable form, and lets the electrician know it's ready.",
            "The electrician reads it, changes anything that needs changing, and clicks approve and sign.",
            "Only then is it saved to the job, emailed to the electrician, and in some setups sent straight to the client.",
          ],
        },
        "All the hard work is done before the electrician opens it. They don't write certificates any more. They read one, fix it if they need to, which is pretty rare, and sign.",
      ],
    },
    {
      q: "Can AI fill in a certificate from photos of my handwritten test results?",
      a: [
        "Yes. It depends a bit on how readable your writing is, but in my experience AI is very good at this now. It gets it right most of the time, even with a doctor's scrawl.",
        "In the systems Flow State builds, it's still covered by the approve and sign step. The readings come up on screen for the person signing, so they check them before anything is issued. The photo of the sheet can be attached to the certificate too, if you want it there.",
      ],
    },
    {
      q: "Can AI check a certificate for missing data before I send it?",
      a: [
        "Yes, and it should. Flow State builds its certificate systems to pop up an alert if a section the law requires is missing, so you see it when you go to approve and sign. A certificate without every required item doesn't meet the regulations, so the check has to cover all of them.",
        "For electrical work in New Zealand, the list comes from the [Electricity (Safety) Regulations 2010](https://www.legislation.govt.nz/secondary-legislation/pco-drafted/2010/36/en/latest/), regulations 66 and 67. That list is what Flow State builds the check against. In plain words, a CoC must have:",
        {
          list: [
            "A statement from the person issuing it that they're satisfied the work was done lawfully and safely, and that the information on it is correct.",
            "Where the installation is, and a description of the work done.",
            "The date or dates the work was done, or the period it was done in.",
            "The name of the person issuing it, and of anyone who did the work under their supervision.",
            "Their registration numbers, or the employer's licence number if they work under one.",
            "For high-risk work on a low voltage or extra-low voltage installation, whether it was done to Part 1 or Part 2 of AS/NZS 3000.",
            "Any other standards the work had to meet.",
            "Whether the work followed a certified design, and whether it relied on any manufacturer's instructions.",
            "The type of supply system it's safe to connect to, and which parts, if any, are safe to connect.",
            "The authentication mark.",
            "Copies of any manufacturer's instructions, supplier declarations of conformity, and certified designs used. If attaching one isn't practical, the certificate must say where to find it online.",
            "The signature of the person issuing it, and the date.",
          ],
        },
        "An ESC has its own list, in regulation 74A. It must:",
        {
          list: [
            "Say the person issuing it is satisfied the installation is connected to a power supply and is safe to use.",
            "Say whether it covers the whole installation or only parts of it.",
            "Say where the installation is.",
            "Carry the authentication mark.",
            "Give the date of the connection. If the power was never disconnected, that means the date the work was finished.",
            "Be signed and dated by the person who did the connection, and by their supervisor if they were working under supervision.",
            "Give the name and registration number of the person who did it, or the employer's licence number, or the supervisor's registration number if they were working under supervision.",
          ],
        },
        "That's a plain-words summary. The regulations themselves are the record, so check them if you're unsure.",
      ],
    },
    {
      q: "Can AI stop us invoicing a job before the compliance certificates are done?",
      a: [
        "Yes. You can build that into the workflow, and Flow State has.",
        "In my own electrical business, we don't block the invoice. Sometimes we want to invoice before the job starts, or straight after it's finished, before the job notes are in. Leaving the block off keeps that flexibility.",
        "For other businesses, Flow State has built three ways to run it:",
        {
          list: [
            "Block. The invoice can't be sent until the certificate is attached.",
            "Chase. The invoice goes when it's ready. Once it has gone, the job moves to a status that says the CoC still needs to go out, and the system reminds you if too much time passes and it hasn't.",
            "Both together. The certificate is made at the moment you invoice, so the invoice and the certificate reach the client in the same email. Flow State finds that nice and clean. The client gets everything they need at once.",
          ],
        },
        "Whichever you pick, watch the clock. The Electricity (Safety) Regulations give you 20 days after finishing the work to get a copy of the CoC to the client, and 20 working days after issuing an ESC. The ESC itself has to be issued within 20 working days of the connection. Flow State can set the workflow to whatever gets the paperwork into your clients' hands on time.",
      ],
    },
    {
      q: "Can AI fill in a CoC and ESC the way WorkSafe wants it?",
      a: [
        "Yes, Flow State can set it up to meet every one of those requirements, and then lay it out however you want.",
        "This one is for electricians, and it starts with a correction. [WorkSafe](https://www.worksafe.govt.nz/topic-and-industry/energy-safety/electricity-and-gas-high-risk-database/) doesn't decide what goes on a CoC or an ESC. The Electricity (Safety) Regulations do, and the lists are in the section above.",
        "If a client wants their paperwork set out a certain way, it can do that. If you want every test result on it, over several pages, with everything referenced, it can do that too.",
        "In my experience, supplier declarations of conformity are the part a lot of people skip. They're a hard-basket job, so most people just put in a link to a website, which the regulations allow where attaching one isn't practical. The system can go and find each declaration and attach it to the certificate as a PDF. It can go back through your wholesaler invoices to see which materials were used on the job, list them, and find the declaration for each one.",
        "If you want a full ring-binder document, you can have one. The collating is done in minutes, and it's ready for your approval.",
      ],
    },
    {
      q: "Can I photograph a switchboard and have the circuit schedule filled in for me?",
      a: [
        "For electrical work, yes, and Flow State can set this up for you. You need a decent camera, because the photo has to be sharp enough to read the fine print on each device.",
        "The board needs to be labelled properly, so each circuit can be read. From the photo, AI works out which circuits sit on which protective devices and builds the schedule, in a spreadsheet for example. Say red 27 is on a 32 amp chassis-mounted RCBO: it pulls that straight through. If there's a printed label beside that RCBO saying what the circuit is, it fills that in as well.",
        "Test results work the same way. If the electrician has jotted the results for red 27 on a scrap of paper, say an earth fault loop impedance of 0.48, a photo of that fills in the readings too. The schedule and the results come together from the photos.",
      ],
    },
    {
      q: "Can the compliance certificate and job pack send themselves when the job is done?",
      a: [
        "Yes, once a person has approved them. Flow State can tie it to any stage a job goes through:",
        {
          list: [
            "Generated for approval as soon as the job is marked complete and ready to invoice.",
            "Sent out with the invoice.",
            "Sent once the invoice is paid, if you're that way inclined. Just remember the time limits for getting certificates to the client still apply.",
          ],
        },
        "Whatever the timing, Flow State always keeps a person approving it. The machine can do the tedious work. Legal documents that go out to clients still need a human to approve them.",
      ],
    },
    {
      q: "Can I lodge a Record of Inspection with WorkSafe without retyping the job?",
      a: [
        "Yes, with one rule that matters. The Electricity (Safety) Regulations say the details of high-risk electrical work must be lodged on WorkSafe's high-risk database by the person who inspected the work, within 20 working days of the Record of Inspection. WorkSafe decides what details go in and how, so check WorkSafe's own terms for the database as well.",
        "The Record of Inspection has its own clock too: a copy goes to the client within 20 working days after it is issued, and you keep it for 7 years. WorkSafe also lets an inspector hand the data entry to a Delegated Authority.",
        "So Flow State keeps the inspector as the one who lodges it. Here's how the setup Flow State has built for inspectors works:",
        {
          list: [
            "The inspector runs an AI assistant (Claude) that pulls everything through from the job and the site.",
            "It writes the Record of Inspection and merges it with the PDF.",
            "It opens the high-risk database in the browser and fills in the details from the Record of Inspection.",
            "It stops there. It does all the work up to the submit button, and never presses it.",
          ],
        },
        "The inspector reads it and clicks submit. It's your registration on the line, so you are the one who submits.",
      ],
    },
    {
      q: "Is it safe for AI to fill in a WorkSafe submission that I sign off?",
      a: [
        "For electrical work, my view is yes, as long as you've read what it produced and you sign it as if it were your own words. That's no different from having a secretary draft it for you, and then you edit it and sign it off. It's my view, not legal advice.",
        "It lines up with what the law asks of you. On a CoC, the person issuing it states they're satisfied the information is correct, and signs it. I'm not aware of anything in the regulations that says who has to type it. Flow State builds every one of these with that sign-off step, so the AI drafts and you decide.",
      ],
    },
    {
      q: "Can AI produce the on-site test sheet my crew fill in for a solar install?",
      a: [
        "Yes, and it does this extremely well. Your crew can speak their test results, or take a video of them. AI transcribes the audio, pulls the readings off the tester's screen, and fills in the test forms.",
        "From there, Flow State can build templates into the system that turn it all into the solar pack the client gets at the end of the job. That covers the product information, how the panels were mounted, the currents, the test results, the inverter type, and the shutdown procedure. The whole pack can be generated for you.",
      ],
    },
    {
      q: "What should a client get in the pack after a solar and battery install?",
      a: [
        "In my own electrical business, the pack we hand over after a solar install covers:",
        {
          list: [
            "A short summary of the system: the size of the panels, the inverter and the battery.",
            "Where the panels are and how they're wired.",
            "How the system works through the day, from morning sun to the evening.",
            "What happens in a power cut, including what isn't on backup.",
            "The monitoring app, and how to use it.",
            "Where the approval to export power to the network is up to.",
            "The estimated yearly generation, clearly marked as an estimate.",
            "The warranties: ours on the workmanship, and each manufacturer's.",
            "Care and servicing: what the client can do, and what to leave to us.",
            "The shutdown and emergency procedure.",
            "Then the paperwork behind it: the certificates, the as-built diagram, the datasheets, and the warranty documents.",
          ],
        },
        "Flow State's advice: send the certificates to the client when they're issued, not held back for the pack. The time limits still apply, so the pack is a second copy.",
      ],
    },
  ],
  inShort:
    "AI can do the slow part of certificates: pull the job details together, read handwritten results and photos, check every item the law requires, attach the supporting documents, and send it all on time. It can't take responsibility for it. Flow State builds every certificate system with a person approving and signing before anything goes out. That keeps the legal side where it belongs, with the person whose name is on it.",
  faq: [
    {
      q: "Can AI handle compliance certificates for a trades business?",
      a: "Yes, the drafting, the checking, and the sending. It pulls the job notes, test results, and photos together and writes the certificate. Flow State always keeps the person whose name goes on it approving and signing before it is issued.",
    },
    {
      q: "Is there AI software for electrical certificates and trade paperwork?",
      a: "Flow State builds certificate drafting on top of the job software a business already uses. It pulls the job notes, test results, and photos from there, writes the certificate, and puts it on a secure page for the person signing to check and sign.",
    },
    {
      q: "Can AI fill in electrical test sheets?",
      a: "Yes. It can read photos of handwritten results, transcribe results your crew speak out loud, and pull readings off a tester's screen in a video. Flow State shows every reading to the person signing, so they check it first.",
    },
    {
      q: "Can AI read my meter display from a photo and put the reading on the certificate?",
      a: "Yes, if the photo is sharp. AI pulls the reading off the screen and fills it in. In the systems Flow State builds, the reading comes up for the person signing to check before the certificate is issued.",
    },
    {
      q: "Do I give the customer a certificate for electrical work?",
      a: "Yes. The Electricity (Safety) Regulations say a copy of the CoC must reach the client within 20 days of finishing the work, and an ESC within 20 working days of issuing it. Keep your own copies for at least 7 years. Flow State builds that timing into the workflow.",
    },
    {
      q: "Can I hold back the certificate until the customer pays?",
      a: "Only within the time limit. For electrical work, a copy of the CoC has to reach the client within 20 days of finishing the work, and an ESC within 20 working days of issuing it, whether or not the invoice is paid. Flow State can build reminders that flag any certificate that hasn't gone out in time.",
    },
  ],
  closing:
    "If your paperwork is eating your evenings, [Flow State is happy to have a look](https://flowstate.net.nz/services/) at how much of it a system could draft for you. A quick chat, no pitch deck.",
  image: {
    src: "/assets/blog/ai-electrical-certificates-and-trade-paperwork/hero.jpg",
    alt: "An electrician in an orange hi-vis vest and cap working at an open switchboard with numbered circuit labels",
    width: 1600,
    height: 1200,
  },
  claims: [
    "Every line of the post: Jordan's copy, docs/interviews/ai-electrical-certificates-and-trade-paperwork-answers-jordan.md (sent 2026-12-01), published as written; only formatting changed: the Block, Chase and Both together paragraphs (bold in the copy) became a list, and in the WorkSafe section (L98 to L104) the sentence starting \"So yes, Flow State can set it up\" was split from its paragraph and moved first, as \"Yes, ...\", so the H2 opens with its answer; three sentences added from Jordan's reply (Slack, 2026-12-01 15:05, saved at the end of the answers file): the ESC issued within 20 working days of connection (in the invoicing section), and the Record of Inspection copy to the client within 20 working days after it is issued, kept 7 years, and WorkSafe's Delegated Authority (in the lodging section)",
    "Byline, title and author bio: D46 (the bio in the copy, L203, matches it word for word)",
    "Flow State claims (how certificate systems are built, the inspector setup, the three invoice modes built for other businesses): Jordan as co-founder, D48 (settled by Ivan 2026-11-30)",
    "A person approves and signs every certificate (L26, L122, L141, L169, FAQ): how certificate systems are designed, not D50's held onboarding promise \"a person checks every draft for the first month\" (Johan, 2026-12-01)",
    "Jordan's own electrical business (doesn't block invoices, L84; the solar pack, L151): named as his own business, never a client (D42)",
    "Electricity (Safety) Regulations 2010, regs 66, 67 (CoC contents), 74A (ESC contents), the 20-day and 20-working-day delivery limits, the 20-working-day lodging rule for a Record of Inspection and keeping copies 7 years: Jordan's summary (L53 to L78, L94, L126, L141, L191, L195), checked by an independent verifier against the current regulations on legislation.govt.nz (regs 66, 67, 74A, 74E, 74F, 74G) on 2026-12-01: all correct; the words their registration numbers (L59) was flagged to Jordan as possibly over-stating reg 67(2)(d); Jordan replied (2026-12-01) that everyone on site is listed, so it stays as written. Additions from the verifier's notes, confirmed correct by Jordan: reg 74C (ESC within 20 working days of connection), reg 72A (Record of Inspection to the client within 20 working days after it is issued, kept 7 years), WorkSafe's Delegated Authority",
    "Hero photo: Jordan's own switchboard photo (P1555332_Web Size.jpg, Slack 2026-12-01 15:05), resized to 1600 wide; the person is not named in the alt",
    "No prices or percentages; numbers on the page are legal time limits, regulation numbers and Jordan's worked example (red 27, 32 amp RCBO, 0.48), so no figures list (D45)",
  ],
};

export default post;
