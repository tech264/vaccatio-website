# Vaccatio website (React + Tailwind)

The approved Vaccatio design built with **React 19, Vite 6, Tailwind CSS v4 and React Router 7**.
The plain HTML version is still in `AI Video Editor/vaccatio-website/`.

## Run it on your computer
```bash
npm install      # first time only
npm run dev      # opens at http://localhost:5173 and reloads as you edit
```

## Make the final website
```bash
npm run build    # creates the dist/ folder
npm run preview  # check the built site at http://localhost:4173
```
Upload **the contents of `dist/`** to your host.

## Where to edit things
| What | File |
|---|---|
| **Almost all text, numbers, trips, WhatsApp number** | `src/data/site.js` |
| **Directors (bio, stats, photo, chips, theme)** | `src/data/directors.js` |
| Colours, fonts, buttons | `src/index.css` (the `@theme` block at the top) |
| Photo and video credits | `src/data/credits.js` |
| Homepage sections | `src/sections/*.jsx` (Hero, Purposes, FeaturedTrip, DirectorsPreview, Journeys, Visa, Steps, Reviews, Enquiry) |
| Directors page / Credits page | `src/pages/Directors.jsx`, `src/pages/Credits.jsx` |
| Header menu and footer | `src/components/Header.jsx`, `src/components/Footer.jsx` |
| Photos and video | `public/assets/img/`, `public/assets/video/` |

## Before going live
1. **WhatsApp number:** at the top of `src/data/site.js`, set `WHATSAPP_NUMBER` (for example `919876543210`).
2. **Everything marked `XX` or `EDIT`** in `src/data/site.js`: stats, Dr. Huzair's list of countries, Haseeb's company name, Jaheer Sha's Instagram follower count, CP Suhail's real quote.
3. **Director photos:** save each photo as `public/assets/img/directors/<name>.jpg` (portrait, 4:5), then set `photo: '/assets/img/directors/dr-huzair.jpg'` for that director in `src/data/directors.js`. The photo then shows in the directors section on the homepage.
4. **Social links:** `social` in `src/data/site.js`.
5. **Reviews:** add real Google reviews to `reviews` in `src/data/site.js`. The section shows up by itself once the list is not empty.
6. **Hero video:** to use your own video, replace `hero-4k.mp4`, `hero.mp4`, `hero-720.mp4` and `hero-poster.jpg` in `public/assets/video/`.
7. **Photos:** when you replace all the stand-in photos with your own, delete the Credits page (`src/pages/Credits.jsx`, its route in `src/App.jsx` and the footer link).
8. After you buy the domain, add `<link rel="canonical" href="https://yourdomain/">` to `index.html` and use a full `https://` URL for `og:image`.

## Hosting
The site is a single page (plus `/credits`), and old `/directors` links redirect to `/#directors`, so the host must send every address to `index.html`:
- **Netlify / Cloudflare Pages:** handled by `public/_redirects` (already included).
- **Hostinger or any Apache host:** handled by `public/.htaccess` (already included).
- **Vercel:** add a `vercel.json` with `{ "rewrites": [{ "source": "/(.*)", "destination": "/" }] }`.
