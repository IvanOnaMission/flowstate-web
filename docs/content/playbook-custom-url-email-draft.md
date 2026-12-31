---
title: Playbook delivery email, personal plan link (draft)
purpose: Paste-ready Kit email that sends a /playbook-free/ lead their personal plan URL and the bonus playbook
read_when: setting up the playbook delivery email in Kit, editing the /playbook-free/ funnel
updated: 2026-12-31
status: draft, not set up in Kit, nothing sent
owner: Johan
---

Ivan pastes this into Kit. Nothing here has been sent.

It replaces the links in email 1 of `docs/content/workbook-email-sequence-draft.md`. Emails 2 to 5 of that sequence are unchanged. The personal page is built when someone finishes the quiz on `/playbook-free/`. The code writes the URL onto the subscriber as the custom field `custom_plan_url` (Kit label: Custom plan URL). If that field does not exist yet, the first finished quiz creates it.

The field is filled when the quiz is finished, not when they only leave an email. If the automation sends the moment they subscribe, the field can still be empty. Give the email a few minutes, or rely on the fallback below: it sends them to the playbook intro, not to the sample plan.

Merge fields are Kit's. `{{ subscriber.first_name }}` and `{{ subscriber.custom_plan_url }}`. The call link is `https://calendly.com/ivan-flowstate/30min`. No price.

## Email: your plan and the bonus

**Subject:** Your plan, and the playbook
**Preview text:** Where I'd start with your admin, and a bonus on the leads you already have.

Hi {{ subscriber.first_name }},

Your plan is built from the answers you just gave. It says where I'd focus your time first:

{% if subscriber.custom_plan_url != blank %}
{{ subscriber.custom_plan_url }}
{% else %}
Your plan link isn't in this email yet. Start the playbook here, and reply if you want me to send the plan:
https://flowstate.net.nz/playbook/intro/
{% endif %}

The workbook is included. There are prompts and templates you can use.

Open it here:
https://flowstate.net.nz/playbook/

Or download the PDF:
https://flowstate.net.nz/playbook/Flowstate-AI-Setup-Workbook.pdf

One prompt to try once your job software is connected: ask it to reverse-engineer how you quote from your past quotes, then fill in the blanks. It's on your plan page, and on the bonus.

And a separate bonus, Getting More Customers From the Same Lead Volume. Same enquiries, a better run from the first reply through to the review:
https://flowstate.net.nz/playbook/more-customers/

If you want this set up in your business, book a free 30-minute call. We'll look at the one job that's eating your week:
https://calendly.com/ivan-flowstate/30min

Cheers,
Ivan
Flow State

## What the code does

- **Set this up first:** a Netlify environment variable `PLAN_LINK_SECRET`, a random string of at least 32 characters, available to functions. It makes each plan's address impossible to work out from an email. Without it no plan is stored and no link reaches Kit. Changing it later gives new quizzes new addresses; links already emailed keep working.
- Quiz completion stores the plan and sets `custom_plan_url` to `https://flowstate.net.nz/plan/<slug>/`.
- A work email is checked for a company name and a logo on that same site. Gmail, Xtra, Outlook and the other free inboxes are skipped. If no clean logo is found, the page shows their name and leaves the logo slot out.
- The thank-you screen on `/playbook-free/` links to `/plan/yours/`, a copy kept on that phone only. The emailed link is the one to keep. On a preview deploy the form is not sent, so the sample is `https://<preview>/plan/demo/` and a finished quiz on that preview opens the plan on that phone only.
- The plan lookup returns the name, company, trade and quiz answers the page shows. It never returns the email or the turnover.
- The bonus page is `/playbook/more-customers/`. It is noindex, and it is not in the nav, the sitemap or the lesson list.
