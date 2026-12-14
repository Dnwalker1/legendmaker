# Legend Maker: path to closed testing

Written 13 Dec 2026 from the repo, the live goodwookie.com pages and Drive.
Closed testing means Google Play's closed testing track and Apple TestFlight.

## Already done

- The app: photo, who-is-this promise, ten personas, generate, product picker, cart, checkout, My Designs, orders.
- 3:4 portrait art, real persona samples, Legend Maker icon, splash and Android adaptive icon.
- Legend Maker products in the Wix store (tee, hoodie, two posters, canvas), with their IDs in the app.
- Its own EAS project (goodwookies-team/legend-maker), bundle ID and package com.goodwookie.legendmaker, version 1.0.0.
- Website backend tried live on 19 Nov (fixes in b6211ef); the PetDesigns collection has the who-is-this fields; the /legend-maker page is up.
- 44 app tests pass, type check and lint are clean.

## Ready on the closed-test-prep branch (for Don to review)

- eas.json no longer carries Design Your Pet's App Store ID (6828224743). A submit with it would have sent Legend Maker to Design Your Pet's App Store record.
- The app shows a stop screen if a tester or store build was made without the website address, instead of quietly taking fake orders on the built-in mock.
- GitHub Actions: Checks (tests, type check, lint on every push), Android test build (APK, or the Play .aab), iOS TestFlight build. Same pattern as Fetch Dash.
- Legend Maker section for the goodwookie.com privacy policy (docs/privacy-policy.md).
- Store listing text, Play Data safety and content rating answers, Apple App Privacy and age rating answers, review notes and a tester welcome note (docs/store-listing.md).

## Don's steps, in order

1. **Check the live backend still has Legend Maker.** appBackend.js and http-functions.js on Wix were edited for Fetch Dash after Legend Maker was added. On the site, check that the Legend Maker branches (isLegendApp, startLegendDesignForApp, the legend import) are still there. Don't paste the copies in this repo: they're from November and would remove the Fetch Dash routes.
2. **Expo environment variables** on expo.dev (legend-maker > Environment variables), for preview and production: EXPO_PUBLIC_API_BASE_URL = https://www.goodwookie.com and EXPO_PUBLIC_DESIGN_APP_KEY = the DESIGN_APP_KEY value (same key as the other apps; don't rotate it).
3. **GitHub**: add a legend-maker-token environment with the EXPO_TOKEN secret (as Fetch Dash has), then review and merge the branch.
4. **Publish the privacy policy section** on goodwookie.com.
5. **Google Play Console**: create the Legend Maker app (com.goodwookie.legendmaker), fill in the store listing, Data safety, content rating, target audience (18+), ads (no), app access (no sign-in). Run the Android workflow with play_build, upload the .aab to closed testing, add the tester list.
6. **App Store Connect**: create the Legend Maker app record, put its Apple ID in eas.json as submit.production.ios.ascAppId, fill in App Privacy and age rating. Run `eas build -p ios --profile production --auto-submit` once from a computer to set up signing, then the iOS workflow for later builds. Add testers in TestFlight.
7. **Recruit testers.** If the Play account needs it, 12 testers opted in for 14 days in a row before production access, as with the earlier apps.

## Worth deciding, not blocking the test

- The legendmaker repo is public and holds full copies of the website backend files (no keys in them). Making it private, or removing wix-backend/, would match the rule that full backend files stay off public repos.
- The name "Legend Maker" is still marked as the working name in the spec.
- A lawyer's read of the three who-is-this promises before the public launch.
