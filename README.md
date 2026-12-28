# Maison Cedar

A bilingual cafe and restaurant website built with Next.js App Router, TypeScript, and Tailwind CSS. The demo includes separate pages for the home, menu, online order, table booking, gallery, about, and contact/map experience.

## Run locally

Requirements: Node.js 20.9 or later and npm.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. To make a production build, run `npm run build`, then `npm start`.

## Demo behavior

- Use the language control in the header to switch between English (LTR) and Arabic (RTL). The choice is saved in local storage.
- Filter Cafe and Restaurant menu items by category, then add items to the order. The cart persists in local storage and calculates an example 11% VAT.
- Submit the table request form to see client-side validation and a demo confirmation. Booking details are not sent to a restaurant.
- Place a demo order to see the confirmation state. No payment or kitchen order is processed.
- Open gallery images in the lightbox. Contact details and the embedded map are sample business information.

## Demo content and assets

Maison Cedar, its menu, location, hours, and contact details are fictional sample content. Food and venue photography is loaded from Unsplash URLs, Google Fonts are loaded remotely, and the map is an embedded Google Maps view. Replace these with approved business information and licensed assets before production. There are no customer reviews or testimonials.

## Routes

- `/` Home
- `/menu` Cafe and restaurant menus
- `/order` Demo cart and order confirmation
- `/booking` Table request form
- `/gallery` Photo gallery
- `/about` About Maison Cedar
- `/contact` Address, hours, phone, and map