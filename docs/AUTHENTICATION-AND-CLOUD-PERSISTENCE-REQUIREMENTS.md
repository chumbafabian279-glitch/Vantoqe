# Vantoqe authentication and cloud persistence requirements

Status: approved product requirements; implementation and end-to-end verification are still pending.

## Product decisions

- Keep the existing Vantoqe prototype UI, layout, and warm/cream visual design. Do not redesign the app as part of this work.
- Username and password should be the primary registration and sign-in experience.
- Email and password should remain an optional alternative, not a mandatory field for every account.
- Offer Google sign-in as an optional provider.
- Offer Apple sign-in as an optional provider.
- WhatsApp authentication or profile linking is explicitly out of scope for this change.

## Authentication implementation requirements

- Implement username/password authentication through a secure server-side Supabase Edge Function or equivalent trusted backend.
- Never expose the Supabase service-role key or other privileged credentials in browser code, HTML, JavaScript bundles, or GitHub.
- Enforce username uniqueness and validate/normalize usernames consistently.
- Avoid exposing account-existence information through an unauthenticated username lookup endpoint.
- Keep email/password available for users who choose to provide an email address.
- Google and Apple OAuth must be optional and must use provider configuration in Supabase.
- Show clear errors for invalid credentials, duplicate usernames, unavailable providers, and network failures.
- Do not silently create duplicate profiles when an OAuth user signs in for the first time.

## Session and cloud-data persistence requirements

- Configure Supabase Auth to persist sessions across browser refreshes and restore sessions on app startup.
- Wait for session restoration and cloud-state hydration before treating a returning user as a new/empty account.
- Load the signed-in user's profile and saved app state from Supabase.
- Save changes to the authenticated user's cloud record using row-level security (RLS).
- Ensure the initial default UI state cannot overwrite a user's existing cloud state before the cloud load has completed.
- Refreshing the page must not reset or erase account data. Data may be fetched again after refresh, but the saved content must remain intact.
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
- Test new account registration, username sign-in, email sign-in, Google OAuth, Apple OAuth, sign-out, session restoration, refresh, and cross-device data loading.
- Test that one user cannot read or modify another user's private records.
- Preserve existing prototype behavior and styling outside the agreed authentication/persistence changes.
- Deploy only after the relevant checks pass.

## Acceptance criteria

1. A user can register and sign in with a unique username and password without being forced to enter an email address.
2. A user can optionally use email/password.
3. Google and Apple are optional sign-in choices when configured.
4. A returning user remains signed in after a normal page refresh.
5. Existing cloud-saved profile and app data reappear after refresh and on another device.
6. Refreshing never replaces existing saved data with empty/default state.
7. No privileged Supabase key is present in client-side code or the public repository.
8. The existing Vantoqe design remains intact.
