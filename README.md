<<<<<<< HEAD
# Maharashtra Tour & Travels

A lightweight Next.js App Router starter for a Maharashtra taxi and tour business.

## Requirements
- Node.js 20.9 or later
- npm

## Run locally
1. Extract the ZIP.
2. Open this folder in VS Code or a terminal.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Copy `.env.example` to `.env.local`.
5. Set the WhatsApp number in `.env.local` using country code, without `+`, spaces or hyphens:
   ```env
   NEXT_PUBLIC_WHATSAPP_NUMBER=919876543210
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```
6. Start the development server:
   ```bash
   npm run dev
   ```
7. Open http://localhost:3000

## Build for production
```bash
npm run build
npm start
```

## Customize before launch
- Replace the sample business text, phone number, email and address.
- Review `src/data/locations.ts` and keep only cities the company actually serves.
- Review `src/data/cars.ts` and update vehicle models and passenger capacities.
- Add real fleet and destination photographs under `public/images/`.
- Update metadata and domain in `src/app/layout.tsx` and `.env.local`.
- Add route-specific landing pages with original, accurate content before publishing.
- Configure Google Search Console and submit `/sitemap.xml`.

## WhatsApp behavior
The website opens WhatsApp with a pre-filled enquiry. The customer must press **Send** in WhatsApp. This is not an automatic booking confirmation or payment system.

## Scope
No backend, database, login, fare calculation, payment gateway or admin panel is included in this starter.
=======
# tourse-travels
>>>>>>> 711eea654debd74cd5bd3f5aada5aa7b494eb4c3
