# Warrior Play Design MVP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship a static Astro single-page marketing site for Warrior Play Design with YouTube portfolio, pricing/about/contact sections, Web3Forms lead capture, and Medfield-inspired colors (wordmark only).

**Architecture:** Astro static site (`output: 'static'`). Portfolio entries live in `src/content/portfolio.ts`. Sections are Astro components composed on `src/pages/index.astro`. Contact posts from the browser to Web3Forms. Deploy target is Cloudflare Pages from `main`.

**Tech Stack:** Astro 5.x (static), TypeScript, plain CSS with custom properties, Fontsource (Barlow Condensed + Source Sans 3), Vitest for content helpers, Web3Forms, Cloudflare Pages.

## Global Constraints

- Brand colors only (no Medfield school logo): `--navy #081830`, `--carolina #5088C0`, `--ink #000000`, `--chalk #F5F7FA`, `--outline #FFFFFF`
- Fonts: Barlow Condensed (display) + Source Sans 3 (body)
- YouTube channel: `https://www.youtube.com/@petergumas4073`
- Contact email: `pgumas27@gmail.com`
- Web3Forms key via `PUBLIC_WEB3FORMS_ACCESS_KEY` only (never commit real key)
- Embeds: `https://www.youtube-nocookie.com/embed/{id}` via click-to-load facade
- Initial portfolio IDs: `caij2IvlaxI`, `tQCrbpm1xck` (temporary placeholders)
- Pricing: placeholder copy — no invented dollar amounts; no checkout language
- Intake copy must state: per play client sends `.mp4` + JPEG/PNG diagram; files offline after inquiry
- Single-page MVP: Hero, Work, Pricing, About, Contact, Footer
- Respect `prefers-reduced-motion`
- Repo is already `benyetra/warriorplaydesign` on `main` — do not recreate; commit and push increments
- Keep `prd.md` and `docs/superpowers/**` intact

---

## File structure

| Path | Responsibility |
| --- | --- |
| `package.json` / `astro.config.mjs` / `tsconfig.json` | Astro static project config |
| `src/styles/global.css` | Tokens, reset, typography, reduced-motion, layout utilities |
| `src/content/portfolio.ts` | Portfolio entries + `getVisiblePortfolio()` |
| `src/content/site.ts` | Site constants (email, channel URL, pricing copy, SEO) |
| `src/layouts/BaseLayout.astro` | HTML shell, meta/OG, fonts, global CSS |
| `src/components/Nav.astro` | Sticky section anchors |
| `src/components/Hero.astro` | Brand-first hero + CTAs |
| `src/components/VideoFacade.astro` | Click-to-load YouTube embed |
| `src/components/Work.astro` | Portfolio section |
| `src/components/Pricing.astro` | Pricing + Contact CTA |
| `src/components/About.astro` | Service + intake requirements |
| `src/components/Contact.astro` | Form, privacy, success/error, mailto |
| `src/components/Footer.astro` | Brand, year, email, YouTube |
| `src/pages/index.astro` | Composes all sections |
| `public/favicon.svg` | Favicon |
| `public/og.png` | Social share image (or generate SVG→PNG) |
| `.env.example` | `PUBLIC_WEB3FORMS_ACCESS_KEY=` |
| `README.md` | Dev, env, Cloudflare Pages, Web3Forms setup |
| `src/content/portfolio.test.ts` | Vitest for visible portfolio filtering |
| `wrangler.toml` or Pages config notes in README | Cloudflare static deploy |

---

### Task 1: Scaffold Astro static project

**Files:**
- Create: `package.json`, `astro.config.mjs`, `tsconfig.json`, `src/pages/index.astro`, `src/env.d.ts`, `.gitignore`, `.env.example`, `README.md`
- Preserve: `prd.md`, `docs/superpowers/**`
- Test: build command

**Interfaces:**
- Consumes: none
- Produces: runnable Astro static project; `npm run build` emits `dist/`

- [ ] **Step 1: Scaffold into the existing repo without destroying git history**

From repo root:

```bash
npm create astro@latest . -- --template minimal --install --no-git --typescript strict --yes
```

If the CLI refuses a non-empty directory, scaffold to `/tmp/wpd-astro` with the same flags, then copy `package.json`, `astro.config.mjs`, `tsconfig.json`, `src/`, `public/`, and `.gitignore` into the repo root (do not overwrite `prd.md` or `docs/`).

- [ ] **Step 2: Force static output and add scripts**

`astro.config.mjs`:

```js
import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: 'https://warriorplaydesign.com',
});
```

Ensure `package.json` scripts include:

```json
{
  "scripts": {
    "dev": "astro dev",
    "build": "astro build",
    "preview": "astro preview",
    "check": "astro check",
    "test": "vitest run"
  }
}
```

- [ ] **Step 3: Add Vitest + Fontsource deps**

```bash
npm install @fontsource/barlow-condensed @fontsource/source-sans-3
npm install -D vitest
```

Add `vitest.config.ts`:

```ts
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['src/**/*.test.ts'],
  },
});
```

- [ ] **Step 4: Add `.env.example` and stub README**

`.env.example`:

```
PUBLIC_WEB3FORMS_ACCESS_KEY=
```

`README.md` must document: `npm install`, `npm run dev`, copy `.env.example` → `.env`, create Web3Forms key for `pgumas27@gmail.com`, set the same var in Cloudflare Pages, deploy `dist/` / Astro preset.

- [ ] **Step 5: Verify build**

```bash
npm run build
```

Expected: success; `dist/index.html` exists.

- [ ] **Step 6: Commit**

```bash
git add package.json package-lock.json astro.config.mjs tsconfig.json vitest.config.ts src public .gitignore .env.example README.md
git commit -m "chore: scaffold Astro static site for Warrior Play Design"
git push
```

---

### Task 2: Site constants, portfolio content, and filter helper

**Files:**
- Create: `src/content/site.ts`, `src/content/portfolio.ts`, `src/content/portfolio.test.ts`
- Test: `src/content/portfolio.test.ts`

**Interfaces:**
- Consumes: none
- Produces:
  - `export type PortfolioItem = { id: string; title: string; description: string; youtubeId?: string; tags?: string[] }`
  - `export const portfolio: PortfolioItem[]`
  - `export function getVisiblePortfolio(items?: PortfolioItem[]): PortfolioItem[]` — returns items that have a non-empty `youtubeId`
  - `export const site = { brand, tagline, offerLine, email, youtubeChannelUrl, pricingBlurb, intakeBlurb, seo: { title, description } }`

- [ ] **Step 1: Write failing tests**

`src/content/portfolio.test.ts`:

```ts
import { describe, expect, it } from 'vitest';
import { getVisiblePortfolio, type PortfolioItem } from './portfolio';

describe('getVisiblePortfolio', () => {
  it('keeps items with youtubeId', () => {
    const items: PortfolioItem[] = [
      { id: '1', title: 'A', description: 'd', youtubeId: 'caij2IvlaxI' },
    ];
    expect(getVisiblePortfolio(items)).toHaveLength(1);
  });

  it('omits items without youtubeId', () => {
    const items: PortfolioItem[] = [
      { id: '1', title: 'A', description: 'd' },
      { id: '2', title: 'B', description: 'd', youtubeId: '' },
      { id: '3', title: 'C', description: 'd', youtubeId: 'tQCrbpm1xck' },
    ];
    expect(getVisiblePortfolio(items).map((i) => i.id)).toEqual(['3']);
  });
});
```

- [ ] **Step 2: Run tests — expect FAIL**

```bash
npm test
```

Expected: FAIL (module or function missing).

- [ ] **Step 3: Implement content modules**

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
  {
    id: 'sample-1',
    title: 'Portfolio sample 1',
    description:
      'Temporary placeholder embed — replace with a Warrior Play Design animation from Peter’s channel before soft launch.',
    youtubeId: 'caij2IvlaxI',
    tags: ['placeholder'],
  },
  {
    id: 'sample-2',
    title: 'Portfolio sample 2',
    description:
      'Temporary placeholder embed — replace with a Warrior Play Design animation from Peter’s channel before soft launch.',
    youtubeId: 'tQCrbpm1xck',
    tags: ['placeholder'],
  },
];

export function getVisiblePortfolio(
  items: PortfolioItem[] = portfolio,
): PortfolioItem[] {
  return items.filter((item) => Boolean(item.youtubeId?.trim()));
}
```

`src/content/site.ts`:

```ts
export const site = {
  brand: 'Warrior Play Design',
  tagline: 'Custom football playbook animation for coaches',
  offerLine:
    'Clear, coach-ready play visuals for install meetings, staff alignment, and player learning.',
  email: 'pgumas27@gmail.com',
  youtubeChannelUrl: 'https://www.youtube.com/@petergumas4073',
  replyExpectation: 'within 2 business days',
  pricingBlurb:
    'Work is priced per play. Batch orders receive a per-play discount. Current rates are available on inquiry — contact us for a quote on a single play or a discounted batch.',
  intakeBlurb:
    'For each play, send one .mp4 clip and one play-diagram image (.jpeg, .jpg, or .png). Large files are not uploaded through this site — after you inquire, Peter coordinates transfer offline (email, Drive, Dropbox, etc.).',
  processSteps: [
    'Inquire',
    'Send .mp4 + diagram per play',
    'Get a quote',
    'Animation',
    'Delivery',
  ] as const,
  seo: {
    title: 'Warrior Play Design — Custom Football Playbook Animation',
    description:
      'Custom football playbook animation for coaches. Watch samples, see per-play pricing with batch discounts, and request a quote.',
  },
};
```

- [ ] **Step 4: Run tests — expect PASS**

```bash
npm test
```

Expected: PASS (2 tests).

- [ ] **Step 5: Commit**

```bash
git add src/content/portfolio.ts src/content/portfolio.test.ts src/content/site.ts
git commit -m "feat: add site constants and portfolio content model"
git push
```

---

### Task 3: Global styles, BaseLayout, Nav, Footer, SEO assets

**Files:**
- Create: `src/styles/global.css`, `src/layouts/BaseLayout.astro`, `src/components/Nav.astro`, `src/components/Footer.astro`, `public/favicon.svg`, `public/og.svg` (or `og.png`)
- Modify: `src/pages/index.astro` to use layout shell
- Test: `npm run build`

**Interfaces:**
- Consumes: `site` from `src/content/site.ts`
- Produces: `BaseLayout` props `{ title?: string; description?: string }`; Nav anchors `#work` `#pricing` `#about` `#contact`; Footer links email + YouTube

- [ ] **Step 1: Add global CSS tokens**

`src/styles/global.css` must define:

```css
:root {
  --navy: #081830;
  --carolina: #5088c0;
  --ink: #000000;
  --chalk: #f5f7fa;
  --outline: #ffffff;
  --font-display: 'Barlow Condensed', sans-serif;
  --font-body: 'Source Sans 3', sans-serif;
}
```

Include sensible reset, `body` using navy/ink background + chalk text, display headings, focus-visible styles using carolina, and:

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

- [ ] **Step 2: BaseLayout with fonts + meta**

Import Fontsource CSS in `BaseLayout.astro`:

```ts
import '@fontsource/barlow-condensed/600.css';
import '@fontsource/barlow-condensed/700.css';
import '@fontsource/source-sans-3/400.css';
import '@fontsource/source-sans-3/600.css';
import '../styles/global.css';
import { site } from '../content/site';
```

Set `<title>`, meta description, canonical `https://warriorplaydesign.com/`, Open Graph / Twitter tags, `og:image` → `/og.svg` (or `/og.png`), favicon `/favicon.svg`.

- [ ] **Step 3: Nav + Footer**

`Nav.astro`: sticky, links Work / Pricing / About / Contact. Brand text links to `#top`.

`Footer.astro`: `Warrior Play Design`, current year via `new Date().getFullYear()`, mailto link, YouTube link with `target="_blank"` `rel="noopener noreferrer"`.

- [ ] **Step 4: Favicon + OG graphic**

Create simple SVG assets using navy fill + carolina accent + wordmark text “WPD” or “Warrior Play Design” — **do not** embed Medfield mascot artwork.

- [ ] **Step 5: Wire index shell and build**

`index.astro` uses `BaseLayout` and renders Nav + placeholder main + Footer. Then:

```bash
npm run build
```

Expected: success.

- [ ] **Step 6: Commit**

```bash
git add src/styles/global.css src/layouts/BaseLayout.astro src/components/Nav.astro src/components/Footer.astro src/pages/index.astro public/favicon.svg public/og.svg
git commit -m "feat: add layout, nav, footer, and brand tokens"
git push
```

---

### Task 4: Hero section

**Files:**
- Create: `src/components/Hero.astro`
- Modify: `src/pages/index.astro`
- Test: `npm run build`; visual check via `npm run dev`

**Interfaces:**
- Consumes: `site.brand`, `site.tagline`, `site.offerLine`
- Produces: `#top` hero with primary CTA `href="#contact"`, secondary `href="#work"`

- [ ] **Step 1: Implement Hero**

Requirements:

- First viewport: brand name as dominant signal (not nav-only)
- One headline (can reuse tagline or a short coach-facing line)
- One supporting sentence (`offerLine`)
- Primary button → Contact; secondary → Work
- Full-bleed navy/ink visual plane; optional subtle geometric pattern — no cards, no stats strip, no school logo

Include a light entrance animation (opacity/translate) gated by reduced-motion media query already in global CSS.

- [ ] **Step 2: Mount on index and build**

```bash
npm run build
```

Expected: success; built HTML contains `Warrior Play Design` and both CTA hrefs.

- [ ] **Step 3: Commit**

```bash
git add src/components/Hero.astro src/pages/index.astro src/styles/global.css
git commit -m "feat: add brand-first hero section"
git push
```

---

### Task 5: Work section + VideoFacade

**Files:**
- Create: `src/components/VideoFacade.astro`, `src/components/Work.astro`
- Modify: `src/pages/index.astro`
- Test: `npm run build`; `npm test`

**Interfaces:**
- Consumes: `getVisiblePortfolio()`, `site.youtubeChannelUrl`
- Produces: `VideoFacade` props `{ youtubeId: string; title: string }` — shows poster/button until click, then injects iframe `https://www.youtube-nocookie.com/embed/{youtubeId}` with `title` including play title; accessible name on control

- [ ] **Step 1: Implement VideoFacade**

Behavior:

- Default: thumbnail `https://i.ytimg.com/vi/{youtubeId}/hqdefault.jpg` + play button labeled `Play {title}`
- On click/keyboard activate: replace with iframe (nocookie), `allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"`, `allowfullscreen`, `loading="lazy"`
- Always keep a text link “Watch on YouTube” → `https://www.youtube.com/watch?v={youtubeId}` as fallback

Use a small inline `<script>` in the component or a tiny `client:load` island only if needed; prefer progressive enhancement with a `<button>` that swaps DOM without a framework.

- [ ] **Step 2: Implement Work**

`id="work"`. Map `getVisiblePortfolio()` to list items: title, description, `VideoFacade`. Channel CTA linking to `site.youtubeChannelUrl`. No decorative card chrome required.

- [ ] **Step 3: Verify**

```bash
npm test && npm run build
```

Expected: tests pass; HTML includes both video IDs and nocookie host only after facade activation logic is present in output/script.

- [ ] **Step 4: Commit**

```bash
git add src/components/VideoFacade.astro src/components/Work.astro src/pages/index.astro
git commit -m "feat: add portfolio work section with click-to-load YouTube facades"
git push
```

---

### Task 6: Pricing + About (+ process steps)

**Files:**
- Create: `src/components/Pricing.astro`, `src/components/About.astro`
- Modify: `src/pages/index.astro`
- Test: `npm run build`

**Interfaces:**
- Consumes: `site.pricingBlurb`, `site.intakeBlurb`, `site.processSteps`
- Produces: `#pricing`, `#about` sections; Pricing CTA → `#contact`

- [ ] **Step 1: Pricing**

Must state:

- Priced per play
- Batches get a per-play discount
- Placeholder — inquire for current pricing (no fake dollar amounts)
- CTA to Contact for a quote
- Must not imply instant checkout

- [ ] **Step 2: About**

Must state:

- Custom playbook animation for coaches/staffs
- Intake: `.mp4` + JPEG/PNG diagram per play
- Offline file transfer after inquiry
- Optional short process list from `site.processSteps`

- [ ] **Step 3: Build**

```bash
npm run build
```

Expected: built HTML contains `.mp4`, `JPEG` or `png`, and batch discount wording.

- [ ] **Step 4: Commit**

```bash
git add src/components/Pricing.astro src/components/About.astro src/pages/index.astro
git commit -m "feat: add pricing and about/service sections"
git push
```

---

### Task 7: Contact form (Web3Forms)

**Files:**
- Create: `src/components/Contact.astro` (include form script in component or `src/scripts/contact.ts` imported)
- Modify: `src/pages/index.astro`, `README.md` if setup steps need clarity
- Test: `npm run build`; manual validation checklist

**Interfaces:**
- Consumes: `site.email`, `site.replyExpectation`, `import.meta.env.PUBLIC_WEB3FORMS_ACCESS_KEY`
- Produces: `#contact` form posting to `https://api.web3forms.com/submit`

- [ ] **Step 1: Implement form UI**

Fields:

| name attr | required | notes |
| --- | --- | --- |
| `name` | yes | |
| `email` | yes | `type="email"` |
| `message` | yes | textarea |
| `organization` | no | team |
| `role` | no | |
| `play_count` | no | approximate plays |
| `referral` | no | how they heard |
| `botcheck` | honeypot | hidden; Web3Forms honeypot |

Every control has an associated `<label>`. Privacy note: inquiry data used only to respond to project inquiries. Visible mailto fallback using `site.email`.

- [ ] **Step 2: Client submit behavior**

On submit:

1. Prevent default
2. Validate required + email format; show inline errors; stop if invalid
3. POST JSON/FormData to Web3Forms with `access_key` from `import.meta.env.PUBLIC_WEB3FORMS_ACCESS_KEY`
4. Success: show confirmation including reply expectation (`within 2 business days`); clear or disable form
5. Failure / missing key: show recoverable error; keep field values; emphasize mailto link

Do not require CAPTCHA login. Keep honeypot.

- [ ] **Step 3: Build + sanity check**

```bash
npm run build
```

Expected: success; form fields present in HTML; no real secret committed (`git grep -i` must not find a non-example access key).

- [ ] **Step 4: Commit**

```bash
git add src/components/Contact.astro src/pages/index.astro README.md
git commit -m "feat: add Web3Forms contact section with validation and fallbacks"
git push
```

---

### Task 8: Compose polish, Cloudflare notes, final verification

**Files:**
- Modify: `src/pages/index.astro` (final composition order), `README.md`, optionally `src/styles/global.css`
- Create (optional): `public/_headers` if useful for Cloudflare Pages security headers
- Test: full checklist below

**Interfaces:**
- Consumes: all section components
- Produces: launch-ready static site on `main`

- [ ] **Step 1: Final index order**

`BaseLayout` → `Nav` → `Hero` → `Work` → `Pricing` → `About` → `Contact` → `Footer`.

- [ ] **Step 2: README deploy section**

Document exactly:

1. Cloudflare Pages: connect `benyetra/warriorplaydesign`, build `npm run build`, output `dist`
2. Env var `PUBLIC_WEB3FORMS_ACCESS_KEY`
3. Custom domain `warriorplaydesign.com` via Cloudflare DNS
4. Replace placeholder YouTube IDs in `src/content/portfolio.ts` before soft launch
5. Confirm pricing dollars with Peter before changing `pricingBlurb`

- [ ] **Step 3: Run full verification**

```bash
npm test && npm run check && npm run build
```

Expected: all pass / build succeeds.

Manual checklist (mark in commit message or PR notes):

- [ ] Brand-first hero on mobile width
- [ ] Work shows two samples; facade works; channel link works
- [ ] Pricing + About intake copy present
- [ ] Contact validation blocks empty required fields
- [ ] Keyboard can reach CTAs and form controls
- [ ] No Medfield logo asset in repo

- [ ] **Step 4: Commit**

```bash
git add src/pages/index.astro README.md public/_headers src/styles/global.css
git commit -m "docs: finalize README deploy notes and page composition polish"
git push
```

---

## Spec coverage self-review

| Spec item | Task |
| --- | --- |
| Astro static + Cloudflare | 1, 8 |
| Color tokens / fonts / colors-only | 3, 4 |
| Hero brand-first + CTAs | 4 |
| Portfolio content file + two IDs | 2, 5 |
| Click-to-load nocookie embeds | 5 |
| Pricing placeholder + batch + Contact CTA | 6 |
| About intake `.mp4` + diagram + offline | 6 |
| Contact Web3Forms + validation + mailto + privacy | 7 |
| SEO / favicon / OG | 3 |
| Reduced motion / a11y basics | 3, 5, 7 |
| README + env example | 1, 8 |
| No school logo | 3, 8 checklist |

## Execution handoff

Plan complete and saved to `docs/superpowers/plans/2026-08-03-warrior-play-design.md`.

User already requested **Subagent-Driven Development** for this work — proceed with that after the plan is committed (fresh subagent per task + review between tasks). Do not re-ask unless the user changes their mind.
