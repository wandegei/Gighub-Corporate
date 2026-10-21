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

1. Extract this folder.
2. Open a terminal in the `Gighub-Corporate-Website` directory.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

The production site is generated in `dist/` and can be deployed to a static hosting provider such as Vercel, Netlify, or a suitable web host. Configure SPA fallback/rewrite to `index.html` so direct navigation to routes such as `/about` and `/blog` works.

## Before launch — important owner configuration

1. Confirm the official Gighub logo and brand guidelines. The current wordmark is a temporary text-based mark based on the dark navy/orange brand direction seen in the supplied application.
2. Confirm official contact email, phone number, and business location. The contact page currently includes `hello@gighub.ug` as a placeholder that must be verified before publishing.
3. Add each official social media URL in `src/App.jsx` in the `socialLinks` array. Unconfigured links are intentionally hidden.
4. Approve and fact-check all company copy and sample blog articles.
5. Replace the draft Privacy Policy and Terms & Conditions with owner-approved legal documents.
6. The contact form currently opens the visitor's default email app with a prepared message. It does not directly store or transmit submissions. Connect a server-side email/form service before launch if direct web submission is required.
7. Blog articles are currently static starter content. A CMS or protected admin interface is not included in this standalone starter project.
8. External imagery is loaded from Unsplash and Google Fonts are loaded from Google Fonts; replace these with licensed/approved assets if required.

## Social links

The footer supports Facebook, Instagram, LinkedIn, YouTube, WhatsApp, Telegram, TikTok, X, Pinterest, Threads, and Snapchat. Each should be configured with the correct official URL before launch. Icons for a few platforms currently use a generic globe icon and can be replaced with brand-specific icons if desired.

## Project structure

```text
Gighub-Corporate-Website/
├── public/
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
└── README.md
```
