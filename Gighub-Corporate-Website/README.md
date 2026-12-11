# Gighub Corporate Website

A standalone React + Vite corporate website for the main Gighub brand. This project is separate from the Gighub marketplace application and contains no marketplace dashboards or authenticated application routes.

## Pages included

- Home
- About Us
- What We Do
- Blog and individual article pages
- Contact Us
- FAQs
- Privacy Policy (draft template)
- Terms & Conditions (draft template)
- 404 page

## Requirements

- Node.js 18 or newer
- npm

## Run locally

1. Open a terminal in the `Gighub-Corporate-Website` directory.
2. Install dependencies with `npm install`.
3. Copy `.env.example` to `.env` and confirm the Supabase project settings.
4. Start the development server with `npm run dev`.
5. Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

The production site is generated in `dist/` and can be deployed to a static hosting provider such as Vercel, Netlify, or a suitable web host. Configure SPA fallback/rewrite to `index.html` so direct navigation to routes such as `/about` and `/blog` works.

## Supabase backend

The contact form submits enquiries to the dedicated Gighub Supabase project in the `contact_submissions` table. The public website can insert enquiries only; Row Level Security prevents anonymous visitors from reading, updating, or deleting submissions.

Set these Vite environment variables for local development and each deployment environment:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`

The publishable key is intended for browser use with the table's restrictive RLS policy. Never put a Supabase secret or service-role key in a `VITE_` variable. The database migration is in `supabase/migrations/`.

## Before launch — important owner configuration

1. Confirm the official Gighub logo and brand guidelines. The current wordmark is a temporary text-based mark based on the dark navy/orange brand direction seen in the supplied application.
2. Confirm official contact email, phone number, and business location. The contact page currently includes `hello@gighub.ug` as a placeholder that must be verified before publishing.
3. Add each official social media URL in `src/App.jsx` in the `socialLinks` array. Unconfigured links are intentionally hidden.
4. Approve and fact-check all company copy and sample blog articles.
5. Replace the draft Privacy Policy and Terms & Conditions with owner-approved legal documents.
6. Blog articles are currently static starter content. A CMS or protected admin interface is not included in this standalone starter project.
7. External imagery is loaded from Unsplash and Google Fonts are loaded from Google Fonts; replace these with licensed/approved assets if required.

## Social links

The footer supports Facebook, Instagram, LinkedIn, YouTube, WhatsApp, Telegram, TikTok, X, Pinterest, Threads, and Snapchat. Each should be configured with the correct official URL before launch. Icons for a few platforms currently use a generic globe icon and can be replaced with brand-specific icons if desired.

## Project structure

```text
Gighub-Corporate-Website/
├── public/
├── src/
│   ├── lib/supabase.js
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── supabase/migrations/
├── index.html
├── package.json
└── README.md
```
