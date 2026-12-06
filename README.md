# MediBook — Hospital Appointment System

A Front End Engineering-II college project demonstrating a responsive React single-page application.

## Run locally

Requirements: Node.js 20.19+ or 22.12+ (a supported version) and npm.

```sh
npm ci
npm run dev
```

Open the localhost URL printed by Vite. Use fictional patient details and a separate test password.

```sh
npm run build
npm run preview
npm run lint
node --test qa/appointments.test.mjs
```

## Main features

- 50 illustrative doctor profiles across seven specialties, with search, sort, filters and pagination.
- Choose a doctor, date and time; review, sign in or sign up, then confirm.
- Patient account, protected dashboard, rescheduling, cancellation and deletion of cancelled records.
- Responsive navigation, reusable components, loading and error states, and a 404 page.

## Structure

- `src/Pages/`: route-level pages
- `src/components/`: reusable interface components
- `src/context/AuthContext.jsx`: shared authentication state and custom hook
- `src/services/patientStore.js`: browser-local account and appointment operations
- `public/doctors.json` and `src/data/doctors.json`: matching illustrative doctor data
- `src/styles.css`: shared responsive styles
- `qa/`: repeatable checks
- `vercel.json`: SPA route fallback

## Scope and limitations

This is a frontend demonstration, not a real hospital service. Accounts and appointments are stored in the browser, not a server database. Local password verification uses salted PBKDF2 hashes, but client-side authentication is not a production security boundary. Availability is local, not synchronized between devices. No real reservation, payment or support message is sent. Doctor names, details and images are illustrative; some original images are external and may not load. The interface provides a fallback.

The app uses React, React Router, Vite, JavaScript, CSS, Fetch, browser storage, Context API, and responsive UI. The source can be deployed to Vercel. Review and acknowledge any external resources or assistance as required by the course academic integrity policy.
