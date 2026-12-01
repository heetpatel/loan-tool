# Loan Tool

Phone-first loan information site for Fingameon publishers. Built with Next.js (App Router) and exported as a static site.

- **Loan info quiz** (`/find`): 6 quick questions, then an estimated EMI, likely loan fit and matching banks. It is an estimate only; the site is not a lender.
- **Bank directory** (`/banks`): 30 popular banks in India, USA, UK, UAE, Canada and Australia.
- **Guides** (`/guides`), **EMI and SIP calculators** (`/tools`), **money quiz** (`/quiz`).
- **Trust pages**: `/about`, `/contact`, `/affiliate`, `/terms` (also `/terms-condition`), `/privacy` (also `/privacy-policy`). The legal pages have Indian User and Non-Indian User tabs.

## Before going live

1. Set your domain in `lib/site.js` (`url`), or set the `NEXT_PUBLIC_SITE_URL` environment variable.
2. Add your contact email in `lib/site.js` (`email`). The Contact, Privacy and Terms pages use it.
3. Put your publisher ID in `public/ads.txt` and delete the comment line.
4. Paste your AdSense unit inside the `Ad` component in `components/ui.js`. That one place covers every slot. Add the AdSense script tag in `app/layout.js`.
5. In AdSense, turn on a Google-certified consent message (Privacy & messaging → European regulations) for EEA, UK and Swiss visitors.

## Run and build

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static files in ./out, upload anywhere
```

## AdSense rules this site follows

| Rule | How the site handles it |
| --- | --- |
| No ads on screens without publisher content, or on navigation-only screens | No ads on loan-quiz question steps, Tools, Guides or Banks index pages, or legal pages |
| Ads must not exceed content | 1–2 slots per page, always placed between paragraphs of real content |
| No ads where they could cause accidental clicks | Slots are never directly next to buttons, sliders, the CTA or the bottom tab bar; 28px spacing |
| Label ads only "Advertisement" or "Sponsored Links" | Every slot is labelled "Advertisement" |
| No floating, sticky-overlay or pop-up ads; no auto-refresh | None used |
| Paid traffic must land on a page that matches the ad | Use `/find`, `/tools/emi-calculator/` or a guide as landing pages, with ad text that matches them |
| Privacy policy must disclose Google cookies and opt-out | Included on `/privacy` with links to Ads Settings and aboutads.info |

## Traffic sources (arbitrage and apps)

- **Paid traffic:** use only real ad networks that show where visitors come from. Never use paid-to-click, autosurf, traffic exchanges, pop-unders or bots. Track each source separately (for example with UTM tags or AdSense URL channels) and stop any source with unusual click rates.
- **Google Ads as a traffic source:** Google Ads rejects destinations "designed for the primary purpose of showing ads". Keep landing pages content-first, as they are here.
- **Traffic from a loan EMI app:** open the site in Chrome Custom Tabs or a Trusted Web Activity (Android), or the system browser. A plain WebView may show AdSense only if the app registers it through the Google Mobile Ads SDK's WebView API for Ads.
- **Ad clicks:** never ask users to click ads, and don't reward them for it. Publishers must not click their own ads.

## Where to edit

| What | File |
| --- | --- |
| Site name, domain, email, operator | `lib/site.js` |
| Ad slot | `components/ui.js` → `Ad` |
| Legal text | `lib/legal.js` |
| Articles, quiz, tips | `lib/content.js` |
| Banks and countries | `lib/banks.js` |
| Colours | `app/globals.css` |

Bank details are general information. Check each bank's official site before publishing changes.
