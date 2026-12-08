# Dharamveer Home Appliance Repair Website

A responsive, single-page React website for AC, refrigerator and washing machine service enquiries in Dakshinpuri and nearby areas, New Delhi.

## Tech stack
- React 18 + Vite
- Bootstrap 5.3 (grid, navbar, buttons and responsive layout)
- Tailwind CSS 3.4 (utility classes, prefixed with `tw-`; Bootstrap-friendly preflight disabled)
- Bootstrap Icons

## Requirements
- Node.js 18 or later
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL shown by Vite, usually `http://localhost:5173`.

## Production build
```bash
npm run build
npm run preview
```
The production website is generated in the `dist/` folder.

## Business details configured
- Name: Dharamveer
- Phone: 9871736986
- WhatsApp: +91 9871736986
- Address: B376 Dakshinpuri, New Delhi
- Coverage wording: Dakshinpuri and nearby areas

## Customisation
- Update phone and WhatsApp details in `src/data.js`.
- Update service descriptions in `src/data.js`.
- Replace `src/assets/technician-poster.jpeg` to use another hero image.
- Main styles are in `src/index.css`.

## Notes
The WhatsApp link opens a pre-filled enquiry. No contact form backend is included. Service availability should be confirmed directly with the technician.
