---
name: demo-batch
description: Run a batch of free demo websites for the next ~5 uncontacted leads. Gate each lead, build each with the new-site runbook, deploy once, draft one message per business for human approval, send, verify and record who was contacted.
---

# Demo batch: leads → demo sites → approved messages

> Public version of the production runbook. Private paths, doc IDs and real phone numbers are removed.

The human says "start a new batch" and nothing else. **Don't ask what to do; do the steps in order.** Only stop where a step
says so (CAPTCHA, no browser, message approval).

One batch = the next **5** leads. Every site is built with `skills/new-site/SKILL.md`; read it first, this skill wraps it.

## 0. Start of session
1. Read the house rules (they win over this file).
2. Read the **contacted log**. Never build for, or contact, a business already on it.
3. Read the leads doc. Next leads = the first entries with no "Sent" / "Demo ready" / "Skipped" line.
4. Say in one line which leads you're taking, then start.

## 0b. Gate: only leads we can actually reach (BEFORE building anything)
For each candidate:
1. Get its number from the Google profile (or their price list, sign or social bio). **No number → skip.**
2. Open a WhatsApp chat for that number (no message) and read the chat header:
   - number invalid / not on WhatsApp → **skip**;
   - the header names a **different business** → **skip**, even if it shares the address;
   - otherwise → take the lead.
3. Log skipped leads with the reason, and take the next one so the batch still has 5 buildable leads.
- No browser available → the gate can't be checked: say so and stop. Never build unverified leads.

## 0c. Leads ran out → find new ones
Only businesses with money: **≥30 Google reviews**, highest first. Prefer trades whose customers search and phone (plumbers,
electricians, panel beaters, pest control) over businesses already on a booking platform. Search in the human's real browser,
pace the searches through the day, and **stop at Google's robot check, never solve or bypass it.** Add keepers to the leads doc
with number (gate checked), photo count, rating and "no website".

## 1. Build each lead (new-site steps 1–7)
- Fewer than 4 usable work photos → **defer** (can come back later) and take the next lead.
- Already has a website → **skip**, log it, take the next lead.
- No two sites in a batch may share a look: vary preset options, fonts, hero layout and signature.
- Max 2 businesses per browser batch (larger ones time out).

## 2. Deploy the batch once
Validate + build + mobile check for every slug → commit → push → when each URL returns 200, re-check on production and seed
the demo diaries. Add the batch to the sites table.

## 3. Messages: the human approves the wording first
One draft per business (owner's first name if a review names them, else "<Business> team"). Framed as a favour: a site made
from their own Google photos, with online booking. **No prices in the first message**; money comes up after they reply.

**Stop here: show the live links and drafts, and wait for a yes.**

## 4. Send (after approval), and verify every send
- WhatsApp Web lazy-loads history: wait until the message count stops changing before deciding whether a chat is new.
  Only follow up chats with just our first message and no reply.
- Confirm the chat header shows the right number and the draft is in the box, send, then confirm the link appears in the
  conversation (outside the draft box). One business at a time; report each.
- **Screenshots go through the helper script, every time.** A chat's only file input is WhatsApp's *sticker maker*, so an
  image dropped there is sent as a sticker (this happened 5 times before the rule existed). The helper labels the correct
  upload target and throws unless a photo preview with a caption box is open and the caption matches.
- Phone session without the PC browser → don't send; put tap-to-send links in the leads doc instead.

## 5. Record: the system must always know who was contacted
- Leads doc: under each business, `Sent <date> (WhatsApp): demo <link>` (or "Demo ready, not sent").
- Contacted log: one row per business (date, business, demo link, channel, status). Update "next batch starts at".
- Close the tabs you opened.

## Finish
Reply with: each business → live link → sent / awaiting approval / skipped (and why), plus anything placeholder or unverified.
