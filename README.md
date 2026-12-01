# Loan Tool

Phone-first finance site for Fingameon publishers, built with Next.js (App Router) and exported as a static site.

What's inside:

- **Loan match flow** (`/find`): 6 quick steps (country, purpose, amount, income, job, credit score), then a result with approval chances, estimated EMI and matching banks. It is an estimate only; the site is not a lender.
- **Bank directory** (`/banks`): 30 popular banks in India, USA, UK, UAE, Canada and Australia, each with its own page.
- **Guides** (`/guides`): 11 articles across loans, credit cards, investing and insurance.
- **Tools**: EMI calculator, SIP calculator and a money quiz.
- Legal pages: `/affiliate`, `/terms`, `/privacy`.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

## Build and deploy

```bash
npm run build      # static files go to ./out
```

Upload the `out` folder to any static host or subdomain, or deploy the repo on Vercel or Netlify.

## Where to edit

| What | File |
| --- | --- |
| Ad slots | `components/ui.js` → `Ad` (replace the placeholder div with your ad code) |
| Articles, quiz, tips | `lib/content.js` |
| Banks and countries | `lib/banks.js` |
| Colours and styles | `app/globals.css` |
| Fingameon games box | `components/ui.js` → `GameBox` |

Bank details are general information. Check each bank's official site before publishing changes.
