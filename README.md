# Ivory Sage — Reusable Wedding Invitation Template

A clean, zero-dependency, editorial wedding invitation template built with vanilla HTML5, CSS3, and JavaScript. Features an ivory folio door-opening cover, dual theme presets (`ivorySage` and `pearlBlue`), a live mihrab countdown, a Google Maps venue card, and a Supabase guestbook.

---

## New Client in Under 30 Minutes (10-Step Checklist)

1. **Copy the template folder** for the new client (keep the original template clean).
2. **Open `tools/config-builder.html`** in any browser (works offline).
3. **Enter couple & parent details**: short names, full names, lineage, and monogram.
4. **Pick the Nikah date & time**: the builder auto-generates `event.isoDateTime`, date labels, weekday, and the Google Calendar link.
5. **Enter venue details**: name, area, address, Google Maps link, and optional `lat`/`lng` or `mapEmbedSrc`.
6. **Choose theme & sections**: select `ivorySage` or `pearlBlue` and toggle optional sections.
7. **Create a new Supabase project** for the client, run `supabase/schema.sql` in **SQL Editor**, and paste the Project URL and Publishable Key into the builder.
8. **Uncheck `isSample`** and replace `assets/images/share.jpg` with a custom `1200×630` JPG share card.
9. **Verify the Pre-Delivery Check panel** in `tools/config-builder.html` shows all green, then click **Download site.config.js** and save it to `config/site.config.js`.
10. **Deploy** the folder to Netlify Drop, Vercel, or GitHub Pages (output directory `.`, no build step) and test the live URL on mobile.

---

## Supabase Setup (One Project Per Client)

1. Create a new project in [Supabase](https://supabase.com).
2. Open **SQL Editor → New Query**, paste [`supabase/schema.sql`](supabase/schema.sql), and run it.
   - Creates `public.wishes` with `id`, `name`, `message`, `visible`, `created_at`.
   - Enables Row Level Security (RLS) so `anon` can `SELECT` rows where `visible = true` and `INSERT` validated wishes.
3. Copy the **Project URL** and **anon / publishable key** from **Project Settings → API** into `config/site.config.js`.
4. To moderate wishes, open **Table Editor → `wishes`** and set `visible = false`.

---

## Demo, Sample & Preview Modes

- **Rolling Sample Date (`isSample: true`)**: Automatically sets the event date to **today + 75 days at 11:00 IST** so the countdown never expires in demos, and displays `guestbook.sampleWishes` when Supabase is not configured.
- **Showcase Preview Mode (`?preview=1`)**: Supports live URL overrides for showcase embeds:
  ```text
  ?preview=1&groom=Rayan&bride=Sana&date=2027-02-10&time=11:00&venue=Al+Noor+Hall&area=Sample+Town
  ```
  - Sanitizes and length-limits all query parameters (`textContent` only), validates future dates within 3 years, displays a `PREVIEW · not a real invitation` ribbon, disables wish submissions / share / calendar actions, and adds `<meta name="robots" content="noindex">`.
  - `netlify.toml` and `vercel.json` omit `X-Frame-Options: DENY` so the page can be embedded in an `<iframe>`.

---

## Project Structure

```text
├── index.html                  # Semantic HTML5, inline SVG sprite & fallback
├── css/style.css               # Theme presets, 8px grid, doors, mihrab tiles
├── js/main.js                  # Hydration, rolling date, preview mode, countdown, Supabase
├── config/site.config.js       # Single source of truth for all client content & keys
├── assets/
│   ├── fonts/                  # Self-hosted woff2 fonts
│   └── images/                 # Favicon & 1200x630 share.jpg
├── supabase/schema.sql         # Wishes table schema & RLS policies
├── tools/config-builder.html   # Offline visual config generator & pre-delivery check
├── docs/CLIENT-GUIDE.md        # Non-technical client setup guide
├── template.json               # Template manifest
├── netlify.toml                # Netlify headers & cache rules (iframe-safe)
├── vercel.json                 # Vercel headers & cache rules (iframe-safe)
└── README.md
```
