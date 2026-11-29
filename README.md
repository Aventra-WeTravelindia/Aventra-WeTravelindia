# Aventra – WeTravelIndia

## Run locally
1. Install Node.js LTS.
2. Open this folder in VS Code.
3. Open the integrated terminal.
4. Run `npm install`
5. Run `npm start`
6. Visit http://localhost:3000

Do not use Live Server for this full-stack version. The enquiry forms use the included Node/Express API.

## Edit destinations and prices
Edit `public/packages.js`. Each object is a destination/package card. Change name, region, duration, price, description, image URL and tag. Add more objects by copying one and giving it a unique id.

## WhatsApp
In `public/script.js`, replace `91XXXXXXXXXX` with your WhatsApp number (country code + number, digits only). Also replace the placeholder href in `public/index.html` if you want the fallback link to be correct before JS loads.

## Enquiries
Enquiries are stored in `data/enquiries.json`. This is a starter local-storage approach; keep it private. For production use a database, admin authentication, HTTPS, spam protection and backups.

## Before launch
Replace placeholder contact details, verify every package detail and image, add your privacy policy and business terms, and deploy to a Node.js host with persistent database storage.
