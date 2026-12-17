# MediBook - Hospital Appointment System

## Live Demo

**[Open MediBook — Live Website](https://hospital-appointment-system-7j0w.netlify.app/)**

The linked Netlify deployment uses the Supabase integration. Deploy this `original-project` branch to the same site to showcase the new local account flow as well.

## About the Project

MediBook is a frontend web application developed using React.js. The main objective of this project is to simplify the process of finding doctors and selecting hospital appointments through a user-friendly interface.

## Features

- Responsive homepage
- Doctor directory
- Doctor search and department filtering
- Detailed doctor profiles
- Appointment booking form
- Appointment confirmation interface
- LocalStorage demo registration, login, logout and booking route guard
- About and Contact pages
- Dynamic routing
- Custom 404 page

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- React.js
- React Hooks
- React Router
- REST API and JSON responses
- Supabase (PostgreSQL, read-only doctor directory)
- Vite
- Git and GitHub
- Netlify

## React Concepts Used

- Functional components
- Props and state
- useState and useEffect
- Conditional rendering
- List rendering
- Dynamic routing
- Event handling
- Form handling
- Reusable components

## How to Run Locally

1. Clone the repository.
2. Open the project folder in VS Code.
3. Run `npm install`.
4. Copy `.env.example` to `.env` and configure the Supabase public project URL and publishable key.
5. Run `npm run dev`.
6. Open the local URL displayed in the terminal.

## Project Scope

This version focuses on frontend development. Doctor information is retrieved using a GET request to the Supabase REST API. The doctor records are illustrative sample data, not verified clinicians or real availability. The appointment confirmation and demo account pages demonstrate frontend functionality without real authentication or persistent appointment storage.

## Future Scope

- Real backend-backed user registration and authentication
- Persistent backend for authentication and appointments
- Patient dashboard
- Real-time appointment availability
- Appointment cancellation and rescheduling

## Doctor REST API setup

1. Create a Supabase project on the free plan and enable the Data API.
2. Run [supabase/setup.sql](supabase/setup.sql) in the SQL Editor to create and seed the read-only directory. It should return 24 records.
3. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` in your local `.env` (see `.env.example`).
4. For Netlify deployment, select the intended branch and configure those same build environment variables, build command `npm run build`, and publish directory `dist`.

The publishable key is intended for use in the browser. Never use the database password, secret key or service-role key in React. Row-level security permits public SELECT only; the browser cannot modify doctor records.

The reusable `useDoctors` hook uses JavaScript `fetch()`, `useEffect`, `useState`, and conditional rendering. App calls the hook once per mount and passes its state to the doctor list, profile and appointment form using props. This is lifting state up: client-side navigation reuses the fetched records in memory; refreshing the browser fetches them again. The demo account and appointment forms remain frontend-only demonstrations; no personal or patient information is sent to Supabase.

The previous local `doctors.json` files have been removed. The SQL setup script retains the reproducible demonstration dataset; the application reads doctor records only from Supabase at runtime.

## Local account functionality

This version includes registration, login, logout and a client-side booking route guard. Register with test name, phone, email and a unique test password of at least 8 characters. Any valid email format is accepted; ownership is not verified. Account profile details and a salted PBKDF2 password verifier are stored in localStorage, never the plaintext password. The session is also stored locally. Account data stays in the current browser; do not enter real patient data or a password used on another service.

This is not secure backend authentication: browser storage and UI route guards can be modified by the user. For an actual service, use backend-backed authentication and authorization.
