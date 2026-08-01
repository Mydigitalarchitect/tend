# Tend RevenueCat setup

Project created via RevenueCat MCP on 2026-07-05. Paywall draft via Paywall AI Editor.

## Project

| | |
|---|---|
| **Name** | Tend |
| **Project ID** | `projf4ebe9d0` |
| **Entitlement** | `tend_plus` (`entlfc352fe763`) |
| **Offering** | `default` (`ofrng07a723f654`, current) |
| **Paywall** | `Tend Plus` (`pw03060cdc36534eb6`) — ✅ **published 2026-07-08**, attached to `default` offering · [Builder](https://app.revenuecat.com/projects/f4ebe9d0/paywalls/pw03060cdc36534eb6/builder) |

**Paywall status:** ✅ **published** and live on the current `default` offering. Cards: **Annual** ($rc_annual, pre-selected "Best value") + **Weekly** ($rc_weekly). CTA "Start 7-day free trial" → "No payment due now", with a "Continue with free practice" dismiss link.

> **Paywall fonts:** all text components use the built-in **default system font**. The original design referenced a serif (Lora-style) that wasn't in the project custom-fonts list, which blocked publish with 18 "font not present in custom fonts list" errors. Switched to the default font to unblock. To restore the serif later, upload Lora/Manrope as custom fonts in Branding → Fonts, then reassign and republish.
>
> **Paywall preview prices are placeholders** ($69.99/yr, $2.99/wk shown in the RC builder) until RevenueCat syncs live ASC pricing into the paywall editor. On device the SDK shows the real StoreKit prices ($59.99/yr, $4.99/wk).

## Apps

| Platform | App ID | Bundle / package | Store credentials |
|----------|--------|------------------|-------------------|
| iOS | `app23c3b26329` | `com.theramate.tend` | ASC linked (2026-07-08) |

### App Store Connect

- **App record:** `Tend: Relationship Care` — ASC app ID `6788772889` (name "Tend" was taken; display name to be refined before submission).
- **Bundle ID identifier:** `com.theramate.tend` — registered App ID `9WWBDNJ952` (In-App Purchase capability enabled).
- **In-App Purchase key (StoreKit 2):** reusing team key `M4YJXBW22F` (issuer `0cdc0b83-23f6-4d92-ac8e-4b86d286b991`), shared across the Theramate team apps.
- **App Store Connect API key:** reusing team key `UV283NF33R` (same issuer), for product import / price sync.
- RevenueCat "missing In-App Purchase Key / bundle id" warning cleared; both keys now report `configured: true` in the RevenueCat app record (2026-07-08).

### Subscription products (App Store Connect)

Created 2026-07-08 in the Tend ASC app (`6788772889`):

| Item | ASC ID | Detail |
|------|--------|--------|
| Subscription group | `22217529` | `Tend Plus` (en-US localization set) |
| Weekly subscription | `6788782316` | `com.theramate.tend.premium.weekly` · `ONE_WEEK` · **$4.99** |
| Yearly subscription | `6788782319` | `com.theramate.tend.premium.yearly` · `ONE_YEAR` · **$59.99** |

- **Pricing:** ✅ **done** — USD base ($4.99 weekly / $59.99 yearly) equalized to all **175 territories** (set via ASC UI pricing flow).
- **Free trial:** ✅ **done** — 7-day (`ONE_WEEK`) `FREE_TRIAL` introductory offer on both, all **175 territories** (created via ASC API `/v1/subscriptionIntroductoryOffers`).
- Both products currently `MISSING_METADATA` only because Apple still needs a per-product **review screenshot** (see below).

> **Why subscriptions were created via ASC API + UI, not RevenueCat's "push to store" flow:** RevenueCat's `set-product-store-state` returned `FORBIDDEN.REQUIRED_AGREEMENTS_MISSING_OR_EXPIRED` during initial setup (Apple agreement-gated mutation — separate from key role; key `UV283NF33R` is configured in RevenueCat with App Manager access). Subscriptions were created with the team ASC API key instead. Price-point writes then hit Apple's normal propagation delay for brand-new subscriptions, so **pricing was applied through the ASC UI** (auto-equalized to 175 territories) and **trials via the ASC API** once prices existed. Helper: `my-app/scripts/tend-price-and-trials.mjs`.

> **RevenueCat dashboard sync:** `get-product-store-state` may still return `could_not_check` while products are `MISSING_METADATA` or were created outside RevenueCat's store-push flow — the RC dashboard can lag behind ASC even when credentials are correct. This does **not** affect runtime — the SDK reads prices/trials directly from StoreKit on device.

**Still manual before submission:**
1. Add a subscription **review screenshot** to each product (paywall screenshot from the built app) — clears `MISSING_METADATA`.
2. Submit the IAPs alongside the first app version binary (Apple requires the first subscription to ship with an app version).
3. ✅ ~~Publish the paywall~~ — **done 2026-07-08** ("Tend Plus", attached to `default`).

## Public SDK keys

| Platform | Key |
|----------|-----|
| iOS (production) | `appl_GYaqmyMPaGZcvfRpLnPnVetoBkT` |

Use `EXPO_PUBLIC_REVENUECAT_IOS_KEY` in `tend/` when v2 ships.

## Products

| Store | Product ID | RevenueCat ID | Status |
|-------|------------|---------------|--------|
| App Store | `com.theramate.tend.premium.weekly` | `prodb12d9ee379` | active · attached to `tend_plus` |
| App Store | `com.theramate.tend.premium.yearly` | `prod7437f0ff35` | active · attached to `tend_plus` |
| App Store | `com.theramate.tend.premium.monthly` | `prod926698725b` | **archived** (replaced by weekly) |

**Intro offer:** 7-day free trial on both weekly + yearly (configured in ASC).

## Packages

| Package | Lookup | Products |
|---------|--------|----------|
| `$rc_weekly` (`pkge234118b02a`) | Weekly (position 1) | iOS weekly (`prodb12d9ee379`) |
| `$rc_annual` (`pkgec998387771`) | Annual (position 0) | iOS yearly (`prod7437f0ff35`) |

_Monthly package (`$rc_monthly`) removed 2026-07-08._ Both packages are rendered by the published **Tend Plus** paywall (Annual card pre-selected).

## Paywall UI config

Synced to Tend design tokens (`tend/constants/tendTheme.ts`):

| Token | Value |
|-------|-------|
| accent | `#9B6B7A` |
| accent_muted | `#B8899A` |
| background | `#FBF9F8` |
| background_secondary | `#F5EDED` |
| foreground | `#1A1A1A` |
| success | `#6B8F7A` |
| headline font | Lora (Google Fonts) |
| body font | Manrope (Google Fonts) |

## Figma sync

| Figma frame | RevenueCat |
|-------------|------------|
| PW-1 · Soft paywall | Design reference for Paywall AI prompt |
| PW-RC-1 · RevenueCat paywall | Rendered RC draft screenshot (Flows row y=10800) |

## Client integration (v2)

Port from `my-app/`:

- `react-native-purchases` + `react-native-purchases-ui`
- Entitlement check: `tend_plus`
- `RevenueCatUI.presentPaywallIfNeeded({ requiredEntitlementIdentifier: 'tend_plus' })`
- Placement: after O2 first win (see `monetization-spec.md`)

## Paywall rules (RevenueCat)

- Hide trial CTA when customer ineligible for intro offer → show PW-3 variant in custom UI
- Always offer "Continue with free practice" dismiss

## Webhook (future)

When Supabase ships for Tend, mirror InnerPlay pattern:

- `revenuecat-webhook` edge function
- Entitlement sync to backend
- Idempotency table

See `my-app/docs/REVENUECAT_SETUP.md` for reference implementation.

## Dashboard links

- [Tend project](https://app.revenuecat.com/projects/f4ebe9d0)
- [Products](https://app.revenuecat.com/projects/f4ebe9d0/product-catalog/products)
- [Paywalls](https://app.revenuecat.com/projects/f4ebe9d0/paywalls)
