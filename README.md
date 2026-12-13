# Legend Maker (working name)

The Goodwookie Productions portrait app for iPhone and Android. A customer
uploads a photo of one adult (themselves, a gift, or someone who has passed),
picks a persona (the Monarch, the Rock Star, the Movie Star...), and orders the
artwork through the goodwookie.com store and Printful.

Copied from the Design Your Pet app (`createyourpetappo`, commit 0aa4802,
16 Nov 2026) and shares its backend, limits, store and checkout.

- Product rules and what is still to do: [`docs/app-spec.md`](docs/app-spec.md)
- Backend API, with what the website must add: [`docs/backend-api.md`](docs/backend-api.md)
- The name lives in `src/brand.ts` and `app.json`.

## Run it

```sh
npm install
npx expo start
```

Without configuration the app runs on the built-in mock backend
(`src/api/mock.ts`). For the real website set EXPO_PUBLIC_API_BASE_URL and
EXPO_PUBLIC_DESIGN_APP_KEY; tester and store builds stop with a notice if the
address is missing, so they can never take orders on the mock.

## Checks

```sh
npm test
npm run typecheck
npm run lint
```

## Closed testing

Builds run from GitHub Actions (Android test build, iOS TestFlight build). What's
done and what's left is in [`docs/closed-test-checklist.md`](docs/closed-test-checklist.md);
store text and form answers are in [`docs/store-listing.md`](docs/store-listing.md).
