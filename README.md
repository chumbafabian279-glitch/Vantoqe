# Vantoqe clickable prototype: source

A mobile-first, single-page prototype of Vantoqe. No build step, no dependencies, no server.
Open `index.html` in a browser (best at phone width). A single-file copy, `vantoqe-prototype.html`, is also provided.

## Files

| File | What it is |
| --- | --- |
| `index.html` | Page shell: header, view container, bottom nav, Shorts overlay, modal sheet, toast |
| `styles.css` | All styling. Colours, fonts and spacing are CSS variables at the top (light and dark mode) |
| `app.js` | All app logic (about 1,600 lines): data, views, actions, long-press menu, saving |
| `media.js` | Demo videos, posters and soundtrack as data URIs, so the prototype works offline |
| `assets/` | The same demo media as real files, plus the app icons |
| `tools/` | Scripts that regenerate the demo clips and the soundtrack (need Python, Playwright and ffmpeg) |

Fonts (Fraunces, DM Sans, DM Mono) load from Google Fonts. Without a connection the app falls back to system fonts.

## How `app.js` is organised (top to bottom)

1. **Helpers and icons**: `esc`, `fmt`, `ic()` (inline SVG icons), `art()` (generated artwork used instead of image files).
2. **Seed data**: `PPL` (creators), `S.posts`, `S.chs` (challenges), `S.ents` (entries), `S.opps` (open calls), `S.relays`, `S.projects`, `S.shared`, `S.shorts`.
3. **Accounts**: `S.accounts`, `SESSION_KEYS` (state that belongs to one account), `saveSession` / `loadSession` / `activate`, plus guest mode (`enterGuest`, the `GATE` table of actions guests can't do).
4. **Views**: `vHome`, `vExplore`, `vCalls`, `vChallenge`, `vRelay`, `vProject`, `vShared`, `vActivity`, `vMessages`, `vProfile`, `vSettings`, `vAuth`, and the Shorts viewer.
5. **Long-press menu**: `lpOptions` decides which options each kind of content gets (copy, share, save, edit, delete, restrict).
6. **Actions**: the `ACT` object. Every `data-act="name"` in the markup calls `ACT.name`.
7. **Saving**: `stateText`, `restore`, `scheduleSave` (see below).

State lives in one object, `S`. Views are template strings; `render()` redraws the current page. Taps are handled by one delegated click listener.

## Saving

The prototype saves everything (accounts, posts, relays, projects, shared posts and so on) to the browser: first `window.storage` (used inside Claude), otherwise `localStorage`. "Reset prototype data" in Settings clears it. If the demo seed data changes, saved data is ignored once (`SEED_SIG`).
Images are shrunk to small JPEG data URIs. Videos and audio over about 1 MB only last until the page closes.

## Demo account

`chumbafabian` / `vantoqe123`. The prototype opens already signed in as this account.

## Moving this to a real backend

This is a front-end prototype, not production code. Things that must change for the real app:

- **Passwords**: stored in plain text here. Use a real auth provider or hashed passwords and server sessions.
- **Data**: replace `S.*` arrays and `saveNow/restore` with API calls to a database. Natural tables: users, posts, comments, follows, saves, messages, notifications, challenges, entries, votes, relays and turns, projects and roles, shared posts and layers, shorts, restrictions.
- **Files**: uploads become object storage. Videos need streaming, compression and thumbnails.
- **Permissions**: every owner/author rule enforced in the UI (who can edit, delete, restrict) must be re-checked on the server.
- **Notifications and cross-account effects**: `notifyAcct` and `deliver` write straight into another account's state here. In production these become server-side events.

## Regenerating the demo media

```
cd tools
python3 make-clips.py     # writes ./out/c1..c5 .mp4/.webm/.jpg
sh make-audio.sh          # rewrites ../assets/audio/a1.mp3
```
`media.js` embeds those files; rebuild it if you change them.
