# Warrior Play Design — Design Spec

**Date:** 2026-08-03  
**Status:** Approved for planning  
**Source PRD:** `prd.md` (v1.2)  
**Owner (service):** Peter Gumas  
**Builder:** Bennett Yetra  

## Goal

Ship a Phase 1 MVP marketing site for Warrior Play Design: a static, mobile-first single page that showcases football playbook animation samples (YouTube embeds), explains the service and intake, shows pricing guidance, and captures leads via Web3Forms to Peter’s email — at near-zero hosting cost on Cloudflare Pages.

## Decisions locked

| Topic | Decision |
| --- | --- |
| Scope this session | Full Phase 1 MVP (not scaffold-only) |
| Stack | Astro static output + plain CSS (no heavy UI kit) |
| Repo | Public GitHub `benyetra/warriorplaydesign` |
| Domain | `warriorplaydesign.com` (GoDaddy registrar; Cloudflare DNS/Pages — wiring may follow code) |
| Brand colors | Derived from Medfield Warriors palette; **colors only** — do not ship the school logo/mascot art |
| Pricing copy | Placeholder until Peter confirms dollar amounts |
| Web3Forms | `PUBLIC_WEB3FORMS_ACCESS_KEY` from env / Cloudflare Pages; document setup for `pgumas27@gmail.com` |
| YouTube channel | `https://www.youtube.com/@petergumas4073` |
| Contact email | `pgumas27@gmail.com` |
| Initial portfolio IDs | `caij2IvlaxI`, `tQCrbpm1xck` (temporary; replace with Peter’s real animation uploads before soft launch) |

## Architecture

```
warriorplaydesign/
  src/
    pages/index.astro
    components/          # Hero, Nav, Work, Pricing, About, Contact, Footer, VideoEmbed
    content/portfolio.ts
    styles/global.css
  public/                # favicon, og image
  .env.example
  README.md
  prd.md                 # product requirements (reference)
```

- **Output:** Astro `output: 'static'`.
- **Hosting:** Cloudflare Pages from `main`.
- **No backend, no DB, no auth, no checkout.**
- **Video CDN:** YouTube only (`youtube-nocookie.com` embeds).
- **Leads:** browser → Web3Forms → `pgumas27@gmail.com`.

## Color system

| Token | Hex | Use |
| --- | --- | --- |
| `--navy` | `#081830` | Primary surfaces, hero plane, dark text contexts |
| `--carolina` | `#5088C0` | Primary CTAs, links, focus rings |
| `--ink` | `#000000` | Deep backgrounds / high-contrast blocks |
| `--chalk` | `#F5F7FA` | Body text on dark; light section fills |
| `--outline` | `#FFFFFF` | Thin rules / high-contrast separators |

Visual direction: dark athletic site, sharp geometry. Typography: **Barlow Condensed** (display / brand) + **Source Sans 3** (body), loaded via Fontsource or Google Fonts — not system UI stacks. Avoid purple SaaS gradients. Respect `prefers-reduced-motion`.

**Brand mark:** custom wordmark / simple geometric mark for “Warrior Play Design” — not the Medfield school logo.

## Page structure (single page)

1. **Nav** — minimal sticky anchors: Work, Pricing, About, Contact.
2. **Hero** — brand-first first viewport: “Warrior Play Design”, one headline, one offer line (custom football playbook animation for coaches), primary CTA → Contact, secondary → Work, full-bleed navy/athletic visual plane (no card chrome, no first-viewport clutter).
3. **Work** — portfolio from `portfolio.ts`; title + description always visible; **click-to-load** YouTube facade (poster + play control loads `youtube-nocookie.com` iframe on demand); link to YouTube channel; degrade gracefully if embeds blocked.
4. **Pricing** — per-play pricing + batch discounts; placeholder dollars; CTA → Contact; language must not imply instant checkout.
5. **About / Service** — custom work for coaches; per play client provides `.mp4` + JPEG/PNG diagram; files transferred offline after inquiry (not via the form).
6. **Contact** — form + privacy note + mailto fallback.
7. **Footer** — brand, year, email, YouTube.

Optional P1 (include if cheap during build): short process steps (inquire → send files → quote → animate → deliver). Out of MVP: testimonials, offense/defense filters, CMS, payments.

## Content model

`src/content/portfolio.ts`:

```ts
export type PortfolioItem = {
  id: string;
  title: string;
  description: string;
  youtubeId?: string;
  tags?: string[];
};

export const portfolio: PortfolioItem[] = [
  // curated entries; omit or skip items without youtubeId
];
```

Adding work = upload to Peter’s existing YouTube channel + add metadata entry + redeploy.

**Launch content (temporary placeholders):**

| youtubeId | Working title (replace when Peter’s clips are ready) |
| --- | --- |
| `caij2IvlaxI` | Portfolio sample 1 |
| `tQCrbpm1xck` | Portfolio sample 2 |

Note: these IDs currently resolve to third-party chalk-talk videos, not `@petergumas4073` uploads. Soft-launch checklist requires swapping to Peter’s real public animations.

**Pricing placeholder copy (exact spirit):** Work is priced per play. Batch orders receive a per-play discount. Current rates available on inquiry — contact for a quote on one play or a batch.

## Contact / data flow

**Fields**

| Field | Required |
| --- | --- |
| Name | Yes |
| Email | Yes |
| Message / project needs | Yes |
| Organization / team | No |
| Role | No |
| Approximate number of plays | No |
| How they heard about us | No |

**Behavior**

- Client-side validation with inline errors before submit.
- POST to Web3Forms using `PUBLIC_WEB3FORMS_ACCESS_KEY`; enable honeypot / bot protection per provider.
- Success: confirmation + “reply within 2 business days.”
- Failure: recoverable error, preserve field values, show mailto `pgumas27@gmail.com`.
- Privacy note near form: submissions used only to respond to project inquiries.
- No lead storage on Warrior Play Design servers.

## SEO & trust

- Document title, meta description, Open Graph + Twitter tags.
- Favicon + OG image (navy / carolina brand treatment).
- Footer trust links; HTTPS via Cloudflare once domain connected.

## Performance & a11y

- Strong mobile Lighthouse for a static marketing page; defer YouTube work via click-to-load facade (no eager iframes for every item).
- Keyboard-accessible controls; associated form labels; visible focus; iframe accessible names include play title.
- Site usable if YouTube is blocked (titles, descriptions, channel link, contact remain).
- Decorative motion only; honor `prefers-reduced-motion: reduce`.

## Error handling

| Case | Behavior |
| --- | --- |
| Missing `youtubeId` | Skip item or non-broken placeholder; never blank page |
| Embed blocked / fail | Title + description + YouTube link remain |
| Form validation fail | Inline field errors; no submit |
| Web3Forms fail | Error state + mailto fallback; keep inputs |
| Missing access key in prod | Form error path + mailto; README documents key setup |

## Testing strategy

- `astro check` / production build must succeed.
- Manual MVP checklist: section anchors, mobile layout, form validation, success/error paths (with test key or mocked), keyboard path, reduced-motion, embed fallback.
- No application database or auth tests (none exist).

## Non-goals (v1)

User accounts, payments/checkout, CMS/admin, self-hosted video (R2/Stream), new YouTube channel, school logo usage, inventing testimonials.

## Launch checklist (from PRD, adapted)

- [ ] Public repo `warriorplaydesign` with Astro site building cleanly
- [ ] At least two portfolio embeds play on mobile/desktop (swap to Peter’s videos before marketing push)
- [ ] Pricing section present with placeholder + Contact CTA
- [ ] Intake copy: `.mp4` + JPEG/PNG per play; offline transfer
- [ ] Web3Forms key set in Cloudflare Pages; real submit reaches `pgumas27@gmail.com`
- [ ] Privacy notice, hero, About, Pricing, footer present
- [ ] `warriorplaydesign.com` HTTPS on Cloudflare Pages (ops follow-up if not in code session)

## Open follow-ups (not blocking implementation)

1. Peter confirms real YouTube animation IDs and titles for portfolio.
2. Peter confirms per-play dollar amount / batch discount bands.
3. Create Web3Forms access key for `pgumas27@gmail.com` and set Pages env var.
4. Cloudflare DNS + custom domain attachment.
5. Optional brand mark / logo from Peter later.
