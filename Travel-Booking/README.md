# Wanderly — Travel Booking Website

A multi-page frontend travel booking demo built with HTML5, CSS3, Vanilla JavaScript and LocalStorage.

## Run locally
1. Extract the ZIP.
2. Open `index.html` in a browser. For best results, use VS Code Live Server.
3. Explore destinations/packages, create a booking, then refresh to verify that it persists.
4. Visit **My Bookings** to inspect, print, or cancel eligible reservations.

## Pages
- `index.html` — home, trip search, featured destinations/packages
- `destinations.html` — searchable and filterable destination directory
- `packages.html` — package search, filters, sorting and itinerary details
- `bookings.html` — booking form and reservation management
- `booking-details.html` — reference-based booking lookup and printable details

## Shared files
- `style.css` — responsive styles and UI components
- `data.js` — sample destination and package data
- `script.js` — shared helpers, modal, LocalStorage and booking utilities
- `home.js`, `destinations.js`, `packages.js`, `bookings.js`, `booking-details.js` — page-specific logic

## Important demo limitation
This is a complete frontend prototype. It stores reservations in the current browser's LocalStorage only; it does not provide user accounts, a server database, real inventory availability, payment processing, email confirmations, or issued travel tickets. Sample photography is loaded from Unsplash and therefore requires internet access.
