# Ivory Sage — Client Setup Guide

Welcome! This guide walks you through customizing and publishing your wedding invitation website in a few simple steps — **no coding required**.

---

## Step 1: Open the Visual Config Builder

1. Open the template folder on your computer.
2. Double-click **`tools/config-builder.html`** to open it in your web browser (works completely offline).
3. *(Optional)* If you already have an edited `config/site.config.js`, click **Load existing config**, paste its contents, and click **Apply**.

## Step 2: Fill In Your Event Details

Use the form to update:
- **Couple & Parents**: Groom and Bride short names (shown on the cover & hero), full names, parent lineage, and monogram (e.g., `R&S`).
- **Date & Time**: Pick the ceremony date and time. The builder automatically generates the countdown target, weekday, formatted labels, and the **Add to Calendar** link.
- **Venue & Map**: Enter the venue name, area, full address, and Google Maps share link. Optionally add coordinates (`lat` / `lng`) or a Google Maps embed URL to show an interactive map.
- **Arabic & Invitation Text**: Customize the Bismillah, Dua, tagline, and gratitude message if needed.
- **Theme & Sections**: Choose `ivorySage` (warm ivory & sage green) or `pearlBlue` (ivory & slate blue), and toggle any sections you want to show or hide.
- **Live Mode**: Uncheck **`isSample`** so your fixed wedding date is used instead of the 75-day rolling demo date.

## Step 3: Set Up the Guestbook (Supabase)

Each invitation should use its own free Supabase project so wishes stay private to your event:

1. Go to [supabase.com](https://supabase.com), sign in, and click **New Project**.
2. Open **SQL Editor** in the left sidebar, paste the contents of **`supabase/schema.sql`**, and click **Run**.
3. Go to **Project Settings → API** and copy:
   - **Project URL** → paste into **Supabase URL** in the Config Builder.
   - **Publishable / anon key** → paste into **Publishable Key** in the Config Builder.

> *Note: To hide an unwanted wish later, open Supabase → **Table Editor** → `wishes`, and set `visible` to `false`.*

## Step 4: Run the Pre-Delivery Check

Look at the **Pre-Delivery Check** panel on the right side of `tools/config-builder.html`:
- Confirm there are **no leftover sample names** (Rayan, Sana, Al Noor, Sample Town).
- Confirm **Supabase URL & key** are no longer placeholders (if using the guestbook).
- Confirm **`isSample` is unchecked**.
- Replace **`assets/images/share.jpg`** with a custom **1200 × 630 px** JPG image for WhatsApp/social previews, then check the confirmation box.

Click **Download site.config.js** and save the file into the **`config/`** folder, replacing the existing `site.config.js`.

## Step 5: Publish Your Invitation

1. **Netlify Drop (Easiest)**: Go to [app.netlify.com/drop](https://app.netlify.com/drop) and drag-and-drop the entire template folder. Your site goes live in seconds.
2. **Vercel / GitHub Pages**: Upload the folder to a GitHub repository and connect it with **Publish/Output Directory = `.`** (no build command needed).
3. Open your live link, tap **OPEN INVITATION**, verify the countdown, map, and guestbook, and share it with your guests!
