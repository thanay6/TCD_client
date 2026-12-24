# Technical Consultant Directory

A responsive React frontend for the BusinessLabs Technical Consultant Directory internship project. It follows the supplied internship guide and summary, including the homepage structure, consultant discovery flow, membership plans, project posting, contact form, and consultation booking.

## Run locally

```sh
npm install
npm run dev
```

## Checks

```sh
npm run lint
npm run build
```

## Frontend structure

- `src/App.jsx` owns page state, consultant filtering, and navigation between screens.
- `src/data/directoryData.js` contains fictional sample consultants, categories, and membership plan details.
- `src/components/` contains the page and shared UI components.
- `src/App.css` contains page and component styles; `src/index.css` contains global styles and design tokens.

The interface includes homepage showcases for new and featured consultants, keyword and category search, filters for skill, location, budget, availability, language, and membership, consultant profiles, monthly/yearly pricing for all eight plans, contact and project forms, and 30-/60-minute consultation booking.

## Demo scope

This repository contains the frontend only. Sample profiles and form submissions are local demo content. User accounts, saved profiles, project/lead storage, calendar availability, payments (Stripe/Razorpay), email automation, and the Claude assistant require backend services and are not connected. Payment and assistant UI clearly identify themselves as demos; no payment credentials should be entered.
