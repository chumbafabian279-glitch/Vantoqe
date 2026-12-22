# Vantoqe authentication and cloud persistence requirements

Status: approved product requirements; implementation and end-to-end verification are still pending.

## Required sign-up and sign-in experience

- **Registration requires only a display name, a unique username, and a password.**
- **Do not show an email-address field during account creation or on the normal login screen.**
- **Returning users sign in with username and password only.** Email must not be used or displayed as the primary login method.
- Email is an optional account-recovery contact only. A user may add it later in account settings; it is not required to create or use an account.
- When a user selects “Forgot password?”, Vantoqe may send a one-time verification/recovery code to the optional email address already added and verified on that account. The user enters the code to verify the recovery request and proceed with a secure password reset.
- Do not ask for an email address as part of ordinary sign-in or account creation. If no recovery email has been added, provide a safe alternative recovery path rather than making email mandatory.
- Google and Apple sign-in are optional alternatives when configured in Supabase.
- Do not add WhatsApp authentication or WhatsApp account linking as part of this work.
- Keep the existing Vantoqe prototype UI, layout, and warm/cream visual design. Make only the changes needed for the agreed authentication experience.

## Authentication implementation and compatibility

- Implement username/password authentication through a secure, tested approach compatible with Supabase Auth.
- Supabase's standard password sign-in accepts email or phone, not username directly. Do not simply pass a username as an email, and do not add an insecure public username-to-email lookup endpoint.
- Never expose the Supabase service-role key or other privileged credentials in browser code, HTML, JavaScript bundles, or GitHub.
- Design a safe internal authentication identifier or trusted server-side flow that supports username login without exposing a user's optional recovery email address.
- Plan migration for existing email-based accounts so existing users are not locked out. Do not silently change existing accounts' login identifiers or passwords.
- Enforce username uniqueness and normalize usernames consistently.
- Avoid exposing account-existence information through unauthenticated endpoints; use generic credential errors and appropriate rate limiting.
- Recovery codes must be short-lived, single-use, rate-limited, and securely verified. Never store or log plaintext recovery codes.
- Google and Apple OAuth remain optional and use provider configuration in Supabase.
- Show clear errors for invalid credentials, duplicate usernames, unavailable providers, expired/invalid recovery codes, and network failures.
- Do not silently create duplicate profiles when an OAuth user signs in for the first time.

## Session and cloud-data persistence requirements

- Configure Supabase Auth to persist sessions across browser refreshes and restore sessions on app startup.
- Wait for session restoration and cloud-state hydration before treating a returning user as a new/empty account.
- Load the signed-in user's profile and saved app state from Supabase.
- Save changes to the authenticated user's cloud record using row-level security (RLS).
- Ensure the initial default UI state cannot overwrite a user's existing cloud state before the cloud load has completed.
- Refreshing the page must not reset or erase account data. Data may be fetched again after refresh, but saved content must remain intact.
- Keep users signed in after refresh unless they explicitly sign out or their session expires/revokes.
- Handle save errors visibly and avoid reporting a save as successful until Supabase confirms it.
- Verify profile data, posts/app state, and settings independently. Do not assume storing JSON app state also stores uploaded image/video files.

## Media storage requirements

- Verify that a Supabase Storage bucket exists for user media before claiming uploads are cloud-backed.
- Store media files in Supabase Storage and save their storage paths/metadata in the database.
- Apply Storage policies so users can only write/delete their own private files, while public content is served according to the product's intended visibility.
- Confirm uploaded media remains available after refresh and on another signed-in device.

## Security and release checks

- Review and test RLS policies for profiles, user app state, and media storage.
- Keep privileged keys in Supabase Edge Function secrets only.
- Test registration without email, username/password sign-in, adding an optional recovery email, requesting a recovery code, verifying the code, completing a password reset, Google OAuth, Apple OAuth, sign-out, session restoration, refresh, and cross-device data loading.
- Test that one user cannot read or modify another user's private records.
- Preserve existing prototype behavior and styling outside the agreed authentication/persistence changes.
- Deploy the application only after the relevant checks pass.

## Acceptance criteria

1. A user can register using a display name, username, and password without being shown or asked for an email address.
2. A returning user can sign in using username and password only; the normal login screen does not show an email field.
3. A user may optionally add and verify an email address later for account recovery.
4. The email is used for recovery only: Vantoqe sends a one-time code after the user chooses “Forgot password?”, and the user enters the code to continue password reset.
5. Users without a recovery email are not forced to provide one during normal account creation or sign-in.
6. Google and Apple are optional sign-in choices when configured.
7. Existing email-based accounts have a safe migration path and are not locked out.
8. A returning user remains signed in after a normal page refresh.
9. Existing cloud-saved profile and app data reappear after refresh and on another device.
10. Refreshing never replaces existing saved data with empty/default state.
11. No privileged Supabase key is present in client-side code or the public repository.
12. The existing Vantoqe design remains intact.
