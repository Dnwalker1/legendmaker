# Legend Maker: store listing and store forms (draft, 13 Dec 2026)

Drafts for Don to check and paste in himself. Nothing here has been entered in
Play Console or App Store Connect. Prices are the app's own (src/data/catalog.ts).

## Store text

**App name:** Legend Maker by Goodwookie

**Play short description (80 characters max):**
Turn a photo into a legendary portrait, then get it on a shirt, poster or canvas.

**Apple subtitle (30 max):** Your photo, a legendary portrait

**Full description:**

Put yourself in the spotlight. Legend Maker turns one photo into a one-of-a-kind illustrated portrait: crown yourself The Monarch, take the stage as a Rock Star, or ride out as a Western Legend.

How it works
1. Add a photo of one adult: yourself, someone you're making a gift for, or someone you're remembering.
2. Choose your legend from ten styles: The Monarch, Rock Star, Movie Star, The Champion, Astronaut, Action Hero, Western Legend, Head Chef, Explorer and Renaissance Noble.
3. Add a name if you like, and we draw your portrait in about a minute.
4. See it on a tee, hoodie, poster or canvas, and order it printed and shipped.

Made for gifts and keepsakes
Birthdays, retirements, anniversaries, and portraits in memory of someone special.

Your photo stays yours
Your photo is used only to make your portrait. Portraits you don't order are deleted after 7 days.

Legend Maker is made by Goodwookie Productions, the makers of Design Your Pet.

**Category:** Play: Art & Design. Apple: Photo & Video (secondary: Lifestyle).
**Contact email:** info@goodwookie.com
**Privacy policy:** https://www.goodwookie.com/privacy-policy (after the Legend Maker section is published)

## Google Play forms

**App access:** All functionality is available without special access (no sign-in).
**Ads:** No ads.
**Target audience:** 18 and over only.
**Content rating questionnaire (IARC):** category "All other app types". No violence, sexual content, profanity, drugs, gambling. Users can't talk to or share content with other users. The app sells physical goods (prints and clothing), no digital purchases. Expected rating: Everyone / PEGI 3 or close to it.
**Government, financial, health, news apps:** none apply.

**Data safety (suggested answers):**
| Data type | Collected | Shared | Why | Optional |
|---|---|---|---|---|
| Photos | Yes | No (sent only to service providers) | App functionality | No |
| Name, email, address, phone (at checkout) | Yes | No | Purchase and delivery | Phone optional |
| Purchase history | Yes | No | App functionality | No |
| Device or other IDs (random app ID) | Yes | No | App functionality, fraud prevention (daily limits) | No |

- Encrypted in transit: Yes.
- Users can request deletion: Yes, https://www.goodwookie.com/delete-account
- No analytics, no ads, no location, no contacts.
- Google says data sent to a service provider that processes it for you (Gemini, Printful, Wix) doesn't count as "shared".
- Check before submitting: whether the checkout page counts as in-app collection on Play (it was declared for Design Your Pet; match whatever was used there).

## Apple App Store Connect forms

**App Privacy (suggested):** Data not used for tracking.
- Photos (User Content): App Functionality, not linked to the user.
- Name, Email Address, Phone Number, Physical Address (Contact Info): App Functionality (orders), linked to the user.
- Purchase History: App Functionality, linked to the user.
- Device ID: App Functionality, not linked to the user.

**Age rating:** answer None to every content question. Since the app only makes portraits of adults, Don may prefer to set 18+ in App Store Connect; that's his call.
**Encryption:** ITSAppUsesNonExemptEncryption is already false in app.json.

**TestFlight "What to test" and review notes:**
Legend Maker makes an illustrated portrait from a photo of one adult. To test: tap Get started, add a photo of an adult face (or use any stock portrait), choose "It's me" and confirm, pick a style, generate, then choose a product. Checkout opens the goodwookie.com store; testers don't need to buy anything. Photos of children, groups or famous people are refused on purpose. No sign-in.

## Tester welcome note (for Don to send himself)

Thanks for testing Legend Maker! It turns one photo into a portrait in ten styles, from The Monarch to Rock Star.

What to try
- Make two or three portraits with different styles. Use photos of adults only.
- Try a gift or "in memory" portrait.
- Look at the products and the cart. You don't need to place an order.

What to tell us
- Did the portrait look like the person?
- Anything confusing, slow or broken, with a screenshot if you can.

Reply to this email or write to info@goodwookie.com. Thanks for helping!
