---
name: new-site
description: Build a client-specific website from a business name + Google Maps link. Verify the business has no website, collect its Google profile and photos, pick an industry preset, write ONE config file, process photos, validate, phone-overflow test, self-critique the design, deploy, and return the link. No engine code changes.
---

# New site: business name + Maps link → live demo link

> Public version of the production runbook. Private paths, links and contact details are removed.

site-engine = one Next.js app; every site is `sites/<slug>/site.config.ts` + `sites/<slug>/photos/`, served at `/<slug>`.
**Never edit engine code for one client.** Everything is the config (contract: `engine/schema.ts`).

Do the steps in order. Several businesses: repeat steps 1–5 per business, then 6–9 once.

## 0. Start of session
- Read the house rules file first; it wins over this one.
- Collecting a Google profile needs the browser (Claude in Chrome). No browser → step 2b fallback.
- Lead generation: read the contacted log first. **Never contact a business twice.**
- Slug: short, lowercase-with-dashes.

## 1. Check they really have NO website
An empty "website" field on Maps is not proof (a demo once went to a business that already had a site).
1. Search the business name + town; open any unfamiliar domain and confirm it is the same business in the same town.
2. Check the bios of their Facebook / Instagram / booking-platform pages for a website.
3. Real site found → stop for that business and log `Skipped <date>: already has a website (<url>)`.
4. CAPTCHA or robot check → **stop and hand it to the human. Never solve or bypass it.**

## 2. Collect the Google profile + photos
**2a. With the browser:** run the collector script on the place page (not awaited; it outlives a tool timeout) and save
`.leads/<slug>.json`. Generate a numbered contact sheet of every photo and **look at it**. Choose 12–20 photos: the work, the
interior, the signage/logo. Skip children's faces, flyers and random shots.

**2b. Fallback (no browser):** ask the human for address, phone, hours, rating, 4–6 reviews and 10+ photos.
If they can't, stop and report exactly what's needed. **Never invent facts, reviews or photos, and never use stock photos for a real business.**

## 3. Scaffold + photos
```bash
npm run new <slug> <preset>   # config with every required field + TODO markers
npm run photos <slug>         # AVIF/WebP + blur placeholders + manifest (never upscales); run in background
```
Preset = the industry (`salon barber nails lashbrow tattoo pilates physio pets carwash restaurant generic`). Between two
that fit, pick the one whose hero suits the photos: sharp landscape ≥1600px → full-bleed/panorama; otherwise split, centred,
framed or collage.

## 4. Design from THEIR photos, never generic
1. Montage the logo, signage and interior, then read off: **palette** (sample real pixels), **display font** (closest match to
   their lettering), **signature ornament** (echo something in the photos) and **treatment** (duotone/mono to unify poor phone
   photos; none/warm when colour *is* the work).
2. Write the `// Design source:` comment naming the photo behind each choice. The build fails without it.
3. Hero = the work or the space, never a tight close-up of a client's face.
4. Must differ from every existing site on the same preset (layout + palette + fonts together, not just colours).

## 5. Write the config
- **Facts only:** name, address, phone, hours, rating exactly as on Google.
- **Reviews:** real ones, first name + initial, shortened but never reworded.
- **Prices:** read real price lists from their photos where they exist; otherwise placeholders, labelled as such.
- **FAQ / stats** may only restate facts already in the config. No invented numbers.
- Alt text for every photo. A `booking` block for appointment businesses.

## 6. Validate, build, test: all must pass
```bash
npm run validate <slug>        # schema, contrast, photo-vs-slot size, alt text, design-source comment
npx tsc --noEmit
npm run build
WIDTHS=320,390,768,1024 npm run check:mobile <slug>   # every line must say OK
npm run shots <slug>           # desktop + phone screenshots for review
```
- Photo too small for its slot → different photo or layout. **Never upscale.**
- Clipped heading → lower the heading scale or shorten the line.
- The hero must look finished with and without WebGL (`?3d=0` and `?3d=1`).

## 7. Design critique: required
Look at every screenshot, then critique in writing:
1. Does it look template-like, or made for this business only?
2. Are palette, type and signature traceable to their photos?
3. Is it clearly different from the other sites on the same preset?
4. Hierarchy, legibility, contrast, crops, no face close-up in the hero.
5. Phone: first screen shows headline + main button; nothing overflows.
Fix everything **in the config**, re-run step 6, critique again until it passes. If a fix seems to need engine code, don't
patch the engine for one client; pick another option and report what was missing.

## 8. Deploy
Commit `sites/<slug>/` + `public/sites/<slug>/`, push `main` → Vercel deploys. When the URL returns 200, re-run the mobile check
against production and seed the demo booking diary.

## 9. Return the link
Reply with the live link, preset + design source in one line, what is placeholder, and anything unverified. Close the browser tabs
you opened. Outreach is a separate step and **needs the human's approval of the wording.**
