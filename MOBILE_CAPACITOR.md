# Vantoqe + Ionic Capacitor

This project wraps the existing Vantoqe website with Ionic Capacitor.

## Live Vercel connection

The Capacitor app is configured to load the production website:

- https://my-vantoqe-project.vercel.app

When a new website version is deployed to Vercel, the app loads that version the next time it starts or reloads while connected to the internet. Users do not need a new APK for ordinary website changes.

The app currently depends on an internet connection to load its live website. The bundled `www/` files remain part of the build, but the configured remote URL is the app's web entry point. This is a remote-web wrapper, not an offline-first bundle.

## What still requires an app update

Changes to native Android/iOS code, Capacitor plugins, app permissions, icons, splash screens, or native configuration require a new native build and distribution update. Website changes deployed to Vercel do not.

## Build

Requirements:

- Node.js 24 or newer
- Android Studio and Android SDK for Android builds
- Xcode on macOS for iOS builds

Prepare and sync:

```sh
npm install
npm run mobile:sync
```

Open native projects:

```sh
npm run mobile:android
npm run mobile:ios
```

## Important production checks

Before public distribution, test sign-in, navigation, file uploads, camera/file permissions, external links, push notifications (if added), and payment flows inside the Android WebView. Review app-store rules for remotely hosted web content and provide an appropriate offline/error experience. The current Android workflow produces a debug APK; it is not a signed Play Store release.

The Vercel website and its backend remain separate from the native app package. This connection does not by itself verify Supabase persistence or repair website features.
