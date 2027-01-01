---
title: Listing copy for Bing Places, NZBN, Apple Business Connect and Yellow NZ
purpose: Paste-ready fields for the four free listings Johan picked from the December listings research, using the same facts as the Google profile
read_when: creating or editing the Bing Places, NZBN, Apple Business Connect or Yellow NZ listing
updated: 2027-01-01
audience: [Johan, agents]
status: draft
stability: changing
owner: Johan
supersedes: none
---

Johan picked the top four from `docs/research/business-listings-2026-12.md` on 2026-12-10. Johan signs in and pastes; nothing here has been submitted. Every fact comes from `docs/content/profile-copy-google-linkedin.md` (the Google profile copy), so all listings tell one story. The rules of that doc apply here too: "Flow State", two words; no prices, percentages, "$" or "%"; no street address; no founding year.

## Shared fields (all four)

| field | value | source |
|---|---|---|
| Name | Flow State | D43 |
| Phone | 027 200 6121 | Google profile, D28 item 1 |
| Website | see the Links table below (one UTM link per listing) | audit item 15, D22 |
| Email (only if a field asks) | ivan@flowstate.net.nz | `src/lib/site.ts` |
| Address | none: service-area business, hide or leave blank. If a listing demands a street address, stop and tell Ivan | D28 |
| Service area | New Zealand (Auckland as the base city if a city is required) | D28 |
| Hours | Open 24 hours, 7 days | D28 |
| Category | closest match to "Automation company"; second choice "Software company" or "Business management consultant". If none fits, "IT services" or "Computer consultant" | Google categories, item 4 |
| Logo | `public/assets/makeover/flowstate-logo.svg` circle mark on ink `#06283d`, 720 × 720, as on Google | Photos table |
| Cover photo | `public/assets/real/hero-home_01_16x10.jpg` cropped to the listing's size | Photos table |
| Founded or opening date | leave blank | item 10 |

## Links (UTM tags)

| listing | website field |
|---|---|
| Bing Places | `https://flowstate.net.nz/?utm_source=bing&utm_medium=organic&utm_campaign=bing-places` |
| NZBN | `https://flowstate.net.nz/` (government register: plain URL) |
| Apple Business Connect | `https://flowstate.net.nz/?utm_source=apple&utm_medium=organic&utm_campaign=apple-maps` |
| Yellow NZ | `https://flowstate.net.nz/?utm_source=yellow&utm_medium=referral&utm_campaign=yellow-listing` |

## Descriptions

**Long (up to 750 characters):** paste the Google "Business description" from `docs/content/profile-copy-google-linkedin.md` unchanged, so every listing matches Google.

**Short (for fields of about 300 characters or less; 274 characters):**
```
Flow State is an Auckland company that builds AI automation for New Zealand trade businesses, electricians first. AI drafts quotes, invoices, enquiry replies and quote follow-ups in your own voice, and you approve them. Runs on Xero, Fergus, Simpro and the software you use.
```

**One line (tagline or "about" headline):**
```
AI automation for New Zealand trade businesses
```

Sources: entity sentence (D23); trades D05; drafting D25(c), (e), (g); approval D25(a); tools Q10 to Q12 with D14.

## 1. Bing Places for Business

1. Johan signs in at bingplaces.com with a Microsoft account.
2. Choose **Import from Google Business Profile** (the profile is verified, so Bing can usually skip its own verification). Sign in to Google when asked; Johan does this himself.
3. After import, check each field against the Shared fields table: name "Flow State" (two words), no address shown, service area New Zealand, hours 24/7, website with the Bing UTM link.
4. If import fails: create the listing by hand with the Shared fields, mark it a service-area business, and verify by phone (027 200 6121).
5. Log it in `docs/listings/third-party-outreach-2026-12.md` with the listing URL once Bing shows it.

## 2. NZBN (MyNZBN)

1. Johan signs in to MyNZBN (RealMe) and opens NZBN 9429053542113.
2. Check what the public record shows. Set or confirm:
   - Trading name: **Flow State**
   - Website: `https://flowstate.net.nz/`
   - Phone: 027 200 6121
   - Industry classification: the closest code to IT consulting or software services (pick from the NZBN list; don't guess a code here)
3. Leave any physical or postal address as it is; don't add a new public one.
4. Only use the free fields; don't buy extra Organisation Parts.
5. Log it, with which fields are public.

## 3. Apple Business Connect

1. Johan signs in at businessconnect.apple.com with an Apple Account.
2. Add a business: name "Flow State", category from the Shared fields, website with the Apple UTM link, phone, hours.
3. Location: choose the option for a business without a physical location or a service area. **Stop if it requires a street address** and note that in the log (the research couldn't confirm NZ support for service-area businesses).
4. Verification: Apple usually phones the business number or asks for a document. Johan or Ivan answers.
5. Add the logo and cover photo, and the short description if a field allows one.
6. Log it.

## 4. Yellow NZ

1. Search yellow.co.nz for "Flow State" first. The existing "Flow State NZ" listing (Kerikeri, mushrooms) is a different business: don't claim or edit it.
2. Don't create a new listing. Two of ours already exist (seen 1 January 2027: same phone, same website, 8A Rowe Street on both). Johan signs in, claims https://www.yellow.co.nz/auckland/bpp/flow-state-583807697, fills it from the Shared fields, the short description and the Yellow UTM link, and asks Yellow to remove the other one.
3. Free base profile only: decline Premium, ads and any trial (budget is Ivan's to decide).
4. If Yellow asks for a street address to publish, choose "don't show address" or stop and log it.
5. Log it.

## After all four

- Add one line to `docs/status.md` with which listings went live.
- Recheck in the January sweep that each listing shows the name "Flow State", the right website and no address.
