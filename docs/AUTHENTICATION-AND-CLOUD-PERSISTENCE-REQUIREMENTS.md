# Vantoqe authentication and cloud persistence requirements

Status: approved product requirements; implementation and end-to-end verification are still pending.

## Required sign-up and sign-in experience

- **Registration requires only a display name, a unique username, and a password.**
- **Do not show an email-address field during account creation or on the normal login screen.**
- **Returning users sign in with username and password only.** Email must not be used or displayed as the primary login method.
- Email address and phone number are optional account-recovery contacts only. Users may add either or both later in Account settings under a clearly labelled “Recovery options” section. Neither contact method is required to create an account or log in.
- Account settings must show separate controls to add, verify, update, and remove a recovery email address and recovery phone number. Show each method's verification state (for example, “Not added”, “Pending verification”, or “Verified”) without exposing either contact publicly on a creator profile.
- Verify a newly added or changed email address with a one-time code sent to that email. Verify a newly added or changed phone number with a one-time SMS code sent to that number. Do not mark a method as usable for recovery until its code has been successfully verified.
- When a user selects “Forgot password?”, allow them to choose an available verified recovery method. Send a one-time recovery code to the selected verified email or phone number; the user enters the code before proceeding with a secure password reset. Do not reveal whether a username/account exists to an unauthenticated requester.
- If only one recovery method is verified, offer that method. If both are verified, let the user choose. If neither is configured, provide a safe alternative recovery path rather than making email or phone mandatory.
- Do not ask for an email address or phone number as part of ordinary sign-in or account creation. Recovery contacts must not become the primary username/password login identifier.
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
- Recovery and contact-verification codes must be short-lived, single-use, rate-limited, and securely verified. Never store or log plaintext recovery codes. Apply resend cooldowns and attempt limits, and use generic responses to reduce account enumeration.
- Keep recovery contacts private. Do not store them in public profile fields, user-editable metadata used for authorization, or the public app-state JSON. Prefer Supabase Auth's supported verified contact mechanisms or a protected server-side recovery-contact store. Never expose privileged keys in the client.
- Phone recovery requires an SMS provider configured and tested in Supabase (including delivery to the user's region); do not show “verified” or claim SMS recovery works until provider delivery and OTP verification have been tested.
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
3. A user may optionally add and verify an email address and/or phone number later in Account settings under “Recovery options”.
4. Verified email and phone are used for recovery only, not ordinary username/password login. A user can choose a verified method after selecting “Forgot password?” and must enter the one-time code sent to that method before resetting the password.
5. Users without a verified recovery email or phone are not forced to provide one during normal account creation or sign-in.
6. Google and Apple are optional sign-in choices when configured.
7. Existing email-based accounts have a safe migration path and are not locked out.
8. A returning user remains signed in after a normal page refresh.
9. Existing cloud-saved profile and app data reappear after refresh and on another device.
10. Refreshing never replaces existing saved data with empty/default state.
11. No privileged Supabase key is present in client-side code or the public repository.
12. The existing Vantoqe design remains intact.
