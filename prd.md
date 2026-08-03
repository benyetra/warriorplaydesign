# Warrior Play Design Product Requirements Document

**Version:** 1.2  
**Date:** August 3, 2026  
**Owner:** Peter Gumas (service operator)  
**Document purpose:** Define the requirements for a low-cost marketing website that showcases football playbook animation work and converts coaches into paid side-project leads.  
**Canonical domain:** [warriorplaydesign.com](https://warriorplaydesign.com) (registered on GoDaddy)

## Product overview

### Product summary

Warrior Play Design is a personal-brand marketing site for Peter Gumas’s football playbook animation service. Peter already produces short animated clips that visualize offensive and defensive concepts (for example, “16 Knife vs 6 Front” and “Wall vs 5”). The site’s job is to present that work clearly, build trust with coaches, and make it easy for potential clients to request custom animations.

The product is intentionally small: a static, mobile-first website with an embedded YouTube portfolio and a contact form. Video delivery uses Peter’s existing public YouTube channel (where he already posts play animations) so the business avoids streaming and bandwidth costs. The site lives at warriorplaydesign.com: domain on GoDaddy, DNS and hosting on Cloudflare Pages. Pricing is shown as per-play rates with discounts for batch orders; checkout still happens offline after inquiry. There is no client login, no in-site payment processing, and no content-management admin in version 1.

### Problem statement

Coaches and coordinators need clear visual explanations of play concepts for install meetings, player education, and staff alignment. Custom animation is hard to find, and Peter currently has no simple public place to show samples and collect inquiries. Without a portfolio site, referrals stay informal and growth is limited.

### Product principles

- Portfolio-first: the animations are the product; the UI must not compete with them.
- Lowest practical operating cost: prefer free tiers and static hosting.
- Fast to update: new work ships by uploading to YouTube and adjusting a lightweight content list.
- Lead-focused: every visit should make requesting work obvious and low-friction.

## Goals

### Business goals

- Give Peter a credible public presence for Warrior Play Design so coaches can evaluate his work without a personal message thread.
- Generate qualified inquiry leads (name, email, role/team context, project needs) that Peter can follow up on for paid animation work.
- Keep ongoing site costs near zero (target under $5–10 per month including domain amortization; ideally free hosting plus warriorplaydesign.com only).
- Reuse Peter’s existing YouTube channel as discovery marketing and free CDN for embeds.
- Make pricing transparent: publish per-play pricing and call out batch discounts so coaches can self-qualify before contacting.

### User goals

- Coaches can watch sample play animations quickly on phone or desktop.
- Coaches can understand what the service includes (custom play visuals, typical format, who it is for) and what files they need to provide per play.
- Coaches can see per-play pricing and that batches cost less per play before they inquire.
- Coaches can request work in under two minutes without creating an account.
- Peter can add new portfolio pieces primarily through YouTube, with minimal site redeploys.

### Non-goals

- User accounts, authentication, or client portals.
- Online payments, cart checkout, invoicing automation, or booking calendars in v1 (quotes and payment happen offline after inquiry).
- A full CMS or admin dashboard for editing pages.
- Live play-drawing tools, interactive diagram editors, or downloadable playbook software.
- Native mobile apps.
- Creating a brand-new YouTube channel for launch (use Peter’s existing channel that already hosts these animations).
- Private/unlisted-only video workflows as the primary delivery method (public uploads on his existing channel for free hosting and SEO).
- Hosting large video files on Cloudflare R2, Cloudflare Stream, or GoDaddy web hosting in v1.

## User personas

### Head coach / coordinator (primary buyer)

- High school or college coach, often offensive or defensive coordinator.
- Needs clear visuals for install, staff meetings, or player learning.
- Browses on mobile between practices; expects video to play without friction.
- Decides based on sample quality, turnaround expectations, clear per-play pricing, and ease of contact.
- Limited budget; evaluating whether custom animation (and batch discounts) are worth side-project spend.

### Position coach / graduate assistant (influencer)

- Finds the site via a shared link or YouTube.
- Watches several samples and forwards the contact page to a coordinator.
- Cares about concept clarity and whether the style matches their system terminology.

### Peter Gumas (site operator)

- Creates and exports play animations (currently HEVC `.mov` samples around 720p and 50–80 seconds, often silent).
- Uploads finished work to his existing YouTube channel (already used for play animations).
- Responds to inquiry emails manually.
- Needs a site that stays cheap and does not require weekly technical maintenance.

### Role-based access

Version 1 has no authenticated roles. All visitors see the same public marketing site. Peter manages content outside the app (YouTube Studio + site config/redeploy). Form submissions are delivered to Peter’s inbox via a third-party form endpoint.

## Functional requirements

### Priority key

- P0: Required for MVP launch
- P1: Strongly desired soon after launch
- P2: Later enhancement

### Marketing and branding

| ID | Requirement | Priority |
| --- | --- | --- |
| FR-001 | Display the Warrior Play Design brand as the primary first-viewport identity (not only in nav). | P0 |
| FR-002 | Include a short supporting line that states the offer: custom football playbook animation for coaches. | P0 |
| FR-003 | Provide a primary call to action that scrolls or navigates to the contact form. | P0 |
| FR-004 | Provide a secondary call to action that scrolls or navigates to the portfolio/work section. | P0 |
| FR-005 | Include a concise About / Service section describing deliverables, who it is for, that work is custom, and what clients must provide per play. | P0 |
| FR-006 | Link to Peter’s existing public YouTube channel (where play animations are already posted) from the site footer and/or portfolio section. | P0 |
| FR-007 | Include a Pricing section that states pricing is per play and that batch orders receive a per-play discount. | P0 |
| FR-008 | Show at least one concrete per-play price (or price range) and a clear statement that larger batches cost less per play; exact dollar amounts are configurable in content and confirmed by Peter before launch. | P0 |
| FR-009 | Pricing CTA points to Contact so coaches can request a quote for a single play or a discounted batch. | P0 |
| FR-009a | Clearly state client intake materials required for each play: one `.mp4` clip and one play-diagram image (`.jpeg`/`.jpg` or `.png`). | P0 |
| FR-009b | Clarify that large source files are not uploaded through the contact form; after inquiry, Peter coordinates file transfer offline (e.g., email, Drive, Dropbox). | P0 |

### Portfolio and video

| ID | Requirement | Priority |
| --- | --- | --- |
| FR-010 | Show a gallery of portfolio items, each with title, short description, optional tags (offense/defense, concept type), and an embedded YouTube player. | P0 |
| FR-011 | Support at least the initial sample concepts as portfolio entries from videos already on (or newly uploaded to) Peter’s existing YouTube channel (e.g., “16 Knife vs 6 Front”, “Wall vs 5”). | P0 |
| FR-012 | Embed videos using standard YouTube iframe embeds (privacy-enhanced `youtube-nocookie.com` preferred). | P0 |
| FR-013 | Ensure portfolio works on mobile: readable titles, tap-friendly play controls, no horizontal overflow. | P0 |
| FR-014 | Allow portfolio content to be defined in a simple structured content file (e.g., JSON/YAML/TS module) so adding a video is primarily “upload to YouTube + add ID and metadata.” | P0 |
| FR-015 | Show empty/error-safe UI if an embed fails to load (title and description still visible; message to watch on YouTube). | P1 |
| FR-016 | Optional filter chips for Offense / Defense / Special teams once there are enough samples. | P2 |
| FR-017 | Optional featured/hero video distinct from the gallery grid. | P1 |

### Contact and lead capture

| ID | Requirement | Priority |
| --- | --- | --- |
| FR-020 | Provide a contact form with fields: name, email, organization/team (optional), role (optional), approximate number of plays needed (optional; helps batch quoting), message/project needs (required), and how they heard about Warrior Play Design (optional). | P0 |
| FR-021 | Validate required fields client-side before submit; show clear inline errors. | P0 |
| FR-022 | Submit leads through Web3Forms (free tier) to Peter’s email; no custom backend database. | P0 |
| FR-023 | Show a success state after submit confirming the message was sent and setting reply-time expectation (e.g., within 2 business days). | P0 |
| FR-024 | Show a recoverable error state if submission fails, with a mailto fallback address. | P0 |
| FR-025 | Include a visible email link as an alternate contact path. | P0 |
| FR-026 | Do not require account creation or CAPTCHA that blocks legitimate coaches; use Web3Forms bot protection / honeypot if available. | P0 |
| FR-027 | Store no lead data on the Warrior Play Design servers (static hosting only). | P0 |

### Site structure, SEO, and trust

| ID | Requirement | Priority |
| --- | --- | --- |
| FR-030 | Ship as a single-page site with clear sections (Home/Hero, Work, Pricing, About/Service, Contact) or an equivalent 2–3 page structure with the same content. Preferred MVP: single page for simplicity. | P0 |
| FR-031 | Set page title, meta description, and Open Graph / Twitter card tags for sharing. | P0 |
| FR-032 | Provide a favicon and basic brand social share image. | P0 |
| FR-033 | Include a short privacy notice near the form explaining that submissions are used only to respond to inquiries. | P0 |
| FR-034 | Include footer with brand name, YouTube link, email, and year. | P0 |
| FR-035 | Add a simple testimonials section once 1–2 coaches provide quotes. | P1 |
| FR-036 | Add a lightweight “What you get” / process steps section (inquire → send `.mp4` + diagram per play → quote → animate → deliver). | P1 |
| FR-037 | Pricing copy must not imply instant checkout; language should frame rates as starting guidance with final quote via contact (especially for batch scope). | P0 |

### Performance, accessibility, and quality

| ID | Requirement | Priority |
| --- | --- | --- |
| FR-040 | Target strong mobile Lighthouse performance for a static marketing page; defer non-critical YouTube iframe work where practical (facade/poster click-to-load acceptable). | P0 |
| FR-041 | All interactive controls must be keyboard accessible; form labels must be associated with inputs. | P0 |
| FR-042 | Respect `prefers-reduced-motion` for decorative motion. | P1 |
| FR-043 | Provide meaningful accessible names for embed iframes (include play title). | P0 |
| FR-044 | Site must remain usable if third-party YouTube scripts are blocked (titles, descriptions, channel link, and contact form still work). | P0 |

## User experience

### Entry points

- Direct visit to [warriorplaydesign.com](https://warriorplaydesign.com) (GoDaddy-registered domain served via Cloudflare).
- Shared link from Peter (text, email, social).
- Peter’s existing YouTube channel / video referral into the site.
- Search discovery for playbook animation / football play animation once SEO basics are in place.

### Core experience

1. Landing: visitor sees Warrior Play Design as the dominant brand signal, one short offer line, and CTAs for Work and Contact.
2. Work: visitor scrolls a video-first portfolio (embeds from Peter’s existing YouTube uploads), plays samples, and understands style/quality.
3. Pricing: visitor sees per-play pricing and that batches are discounted per play, then can jump to Contact for a quote.
4. About/Service: visitor learns what custom work looks like, that this is a side service for coaches, and that each play needs an `.mp4` plus a JPEG/PNG diagram from the client.
5. Contact: visitor submits a short form (optionally noting how many plays); Peter receives an email and replies offline.

### Information architecture (MVP)

Single page recommended:

1. Hero (brand + offer + CTAs)
2. Work / portfolio
3. Pricing (per play + batch discounts)
4. About / service
5. Contact
6. Footer

Optional later split: `/` (home), `/work`, `/contact` if content grows.

### UI / UX highlights

- Brand first in the opening viewport; do not bury the name in a thin nav-only treatment.
- One composition on first paint: brand, one headline, one supporting sentence, CTA group, and a dominant football/animation visual (full-bleed or strong visual plane). Avoid first-viewport clutter (stats, schedules, promo chips).
- Portfolio is video-led. Prefer a clean list or simple grid of players with titles; avoid decorative card chrome that does not aid scanning.
- Keep motion intentional and limited (e.g., subtle hero entrance, scroll reveal for sections); do not add noisy animation that fights the play videos.
- Visual direction should feel athletic and sharp (field greens, chalk/whiteboard contrast, strong typography). Avoid generic purple-gradient SaaS aesthetics and default system font stacks.
- Contact form should feel short: required fields only where necessary; optional team/role/play-count fields labeled clearly.
- Pricing section should be scannable: one per-play figure (or range), one batch-discount callout, one CTA to inquire—no pricing tables overloaded with package SKUs.

### Advanced features (post-MVP)

- Click-to-load YouTube facades for faster first paint.
- Offense/defense filters.
- Testimonials and refined batch-tier examples (e.g., published discount bands once Peter finalizes numbers).
- Project brief checklist download or copyable intake questions.

## Narrative

A high school offensive coordinator is installing a new tag concept and wants a short animation his staff and players can watch before practice. He opens warriorplaydesign.com on his phone, watches two sample plays embedded from Peter’s YouTube channel, checks the per-play price and sees that ordering several plays together costs less each, and notes he will need to send an `.mp4` and a play-diagram image for each concept. He fills out a short form with his team name, that he needs a small batch, and the concepts he wants. Peter gets the email that evening, follows up with a batch quote and a simple handoff for the `.mp4`s and JPEG/PNG diagrams, then delivers the finished animations the coach can share with his room.

## Success metrics

### User-centric metrics

- Portfolio engagement: visitors play at least one embedded video (YouTube Analytics + optional lightweight site analytics).
- Contact completion rate: percentage of contact-section visitors who submit the form.
- Time-to-inquiry: most successful users reach submit in one session under five minutes.
- Mobile usability: majority of sessions can complete watch + inquire without desktop.

### Business metrics

- Qualified leads per month (form submits with enough detail to quote a single play or batch).
- Share of inquiries that mention batch/multi-play needs (indicates pricing clarity is working).
- Lead-to-paid conversion rate (tracked manually by Peter).
- YouTube engagement on the existing channel (views on embedded portfolio videos) as secondary awareness metric.
- Operating cost: hosting + form + warriorplaydesign.com staying within the low-cost target (Cloudflare Pages free, Web3Forms free tier, GoDaddy domain only as the main recurring cost).

### Technical metrics

- Cloudflare Pages deploy succeeds from the main branch.
- Form delivery success rate (Web3Forms acceptance / Peter receives email).
- Core Web Vitals acceptable on mobile for a static page with lazy/facade embeds.
- Zero production outages attributable to self-hosted video bandwidth (because video is on YouTube).

## Technical considerations

### Recommended stack

- Static site generator: Astro (static output) for simple components, SEO-friendly HTML, and easy Cloudflare Pages deploys. Plain HTML/CSS is acceptable if the build stays equally small.
- Styling: modern CSS (custom properties for brand colors); no heavy UI kit required.
- Content: portfolio entries in a local structured file mapping YouTube video IDs to titles/descriptions/tags.
- Forms: Web3Forms free tier posts to Peter’s email. Access key stored as a Cloudflare Pages environment variable or public form access key per Web3Forms docs; never commit secrets that are not meant to be public.
- Analytics (optional P1): Cloudflare Web Analytics (privacy-friendly, free) or a minimal Plausible/Fathom plan later—not required for MVP.

### Hosting and DNS

- Register **warriorplaydesign.com** on GoDaddy.
- Move DNS to Cloudflare (nameservers) for free DNS and TLS.
- Deploy site to Cloudflare Pages free tier with custom domain warriorplaydesign.com + HTTPS (apex and/or `www` redirect as configured).
- Do not host the marketing site on GoDaddy shared hosting; use GoDaddy for domain registration only to keep cost and complexity low.

### Video pipeline

- Source samples may be HEVC/H.265 `.mov` (as with current 720p silent exports). Before YouTube upload, export H.264 MP4 (AAC audio optional) for broad compatibility and predictable YouTube processing.
- Embed from Peter’s **existing** public YouTube channel where play animations are already posted—do not require creating a new channel for launch.
- Prefer selecting a curated subset of existing uploads for the site portfolio; continue uploading new work to the same channel.
- Use clear titles matching play concepts and consistent thumbnails where practical.
- Embed with video ID references in site content. Adding a new piece of work = upload to the existing YouTube channel + add metadata entry + redeploy (redeploy may be skipped later if a thin CMS is introduced; not in v1).
- Prefer silent or lightly scored clips; if captions are added later, burn-in or YouTube captions are acceptable.

### Client intake materials

For each play in an order, the client provides:

1. An `.mp4` of the clip (source/reference footage for that play)
2. A play-diagram image as `.jpeg`/`.jpg` or `.png`

These files are collected after the inquiry via offline transfer (not through the static site form). The site must set this expectation in About/Service and/or Pricing/process copy so coaches know what to prepare before or right after contacting Peter.

### Pricing content model

- Pricing copy lives in site content (not hardcoded payment logic): per-play rate (or range) and batch-discount messaging.
- Exact dollar amounts are owner-configurable and must be confirmed by Peter before production launch.
- No Stripe/PayPal checkout in v1; CTA always routes to inquiry/quote.

### Data storage and privacy

- No application database.
- Lead PII exists only in Web3Forms/email.
- Privacy notice states inquiry data is used solely to respond about animation projects.
- No cookie consent banner required for a purely static site with no non-essential tracking; if analytics cookies are added later, revisit consent needs.

### Scalability and performance

- Traffic volume for a coach-services side business is expected to be low; Cloudflare Pages and YouTube absorb load.
- Bottleneck is content quality and lead follow-up, not infrastructure.
- If embed count grows large, use click-to-load facades so only one player initializes at a time.

### Integration points

- YouTube Data is not required for MVP; hardcode/curate video IDs.
- Web3Forms HTTP endpoint for contact.
- Optional future: Zapier/Make to log leads into a spreadsheet (P2).

### Potential challenges

- YouTube branding/chrome on embeds is unavoidable with free hosting; mitigate with strong on-site titles and thumbnails.
- HEVC source files will not play reliably as raw site assets; always transcode for YouTube.
- Form spam: rely on Web3Forms protections; add honeypot and rate expectations.
- Domain email (optional): receiving on a free Gmail is fine for v1; custom `@domain` email can wait to avoid mailbox costs.
- Brand assets may not exist yet; MVP can ship with strong typography and a simple mark while Peter supplies logo later.

### Cost model (target)

| Item | Expected cost |
| --- | --- |
| GoDaddy domain (warriorplaydesign.com) | ~$10–20/year |
| Cloudflare DNS + Pages | $0 |
| YouTube hosting/delivery | $0 |
| Web3Forms free tier | $0 within free limits |
| Custom mailbox / Stream / R2 | Not used in v1 |

## Milestones and sequencing

### Project estimate

- Phase 0 (setup): 0.5–1 day
- Phase 1 (MVP site): 2–4 days of focused build/design polish
- Phase 2 (content + soft launch): 1–2 days depending on video exports and copy
- Total to public MVP: roughly 1 week calendar time for a single developer plus Peter’s content prep

### Team size

- 1 developer/designer for the site
- Peter for brand preferences, service copy, existing YouTube links, pricing numbers, and sample selection
- Optional reviewer for copy/UX pass

### Phase 0 — Foundations

- Register **warriorplaydesign.com** on GoDaddy.
- Create Cloudflare account; point nameservers; prepare Pages project.
- Confirm URL of Peter’s existing YouTube channel and select at least two public videos for initial embeds.
- Confirm launch per-play price (or range) and batch-discount wording with Peter.
- Confirm intake copy: per play, clients send one `.mp4` and one JPEG/PNG diagram.
- Create Web3Forms access key pointed at Peter’s email.

### Phase 1 — MVP website

- Implement single-page Astro (or equivalent) site with Hero, Work, Pricing, About, Contact, Footer.
- Wire portfolio content file to YouTube embeds from the existing channel.
- Publish Pricing section (per play + batch discounts) with Contact CTA.
- Wire contact form to Web3Forms with validation and success/error states (include optional play-count field).
- Add SEO meta, favicon, OG image, privacy note, and footer links.
- Deploy to Cloudflare Pages on warriorplaydesign.com.

### Phase 2 — Soft launch polish

- Add more portfolio entries from existing or new YouTube uploads as Peter selects them.
- Optional YouTube click-to-load facades for performance.
- Optional process/“what you get” section and first testimonial; refine batch discount bands if needed.
- Verify form end-to-end on mobile; share warriorplaydesign.com with a small coach network.

### Phase 3 — Later (out of MVP scope)

- Online checkout or prepaid packages (still optional; not required while quoting offline).
- Custom `@warriorplaydesign.com` email.
- Filters, case studies, or multi-page blog for SEO.
- Light CMS only if update friction becomes real.

## User stories

### US-001: View brand hero

**Title:** Land on the Warrior Play Design home experience  
**Description:** As a coach visiting the site for the first time, I want to immediately see the Warrior Play Design brand and what the service offers so I know I am in the right place.  
**Acceptance criteria:**

- First viewport shows Warrior Play Design as a hero-level brand signal.
- A short supporting sentence describes football playbook animation for coaches.
- Primary CTA targets Contact; secondary CTA targets Work/portfolio.
- Layout remains usable at mobile widths without horizontal scrolling.

### US-002: Browse portfolio samples

**Title:** Browse animated play samples  
**Description:** As a coach, I want to browse sample animations with clear titles so I can judge quality and style.  
**Acceptance criteria:**

- Portfolio section lists multiple items with title and short description.
- Initial content model supports entries equivalent to “16 Knife vs 6 Front” and “Wall vs 5” using video IDs from Peter’s existing YouTube uploads.
- Each item includes an embedded YouTube player or an explicit play facade that opens/loads the embed.
- Titles remain visible if the player has not started.

### US-003: Play an embedded video

**Title:** Play a portfolio video on the site  
**Description:** As a coach, I want to play a sample inline so I do not have to leave the site immediately.  
**Acceptance criteria:**

- Selecting play starts the YouTube embed for that item.
- Embed iframe has an accessible name including the play title.
- On mobile, the player fits the content width.
- A link to the YouTube channel or video remains available as fallback.

### US-004: Understand the service

**Title:** Learn what Warrior Play Design delivers  
**Description:** As a coach, I want a short explanation of the service so I know what I am requesting.  
**Acceptance criteria:**

- About/Service section explains custom playbook animation for coaches/staffs.
- Copy clarifies this is custom work based on the client’s concepts/playbook needs.
- Copy states that for each play the client provides an `.mp4` clip and a play-diagram image (JPEG or PNG).
- Section is readable without opening external links.

### US-005: Submit an inquiry

**Title:** Request custom animation work  
**Description:** As a coach, I want to send Peter a project inquiry so I can get a quote or next steps for one play or a batch.  
**Acceptance criteria:**

- Form includes name, email, message/project needs (required).
- Form includes optional organization/team, role, approximate number of plays needed, and referral source fields.
- Client-side validation blocks empty required fields and invalid email format.
- Successful submit shows a confirmation message with expected reply timing.

### US-006: Receive inquiry by email

**Title:** Operator receives lead email  
**Description:** As Peter, I want inquiry submissions delivered to my email so I can follow up manually.  
**Acceptance criteria:**

- Submitting the form sends a message through Web3Forms to the configured inbox.
- Email includes the submitted field values.
- No Warrior Play Design application database stores the lead.

### US-007: Recover from form failure

**Title:** Handle contact form errors  
**Description:** As a coach, if the form fails, I still want a way to reach Peter.  
**Acceptance criteria:**

- Failed submit shows an error message.
- A mailto fallback (or visible email) is available on the contact section.
- Previously entered field values are preserved when possible after a failed attempt.

### US-008: Contact without the form

**Title:** Use alternate email contact  
**Description:** As a coach who prefers email apps, I want a visible email address so I can reach out directly.  
**Acceptance criteria:**

- Contact section or footer shows a clickable email link.
- Link opens the user’s mail client with Peter’s address.

### US-009: Mobile-first browsing

**Title:** Use the site on a phone  
**Description:** As a coach between meetings, I want the full site experience on my phone.  
**Acceptance criteria:**

- Navigation/section anchors work on small screens.
- Text remains readable at default dynamic sizes.
- Form controls are easily tappable.
- Videos do not cause page-wide horizontal overflow.

### US-010: Discover work via YouTube

**Title:** Open Peter’s existing YouTube channel  
**Description:** As a visitor who wants more samples, I want to open the YouTube channel where these play animations are already posted.  
**Acceptance criteria:**

- Site includes a clear link to Peter’s existing public channel used for play animations.
- Link opens in a new tab with appropriate `rel` attributes.
- MVP does not require creating a separate new channel solely for the website.

### US-011: Add a new portfolio video with minimal code change

**Title:** Publish a new sample after YouTube upload  
**Description:** As Peter (with developer support as needed), I want adding a new sample to be mostly an upload to my existing channel plus a metadata entry so updates stay cheap.  
**Acceptance criteria:**

- Portfolio entries are driven by a structured content list containing YouTube ID, title, description, and optional tags.
- Adding a new public YouTube video on the existing channel and a content entry makes it appear after redeploy.
- No self-hosted video file upload to Cloudflare is required for portfolio playback.

### US-012: Prepare source videos for YouTube

**Title:** Export YouTube-ready media from HEVC sources  
**Description:** As Peter, I need a defined export expectation so HEVC `.mov` drafts become watchable portfolio items on my existing channel.  
**Acceptance criteria:**

- Documentation/requirements state new exports should be H.264 MP4 suitable for YouTube upload when creating new source files.
- Existing public uploads on the channel may be embedded without re-export if they already play on YouTube.
- Silent videos are allowed.
- 720p samples are acceptable for MVP quality.

### US-013: Basic SEO and link sharing

**Title:** Share the site with correct preview metadata  
**Description:** As Peter sharing the site with coaches, I want links to show a sensible title and preview.  
**Acceptance criteria:**

- Document title and meta description are set for the home page.
- Open Graph title, description, and image are present.
- Shared links resolve over HTTPS on warriorplaydesign.com.

### US-014: Privacy notice for inquiries

**Title:** Understand how contact data is used  
**Description:** As a coach submitting a form, I want to know inquiry details are only used to respond.  
**Acceptance criteria:**

- A short privacy notice appears near the form.
- Notice states data is used to respond to project inquiries.
- No account creation is implied.

### US-015: Keyboard and assistive technology access

**Title:** Complete key flows without a pointer  
**Description:** As a keyboard user, I want to reach Work and Contact and submit an inquiry.  
**Acceptance criteria:**

- Section CTAs and form controls are reachable via keyboard.
- Focus states are visible.
- Form inputs have associated labels.
- Embed iframes expose accessible names.

### US-016: Site works when embeds are blocked

**Title:** Degrade gracefully without YouTube  
**Description:** As a visitor on a restricted network, I still want to understand the offer and contact Peter if embeds fail.  
**Acceptance criteria:**

- Portfolio titles and descriptions remain visible without playback.
- Channel link and contact form remain available.
- Page does not appear blank if third-party embeds are blocked.

### US-017: Fast first load with multiple videos

**Title:** Keep the page responsive with several embeds  
**Description:** As a visitor, I want the page to feel fast even when multiple portfolio items exist.  
**Acceptance criteria:**

- MVP either limits eagerly loaded iframes or uses a click-to-load facade pattern for non-visible/non-selected videos (facade may be P1 if simple lazy iframes ship first).
- Hero and contact remain usable while videos load.
- No self-hosted multi-megabyte `.mov` files are shipped as primary portfolio media.

### US-018: Deploy on low-cost infrastructure

**Title:** Host warriorplaydesign.com on GoDaddy + Cloudflare Pages  
**Description:** As the project owner, I want the site served cheaply and reliably over HTTPS at warriorplaydesign.com.  
**Acceptance criteria:**

- Site deploys to Cloudflare Pages.
- warriorplaydesign.com is registered on GoDaddy and connected through Cloudflare DNS.
- HTTPS works on the apex and/or `www` host as configured.
- No paid Cloudflare Stream/R2 dependency is required for MVP playback.

### US-019: Operator follows spam-safe lead capture

**Title:** Reduce junk form submissions  
**Description:** As Peter, I want basic bot protection so my inbox is not flooded.  
**Acceptance criteria:**

- Web3Forms bot protection and/or honeypot field is enabled per provider capabilities.
- Legitimate test submissions from a real browser still succeed.
- No forced account login is introduced to fight spam.

### US-020: Empty portfolio safety before launch content exists

**Title:** Handle missing video IDs during setup  
**Description:** As a developer staging the site before all uploads are finished, I want the portfolio section to fail safely.  
**Acceptance criteria:**

- Content entries without a YouTube ID are omitted or show a non-broken placeholder state.
- Contact and About sections remain available.
- Production launch checklist requires at least two public videos embedded.

### US-021: Footer trust and navigation

**Title:** Use footer for secondary navigation and trust links  
**Description:** As a visitor at the bottom of the page, I want quick access to contact and channel links.  
**Acceptance criteria:**

- Footer shows Warrior Play Design, current year, email, and YouTube link.
- Footer links work on mobile.
- Footer does not introduce unrelated product clutter.

### US-022: Reduced motion preference

**Title:** Respect reduced motion settings  
**Description:** As a visitor with motion sensitivity, I want decorative animation minimized.  
**Acceptance criteria:**

- Decorative entrance/scroll animations are disabled or minimized when `prefers-reduced-motion: reduce` is set.
- Video playback controls remain available (user-initiated media is allowed).

### US-023: Optional process clarity

**Title:** Understand the working process  
**Description:** As a coach considering paid work, I want a simple outline of how a project runs.  
**Acceptance criteria:**

- P1 section explains a short process such as inquire → send `.mp4` + diagram per play → quote → animate → deliver.
- Content does not require account signup.
- CTAs still point to the contact form.
- Intake file types (`.mp4`, `.jpeg`/`.jpg`, `.png`) are named explicitly.

### US-024: Optional testimonials

**Title:** Read social proof from other coaches  
**Description:** As a hesitant buyer, I want to see that other coaches have used the service.  
**Acceptance criteria:**

- P1 testimonials section can render one or more quotes with attribution (name/role/team as permitted).
- Section is hidden or omitted until at least one real testimonial exists.
- Quotes do not invent fake social proof.

### US-025: No authentication surfaces

**Title:** Use the site without accounts  
**Description:** As any visitor, I want full access to samples and contact without signing up.  
**Acceptance criteria:**

- No login, signup, or gated portfolio exists in v1.
- No protected admin UI ships in v1.
- All MVP pages/sections are publicly readable.

### US-026: Launch checklist alignment

**Title:** Ship only when content and delivery paths work  
**Description:** As the launch owner, I want a clear definition of done for MVP.  
**Acceptance criteria:**

- warriorplaydesign.com serves the site over HTTPS.
- At least two YouTube portfolio embeds from Peter’s existing channel play on mobile and desktop.
- Pricing section shows per-play pricing and batch-discount messaging with Peter-confirmed numbers.
- Site states client intake per play: `.mp4` + JPEG/PNG play diagram (files transferred offline after inquiry).
- A real form submission arrives in Peter’s inbox.
- Privacy notice, brand hero, About/Service, Pricing, and footer are present.
- No self-hosted primary video delivery is required for the portfolio to function.
- No in-site payment checkout is required for launch.

### US-027: Understand pricing

**Title:** See per-play pricing and batch discounts  
**Description:** As a coach, I want to understand how pricing works so I can decide whether to inquire for one play or a batch.  
**Acceptance criteria:**

- Pricing section states that work is priced per play.
- Pricing section states that batch orders receive a per-play discount.
- At least one concrete per-play price or price range is shown (value confirmed by Peter before launch).
- Copy does not imply instant online checkout; CTA routes to Contact for a quote.
- Section is reachable from the hero/secondary navigation or in-page flow on the single-page MVP.

### US-028: Know required intake files

**Title:** Learn what files to send per play  
**Description:** As a coach preparing an order, I want to know exactly what assets Peter needs from me for each play so I can gather them before or right after I inquire.  
**Acceptance criteria:**

- Site states that each play requires an `.mp4` clip from the client.
- Site states that each play requires a play-diagram image as JPEG or PNG.
- Site clarifies that these files are shared after contact via offline transfer, not uploaded in the inquiry form.
- Intake requirements appear in About/Service and/or the process section so they are findable without submitting the form first.
