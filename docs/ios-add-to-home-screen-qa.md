# iOS / iPadOS "Add to Home Screen" QA Checklist

Run this manually on a real device after any change to favicons, Apple touch icons, or `site.webmanifest`.

## Setup

- [ ] Open the published site in **Safari** (not Chrome — only Safari triggers Apple icon caching on iOS).
- [ ] Confirm you are on the latest deploy (hard reload).

## Add to Home Screen

- [ ] Tap the Share button → **Add to Home Screen**.
- [ ] Confirm the suggested icon is the brand "K" mark, not a screenshot of the page.
- [ ] Confirm the suggested title is "Kindness Biz" (from `short_name` in `site.webmanifest`).
- [ ] Tap **Add**.

## Home Screen verification

- [ ] Icon appears with the navy background and centered "K" — no white border, no rounded-corner clipping artifacts.
- [ ] Icon is crisp on Retina (no blur — confirms 180×180 `apple-touch-icon.png` was served).
- [ ] Long-press the icon and verify the label matches `short_name`.

## Launch behavior

- [ ] Tap the icon and confirm the app opens.
- [ ] Status bar tint matches `theme_color` (#1a2238).
- [ ] Splash background matches `background_color` (#fdfcf8).

## Devices to cover

- [ ] iPhone (any model with iOS 16+).
- [ ] iPad (any model with iPadOS 16+).
- [ ] If possible: one older iPhone (iOS 14/15) to confirm fallback `favicon.ico` still works.

## Regression triggers

Re-run this checklist any time you change:

- `public/apple-touch-icon.png`
- `public/site.webmanifest`
- `<link rel="apple-touch-icon">` or `<meta name="theme-color">` in `src/routes/__root.tsx`
