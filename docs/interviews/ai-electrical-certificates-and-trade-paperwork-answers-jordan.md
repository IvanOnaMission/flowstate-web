---
title: Jordan's post "Can AI fill in electrical certificates and trade paperwork?", as sent
purpose: Source for the blog post /blog/ai-electrical-certificates-and-trade-paperwork/ and its claims
read_when: checking where a claim in that post came from
updated: 2026-12-01
audience: [Johan, agents]
status: active
stability: stable
owner: Johan
supersedes: none
---

Interviewee: Jordan Statham. Sent by Slack on 2026-12-01 (14:26) as a finished post (not a Q&A interview), saved below exactly as sent, between the two rules. Read-back: yes (Jordan wrote every line himself). Flow State lines rest on D48; plan `docs/plans/2026-12-01-blog-post-3.md`.

Line references: cite as `docs/interviews/ai-electrical-certificates-and-trade-paperwork-answers-jordan.md, L<n>`, where n is the line number in the original file (add 18 for the line in this file).

---

---
title: "Can AI fill in electrical certificates and trade paperwork?"
slug: ai-electrical-certificates-and-trade-paperwork
url: https://flowstate.net.nz/blog/ai-electrical-certificates-and-trade-paperwork
meta_title: "Can AI Fill In Electrical Certificates and Trade Paperwork?"
meta_description: "Jordan Statham on how AI drafts and checks electrical certificates and trade paperwork from job notes and photos, and why Flow State keeps a person signing."
author: Jordan Statham
author_role: Partner, Business Strategy at Flow State
author_photo: "Jordan's headshot, the same one as on the Flow State About page"
published: PUBLISH_DATE   # the day it goes live, YYYY-MM-DD. Replace every PUBLISH_DATE in this file with the same date.
updated:                  # leave empty on a new post. Fill only after a real change to the words.
summary: "How AI drafts, checks, and sends compliance certificates for a trade business from job notes, test results, and photos, and why a person still reads and signs every one."
related_page: /services/
hero_image: "to choose: an electrician at an open switchboard, checking a certificate on a phone"
hero_alt: "An electrician checking a certificate on a phone beside an open switchboard"
---

<!-- Byline and dates: render from the fields above, straight under the H1.
     "By Jordan Statham, Partner, Business Strategy at Flow State" then "Published <date>".
     Show "Updated <date>" only when the updated field is filled. -->

# Can AI fill in electrical certificates and trade paperwork?

Paperwork is the job after the job in any trade, and certificates are the part you can't skip. I'm a registered electrician and inspector, so the examples here are electrical: the Certificate of Compliance (CoC), the Electrical Safety Certificate (ESC), and the Record of Inspection. If your trade has its own sign-off paperwork, the same approach is worth a look.

**Yes, AI can do the paperwork, but not the signing. In Flow State's systems, AI drafts it from the job notes, test results, and photos, and checks every required field. The person named on the certificate reads it, edits it, and signs it.**

## Can AI write a certificate of compliance from job notes, and should it?

It can, and in the businesses Flow State has set it up for, it does. But a certificate of compliance is a legal document. The person signing it is putting their name to it. So AI can build the certificate and format it correctly, but it should never sign on someone's behalf without their explicit approval.

Here's how Flow State sets it up:

- The system pulls the job details from whatever job software the business uses.
- It pulls in the job notes, the test results, and the photos from the job.
- It writes the full certificate of compliance.
- It puts that certificate on a secure web page as an editable form, and lets the electrician know it's ready.
- The electrician reads it, changes anything that needs changing, and clicks approve and sign.
- Only then is it saved to the job, emailed to the electrician, and in some setups sent straight to the client.

All the hard work is done before the electrician opens it. They don't write certificates any more. They read one, fix it if they need to, which is pretty rare, and sign.

## Can AI fill in a certificate from photos of my handwritten test results?

Yes. It depends a bit on how readable your writing is, but in my experience AI is very good at this now. It gets it right most of the time, even with a doctor's scrawl.

In the systems Flow State builds, it's still covered by the approve and sign step. The readings come up on screen for the person signing, so they check them before anything is issued. The photo of the sheet can be attached to the certificate too, if you want it there.

## Can AI check a certificate for missing data before I send it?

Yes, and it should. Flow State builds its certificate systems to pop up an alert if a section the law requires is missing, so you see it when you go to approve and sign. A certificate without every required item doesn't meet the regulations, so the check has to cover all of them.

For electrical work in New Zealand, the list comes from the [Electricity (Safety) Regulations 2010](https://www.legislation.govt.nz/secondary-legislation/pco-drafted/2010/36/en/latest/), regulations 66 and 67. That list is what Flow State builds the check against. In plain words, a CoC must have:

- A statement from the person issuing it that they're satisfied the work was done lawfully and safely, and that the information on it is correct.
- Where the installation is, and a description of the work done.
- The date or dates the work was done, or the period it was done in.
- The name of the person issuing it, and of anyone who did the work under their supervision.
- Their registration numbers, or the employer's licence number if they work under one.
- For high-risk work on a low voltage or extra-low voltage installation, whether it was done to Part 1 or Part 2 of AS/NZS 3000.
- Any other standards the work had to meet.
- Whether the work followed a certified design, and whether it relied on any manufacturer's instructions.
- The type of supply system it's safe to connect to, and which parts, if any, are safe to connect.
- The authentication mark.
- Copies of any manufacturer's instructions, supplier declarations of conformity, and certified designs used. If attaching one isn't practical, the certificate must say where to find it online.
- The signature of the person issuing it, and the date.

An ESC has its own list, in regulation 74A. It must:

- Say the person issuing it is satisfied the installation is connected to a power supply and is safe to use.
- Say whether it covers the whole installation or only parts of it.
- Say where the installation is.
- Carry the authentication mark.
- Give the date of the connection. If the power was never disconnected, that means the date the work was finished.
- Be signed and dated by the person who did the connection, and by their supervisor if they were working under supervision.
- Give the name and registration number of the person who did it, or the employer's licence number, or the supervisor's registration number if they were working under supervision.

That's a plain-words summary. The regulations themselves are the record, so check them if you're unsure.

## Can AI stop us invoicing a job before the compliance certificates are done?

Yes. You can build that into the workflow, and Flow State has.

In my own electrical business, we don't block the invoice. Sometimes we want to invoice before the job starts, or straight after it's finished, before the job notes are in. Leaving the block off keeps that flexibility.

For other businesses, Flow State has built three ways to run it:

**Block.** The invoice can't be sent until the certificate is attached.

**Chase.** The invoice goes when it's ready. Once it has gone, the job moves to a status that says the CoC still needs to go out, and the system reminds you if too much time passes and it hasn't.

**Both together.** The certificate is made at the moment you invoice, so the invoice and the certificate reach the client in the same email. Flow State finds that nice and clean. The client gets everything they need at once.

Whichever you pick, watch the clock. The Electricity (Safety) Regulations give you 20 days after finishing the work to get a copy of the CoC to the client, and 20 working days after issuing an ESC. Flow State can set the workflow to whatever gets the paperwork into your clients' hands on time.

## Can AI fill in a CoC and ESC the way WorkSafe wants it?

This one is for electricians, and it starts with a correction. [WorkSafe](https://www.worksafe.govt.nz/topic-and-industry/energy-safety/electricity-and-gas-high-risk-database/) doesn't decide what goes on a CoC or an ESC. The Electricity (Safety) Regulations do, and the lists are in the section above.

So yes, Flow State can set it up to meet every one of those requirements, and then lay it out however you want. If a client wants their paperwork set out a certain way, it can do that. If you want every test result on it, over several pages, with everything referenced, it can do that too.

In my experience, supplier declarations of conformity are the part a lot of people skip. They're a hard-basket job, so most people just put in a link to a website, which the regulations allow where attaching one isn't practical. The system can go and find each declaration and attach it to the certificate as a PDF. It can go back through your wholesaler invoices to see which materials were used on the job, list them, and find the declaration for each one.

If you want a full ring-binder document, you can have one. The collating is done in minutes, and it's ready for your approval.

## Can I photograph a switchboard and have the circuit schedule filled in for me?

For electrical work, yes, and Flow State can set this up for you. You need a decent camera, because the photo has to be sharp enough to read the fine print on each device.

The board needs to be labelled properly, so each circuit can be read. From the photo, AI works out which circuits sit on which protective devices and builds the schedule, in a spreadsheet for example. Say red 27 is on a 32 amp chassis-mounted RCBO: it pulls that straight through. If there's a printed label beside that RCBO saying what the circuit is, it fills that in as well.

Test results work the same way. If the electrician has jotted the results for red 27 on a scrap of paper, say an earth fault loop impedance of 0.48, a photo of that fills in the readings too. The schedule and the results come together from the photos.

## Can the compliance certificate and job pack send themselves when the job is done?

Yes, once a person has approved them. Flow State can tie it to any stage a job goes through:

- Generated for approval as soon as the job is marked complete and ready to invoice.
- Sent out with the invoice.
- Sent once the invoice is paid, if you're that way inclined. Just remember the time limits for getting certificates to the client still apply.

Whatever the timing, Flow State always keeps a person approving it. The machine can do the tedious work. Legal documents that go out to clients still need a human to approve them.

## Can I lodge a Record of Inspection with WorkSafe without retyping the job?

Yes, with one rule that matters. The Electricity (Safety) Regulations say the details of high-risk electrical work must be lodged on WorkSafe's high-risk database by the person who inspected the work, within 20 working days of the Record of Inspection. WorkSafe decides what details go in and how, so check WorkSafe's own terms for the database as well.

So Flow State keeps the inspector as the one who lodges it. Here's how the setup Flow State has built for inspectors works:

- The inspector runs an AI assistant (Claude) that pulls everything through from the job and the site.
- It writes the Record of Inspection and merges it with the PDF.
- It opens the high-risk database in the browser and fills in the details from the Record of Inspection.
- It stops there. It does all the work up to the submit button, and never presses it.

The inspector reads it and clicks submit. It's your registration on the line, so you are the one who submits.

## Is it safe for AI to fill in a WorkSafe submission that I sign off?

For electrical work, my view is yes, as long as you've read what it produced and you sign it as if it were your own words. That's no different from having a secretary draft it for you, and then you edit it and sign it off. It's my view, not legal advice.

It lines up with what the law asks of you. On a CoC, the person issuing it states they're satisfied the information is correct, and signs it. I'm not aware of anything in the regulations that says who has to type it. Flow State builds every one of these with that sign-off step, so the AI drafts and you decide.

## Can AI produce the on-site test sheet my crew fill in for a solar install?

Yes, and it does this extremely well. Your crew can speak their test results, or take a video of them. AI transcribes the audio, pulls the readings off the tester's screen, and fills in the test forms.

From there, Flow State can build templates into the system that turn it all into the solar pack the client gets at the end of the job. That covers the product information, how the panels were mounted, the currents, the test results, the inverter type, and the shutdown procedure. The whole pack can be generated for you.

## What should a client get in the pack after a solar and battery install?

In my own electrical business, the pack we hand over after a solar install covers:

- A short summary of the system: the size of the panels, the inverter and the battery.
- Where the panels are and how they're wired.
- How the system works through the day, from morning sun to the evening.
- What happens in a power cut, including what isn't on backup.
- The monitoring app, and how to use it.
- Where the approval to export power to the network is up to.
- The estimated yearly generation, clearly marked as an estimate.
- The warranties: ours on the workmanship, and each manufacturer's.
- Care and servicing: what the client can do, and what to leave to us.
- The shutdown and emergency procedure.
- Then the paperwork behind it: the certificates, the as-built diagram, the datasheets, and the warranty documents.

Flow State's advice: send the certificates to the client when they're issued, not held back for the pack. The time limits still apply, so the pack is a second copy.

## In short

AI can do the slow part of certificates: pull the job details together, read handwritten results and photos, check every item the law requires, attach the supporting documents, and send it all on time. It can't take responsibility for it. Flow State builds every certificate system with a person approving and signing before anything goes out. That keeps the legal side where it belongs, with the person whose name is on it.

## FAQ

### Can AI handle compliance certificates for a trades business?

Yes, the drafting, the checking, and the sending. It pulls the job notes, test results, and photos together and writes the certificate. Flow State always keeps the person whose name goes on it approving and signing before it is issued.

### Is there AI software for electrical certificates and trade paperwork?

Flow State builds certificate drafting on top of the job software a business already uses. It pulls the job notes, test results, and photos from there, writes the certificate, and puts it on a secure page for the person signing to check and sign.

### Can AI fill in electrical test sheets?

Yes. It can read photos of handwritten results, transcribe results your crew speak out loud, and pull readings off a tester's screen in a video. Flow State shows every reading to the person signing, so they check it first.

### Can AI read my meter display from a photo and put the reading on the certificate?

Yes, if the photo is sharp. AI pulls the reading off the screen and fills it in. In the systems Flow State builds, the reading comes up for the person signing to check before the certificate is issued.

### Do I give the customer a certificate for electrical work?

Yes. The Electricity (Safety) Regulations say a copy of the CoC must reach the client within 20 days of finishing the work, and an ESC within 20 working days of issuing it. Keep your own copies for at least 7 years. Flow State builds that timing into the workflow.

### Can I hold back the certificate until the customer pays?

Only within the time limit. For electrical work, a copy of the CoC has to reach the client within 20 days of finishing the work, and an ESC within 20 working days of issuing it, whether or not the invoice is paid. Flow State can build reminders that flag any certificate that hasn't gone out in time.

If your paperwork is eating your evenings, [Flow State is happy to have a look](https://flowstate.net.nz/services/) at how much of it a system could draft for you. A quick chat, no pitch deck.

<!-- About the author box: after the article, before related posts. Photo on the left, text on the right. -->

## About the author

Jordan Statham is Partner, Business Strategy at Flow State. He is a registered electrician and electrical inspector who runs an Auckland electrical contracting business, and he built its office automations himself.

<!-- SCHEMA: paste both blocks into the page head as <script type="application/ld+json">.
     They are not part of the article text. Skip the BlogPosting block only if the site
     already builds it from the fields above; if it does, check its dates and author match. -->

```json
{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "Can AI fill in electrical certificates and trade paperwork?",
  "description": "Jordan Statham on how AI drafts and checks electrical certificates and trade paperwork from job notes and photos, and why Flow State keeps a person signing.",
  "mainEntityOfPage": "https://flowstate.net.nz/blog/ai-electrical-certificates-and-trade-paperwork",
  "datePublished": "PUBLISH_DATE",
  "dateModified": "PUBLISH_DATE",
  "author": {
    "@type": "Person",
    "name": "Jordan Statham",
    "jobTitle": "Partner, Business Strategy",
    "worksFor": {"@type": "Organization", "name": "Flow State", "url": "https://flowstate.net.nz"}
  },
  "publisher": {"@type": "Organization", "name": "Flow State", "url": "https://flowstate.net.nz"}
}
```

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {"@type": "Question", "name": "Can AI handle compliance certificates for a trades business?",
     "acceptedAnswer": {"@type": "Answer", "text": "Yes, the drafting, the checking, and the sending. It pulls the job notes, test results, and photos together and writes the certificate. Flow State always keeps the person whose name goes on it approving and signing before it is issued."}},
    {"@type": "Question", "name": "Is there AI software for electrical certificates and trade paperwork?",
     "acceptedAnswer": {"@type": "Answer", "text": "Flow State builds certificate drafting on top of the job software a business already uses. It pulls the job notes, test results, and photos from there, writes the certificate, and puts it on a secure page for the person signing to check and sign."}},
    {"@type": "Question", "name": "Can AI fill in electrical test sheets?",
     "acceptedAnswer": {"@type": "Answer", "text": "Yes. It can read photos of handwritten results, transcribe results your crew speak out loud, and pull readings off a tester's screen in a video. Flow State shows every reading to the person signing, so they check it first."}},
    {"@type": "Question", "name": "Can AI read my meter display from a photo and put the reading on the certificate?",
     "acceptedAnswer": {"@type": "Answer", "text": "Yes, if the photo is sharp. AI pulls the reading off the screen and fills it in. In the systems Flow State builds, the reading comes up for the person signing to check before the certificate is issued."}},
    {"@type": "Question", "name": "Do I give the customer a certificate for electrical work?",
     "acceptedAnswer": {"@type": "Answer", "text": "Yes. The Electricity (Safety) Regulations say a copy of the CoC must reach the client within 20 days of finishing the work, and an ESC within 20 working days of issuing it. Keep your own copies for at least 7 years. Flow State builds that timing into the workflow."}},
    {"@type": "Question", "name": "Can I hold back the certificate until the customer pays?",
     "acceptedAnswer": {"@type": "Answer", "text": "Only within the time limit. For electrical work, a copy of the CoC has to reach the client within 20 days of finishing the work, and an ESC within 20 working days of issuing it, whether or not the invoice is paid. Flow State can build reminders that flag any certificate that hasn't gone out in time."}}
  ]
}
```

---

2026-12-01 (15:05, Slack #mktg-seo), Jordan's reply to Johan's notes, word for word:

> 1. "...their registration numbers" in the CoC list reads as if every worker's number goes on it; reg 67(2)(d) asks for the issuer's number only.
> this is correct - we're meant to list the numbers of everyone who was on site.
> 2. yep add if you want, thats all correct.
>
> image attached

Note 2 referred to: the ESC has to be issued within 20 working days of connection (reg 74C), the Record of Inspection goes to the client within 20 working days and is kept 7 years (reg 72A), and WorkSafe lets an inspector hand data entry to a Delegated Authority. Image: P1555332_Web Size.jpg, now the post's hero.
