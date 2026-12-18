# ai-site-agent

AI agents that turn a local business's Google profile into a live, on-brand website with online booking, and then draft the outreach message, with a human approving anything that goes out.

I built this for **Botha Digital**, my web side business in Johannesburg. It has produced 100+ demo sites for salons, barbers, car washes, trades and venues.

**Live portfolio:** https://botha-digital.vercel.app · **Example site:** https://bothadigital.vercel.app/juniper-hair

> This is a public showcase. The production repo stays private because it holds client sites, lead lists and deployment
> config. What's here: the agent instructions (skills), the config contract the agents write against, and one example
> site built on a fictional business.

**How it was built:** I designed the system (the workflow, the config contract, the checks and the guardrails) and wrote the agent skills. The Next.js/TypeScript engine itself was written by AI coding agents (Claude Code) under my direction and review. My own hand-written code is HTML, CSS and JavaScript.

---

## How it works

```
 business name + Google Maps link
            │
            ▼
 ┌──────────────────────┐   Claude Code + Claude in Chrome (real browser, tool calling)
 │  new-site agent      │   1. verify the business really has no website
 │  (skills/new-site)   │   2. collect profile, reviews, hours, photos
 └─────────┬────────────┘   3. design from THEIR photos (palette, fonts, signature)
           │                4. write ONE typed config file, no engine code
           ▼                5. validate · build · phone-overflow test · screenshots
 ┌──────────────────────┐   6. self-critique the design and fix, repeat until it passes
 │  site-engine         │
 │  Next.js + zod       │──►  deploy (git push → Vercel) → live link
 └─────────┬────────────┘
           ▼
 ┌──────────────────────┐   wraps new-site for 5 leads at a time:
 │  demo-batch agent    │   gates leads first (verified WhatsApp, no existing site)
 │  (skills/demo-batch) │   drafts one message per business → STOPS for human approval
 └──────────────────────┘   sends, verifies each send, records who was contacted
```

**One Next.js app serves every site.** A new client is one `site.config.ts` plus photos. The agent never edits engine code for one client; if something new is needed, it becomes a config option every site can use.

## What makes the agents reliable

The interesting part is not generating a page, it's making the agent **safe to run over and over**:

- **Typed contract, hard validation.** Agents write against a zod schema ([`engine/schema.ts`](engine/schema.ts)). `npm run validate` checks the schema, colour contrast, photo size per slot, alt text, and a required `// Design source:` comment naming the photo behind every design choice. The build fails without it.
- **Gates before work.** Leads that fail a check (no verified WhatsApp number, already has a website, too few usable photos) are skipped or deferred *before* anything is built, and the reason is logged.
- **Facts only.** Real reviews (shortened, never reworded), real hours and prices. No invented stats, no stock photos for real businesses. Placeholders are labelled on the page.
- **Verify, don't assume.** Every site is tested for overflow at 320/390/768/1024 px, screenshots are reviewed, and the deployed URL is checked again after deploy.
- **Human in the loop.** The agent drafts outreach, then stops until I approve the wording. It never contacts a business twice (it checks a contacted log first).
- **Lessons written back into the skill.** When something went wrong (a screenshot was sent as a WhatsApp *sticker*, because a chat's only file input is the sticker maker), the fix became a rule plus a helper script, so it can't happen again.
- **Stops at robot checks.** CAPTCHAs and rate-limit pages are handed to a human, never bypassed.

## Project stack

Next.js 16 · React 19 · TypeScript · zod · Tailwind 4 · three.js (optional WebGL hero, lazy-loaded) · libSQL/Turso (bookings + staff diary) · sharp (AVIF/WebP pipeline) · Vercel · Claude Code skills + Claude in Chrome · MCP connectors

## In this repo

| Path | What |
|---|---|
| [`skills/new-site/SKILL.md`](skills/new-site/SKILL.md) | Agent runbook: business → live site |
| [`skills/demo-batch/SKILL.md`](skills/demo-batch/SKILL.md) | Agent runbook: next 5 leads → sites → approved messages |
| [`engine/schema.ts`](engine/schema.ts) | The config contract every site (and agent) writes against |
| [`examples/juniper-hair/site.config.ts`](examples/juniper-hair/site.config.ts) | A complete site config (fictional salon) |

## About me

Christiaan Botha, Johannesburg. Former aviation software developer (document automation and a staff timesheet system) and computer science teacher. I build with AI agents every day.

📫 cpbotha06@gmail.com
