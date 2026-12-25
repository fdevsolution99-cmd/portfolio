# FDEV Solutions Pvt Ltd — Company Portfolio

Premium dark-blue responsive React portfolio built with Vite, Material UI, Framer Motion and React Icons.

## Requirements
- Node.js 18.18+ (Node 20 LTS recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```
The production website is generated in `dist/`.

## Deploy to Vercel
1. Push this project to a GitHub repository.
2. Import the repository into Vercel.
3. Framework preset: Vite.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Add `www.fdevsol.com` in Vercel Domains and configure the DNS records Vercel displays at your DNS provider.

## Contact form
The frontend form opens the visitor's default email app using `mailto:hr@fdevsol.com`. It does not store or transmit form submissions to a server. Connect a backend or form service before relying on it for production lead collection.

## Before publishing
- Verify the company address, email and phone details.
- Replace representative project descriptions with approved real case studies and screenshots.
- Add official social media links and a privacy policy if required.
