# Vantoqe + Ionic Capacitor

This branch adds the Capacitor project configuration without replacing the Vantoqe website.

## Important project status

The current repository README describes the app as a prototype whose local/browser storage is not a production backend. Do not treat the mobile wrapper as proof that account data, media, or authentication are safely persisted in Supabase. Confirm and complete the production backend before distributing the app.

## Requirements

- Node.js 24 or newer for Capacitor 9
- Android Studio and Android SDK for Android builds
- Xcode on macOS for iOS builds

## Prepare the native web bundle

```sh
npm install
npm run mobile:prepare
```

The preparation script copies the existing website entry point, styles, application logic, media data, and assets into `www/`. The website source remains at the repository root and is not duplicated by hand.

## Add native projects (one time)

```sh
npx cap add android
npx cap add ios
```

## Sync after website changes

```sh
npm run mobile:sync
```

## Open native projects

```sh
npm run mobile:android
npm run mobile:ios
```

Android builds require Android Studio. iOS builds require macOS and Xcode. The iOS project can be generated on other systems, but building/signing it requires a Mac.

## Vercel

Keep the existing Vercel deployment settings and production branch unchanged while testing this integration branch. The Capacitor wrapper is built from the existing static web app; it does not replace the website deployment.
