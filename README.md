# Vantoqe

Vantoqe is deployed as a lightweight web app and prepared for Android/iOS with Capacitor.

## Active application files

| File | Purpose |
| --- | --- |
| `index.html` | Single active HTML entry point and shared app shell |
| `styles.css` | Main responsive application styles |
| `desktop.css` | Desktop layout and messaging adjustments |
| `app.js` | Current application logic, authentication/session handling, routes, Pass the Piece, Live and Shorts |
| `media.js` | Media assets used by the app |
| `messaging.js` | Messaging, inbox, conversations and story-related messaging UI |
| `assets/` | Current app icon and media assets |
| `site.webmanifest`, `favicon.svg` | PWA metadata and app icon |
| `capacitor.config.ts`, `scripts/prepare-mobile.mjs` | Native mobile packaging configuration |

The production page loads the current app files directly. Do not add a second app shell or duplicate the application logic inside another HTML file.

## Backend

The app connects to the Vantoqe Supabase project for authentication, persistence, storage and server functions. Keep database migrations, policies, functions and storage buckets intact when cleaning up frontend files.

## Mobile builds

Run `npm run mobile:prepare` to copy the current web app into `www/` for Capacitor. Then run `npx cap sync` before opening the Android or iOS project.

GitHub Actions validates JavaScript syntax and prepares the Capacitor Android project when active app files change.

## Deployment

The `main` branch is the production source for Vantoqe on Vercel. Keep one production entry point: `index.html`.
