# Alex Rivera — Portfolio Starter ("Canopy" design system)

A hand-written, no-build-step portfolio: plain HTML, CSS and vanilla JS.
No framework to outgrow, no bundler to configure — open the files, edit
the text, deploy the folder.

## What's in here

```
site/
├── index.html                       ← homepage
├── case-studies/
│   └── case-study-template.html     ← duplicate this per project
├── css/
│   ├── tokens.css                   ← every colour/space/type value lives here
│   └── style.css                    ← components, built only from tokens
├── js/
│   └── main.js                      ← fireflies, scroll-reveal, nav — all optional enhancement
└── README.md
```

There is no build step. To preview locally, just open `index.html` in a
browser, or run a tiny local server (recommended, so relative links and
fonts behave exactly like production):

```bash
cd site
python3 -m http.server 5500
# then open http://localhost:5500
```

## The design system

**One accent, one neutral ramp — nothing hardcoded outside `tokens.css`.**

| Token | Value | Use |
|---|---|---|
| `--ink` | `#0a130d` | page background — jungle night |
| `--canopy` / `--canopy-2` | `#101b14` / `#17251a` | card & hover surfaces |
| `--mist` | `#e4eae1` | primary text (~15:1 contrast on `--ink`) |
| `--mist-dim` | `#9baa9f` | secondary text (~6.8:1 contrast) |
| `--firefly` | `#e7b750` | the one accent — links, numbers, glow (~9.5:1 contrast, safe for text) |
| `--ember` | `#f5ead0` | firefly's hot core — use sparingly |

Type: **Fraunces** (display, warm/organic serif) + **General Sans** (body/UI)
+ **Space Mono** (eyebrows, tags, stat numbers). Spacing follows an 8-pt
scale (`--sp-1` … `--sp-9`), radius follows one ladder (`--r-1` … `--r-4`),
and every transition uses one easing curve, `cubic-bezier(.19,1,.22,1)`.

**To reskin the whole site**, change `tokens.css` — nothing else.

## The signature: fireflies

The hero (and only the hero) has a field of small glowing dots that drift
and flicker — pure CSS `@keyframes`, randomized per-element by `main.js`
so no two fireflies move the same. No canvas, no WebGL, no animation
library. They're deliberately contained to the hero so they don't compete
with reading further down the page.

Everything respects `prefers-reduced-motion: reduce`: fireflies freeze to
a soft static glow, scroll-reveals appear instantly, the marquee stops.
Nothing is exclusively conveyed by motion.

## Accessibility built in — keep it that way

- Skip link, semantic landmarks (`header` / `main` / `footer` / `nav`), one `<h1>` per page
- Visible focus states on every interactive element (`:focus-visible`)
- Colour contrast checked against `--ink` (see table above) — if you introduce
  a new colour, check it at [webaim.org/resources/contrastchecker](https://webaim.org/resources/contrastchecker/)
- FAQ uses native `<details>/<summary>` — keyboard and screen-reader accessible
  with zero JS
- All decorative icons/graphics are `aria-hidden="true"`; all links have real text
- Reduced-motion respected everywhere motion appears
- **Still to do as you fill in content:** write real `alt` text for every photo
  you add (the placeholder `<div>`s should become `<img>` with meaningful alt
  text, not filenames)

## Adding a real case study

1. Duplicate `case-studies/case-study-template.html`, rename it (e.g. `krem.html`).
2. Update the `<title>`, meta description, hero text, `case-meta`, and the four
   narrative sections (Problem / Approach / Solution / Results).
3. Replace the placeholder `<div class="media-placeholder-box">` blocks with
   real `<img src="..." alt="...">` tags.
4. On the homepage, point that project's `.case-card` `href` at your new file.

## Stack — and why

**Shipped as:** hand-written HTML/CSS/JS. No React, no build tool.

Why: for a portfolio, this is the fastest possible page (no framework
weight to download), the easiest to keep accessible (you can see exactly
what HTML ships), and it matches the "one file, hand-written" ethos you
liked in your gauravi.design reference. There's genuinely nothing to
configure — you edit the files, you deploy the folder.

**If the site grows** (a blog, a CMS-driven case-study list, many pages
sharing one header/footer), the natural next step is **[Astro](https://astro.build)** —
it still ships zero JS by default, but adds file-based routing and
reusable components so you're not copy-pasting the `<header>` into every
new page. Your `tokens.css`/`style.css` would carry over almost unchanged.
Not needed yet — just naming the growth path.

## Deploying — free, start to finish

**Recommended stack:** GitHub (source control) → Netlify (hosting + CI).
Both are free for a personal portfolio, and Netlify gives you free SSL,
a global CDN, and free contact-form handling if you want a real form later
without a backend.

### 1. Put the code on GitHub
1. Create a free account at [github.com](https://github.com) if you don't have one.
2. Create a new repository (e.g. `portfolio`).
3. Upload this `site/` folder's contents to it — either drag-and-drop in
   the GitHub web UI, or via git:
   ```bash
   cd site
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/<you>/portfolio.git
   git push -u origin main
   ```

### 2. Deploy to Netlify
1. Sign up free at [netlify.com](https://netlify.com) (use "Sign up with GitHub" — one click).
2. **Add new site → Import an existing project → GitHub** → pick your `portfolio` repo.
3. Build settings: leave **build command empty** and set **publish directory** to `.`
   (this is a static site — nothing to build).
4. Click **Deploy**. You'll get a live URL like `random-name-123.netlify.app` in under a minute.

Every future `git push` to `main` auto-redeploys the live site — that's your whole edit → publish flow.

### 3. Connect your domain
You already own the domain, so you don't need to transfer the registrar —
you only need to point it at Netlify. Two ways, both free:

**Option A — keep your current registrar, just repoint DNS (simplest):**
1. In Netlify: **Site settings → Domain management → Add a domain** → enter your domain.
2. Netlify shows you DNS records to add (typically an `A` record for the
   root domain pointing to Netlify's load balancer IP, and a `CNAME` for `www`).
3. Log into your domain registrar (wherever you bought it), find **DNS settings**,
   and add those records.
4. Wait for DNS to propagate (usually minutes, sometimes up to 24 hours).
   Netlify auto-provisions free HTTPS (via Let's Encrypt) once it's pointed correctly.

**Option B — delegate nameservers to Netlify DNS (if you want Netlify to manage all DNS):**
1. In Netlify's domain settings, choose **Use Netlify DNS**.
2. Netlify gives you 4 nameservers.
3. At your registrar, replace the existing nameservers with Netlify's.
4. Netlify now manages all DNS for the domain, including subdomains, redirects, etc.

Either option is free and gives you free auto-renewing HTTPS.

### Alternatives (also fully free, if you'd rather)
- **Cloudflare Pages** — same git-based flow, Cloudflare's very fast global network,
  and a natural pick if you'd also like a free CDN/DNS/analytics in one place.
- **Vercel** — same flow, used by your gauravi.design reference; great if you later
  add serverless functions (e.g. an AI "ask me anything" like theirs).
- **GitHub Pages** — free and simple, but domain + HTTPS setup is slightly more
  manual, and it doesn't include form handling.

All three read straight from your GitHub repo, so switching later is low-risk:
your code doesn't change, only where it's hosted.

### Ongoing edit flow, once this is live
1. Edit the HTML/CSS/JS files locally (or directly in GitHub's web editor for small tweaks).
2. `git add . && git commit -m "..." && git push`
3. Netlify redeploys automatically in ~30–60 seconds. That's it — no other steps.
