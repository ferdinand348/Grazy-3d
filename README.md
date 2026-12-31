# Grazy 3D

Static storefront built with Vite. The production API runs as Netlify Functions and stores private orders and print files in Netlify Blobs (EU region).

## Required Netlify environment variables

Set these under **Project configuration → Environment variables**, with the **Functions/runtime** scope, then redeploy:

- `STRIPE_SECRET_KEY` — Stripe secret key (`sk_test_...` for tests, `sk_live_...` for real payments).
- `STRIPE_WEBHOOK_SECRET` — signing secret for the Stripe webhook endpoint `https://YOUR-DOMAIN/api/stripe/webhook`.
- `RESEND_API_KEY` — Resend API key for owner notification emails.
- `OWNER_EMAIL` — inbox that receives orders and print requests.
- `EMAIL_FROM` — verified sender, for example `Grazy 3D <bestellung@your-verified-domain>`.
- `MANAGER_ACCESS_CODE` — private manager access code (set as a secret).
- `SITE_URL` — public production URL, e.g. `https://grazy3d.eu`.

Do not commit secret values to GitHub. Stripe webhook events should include `checkout.session.completed` and `checkout.session.async_payment_succeeded`.

## Build

```sh
npm install
npm run check
npm run build
```

Netlify build settings are in `netlify.toml`. GitHub Actions runs the build and type-check on every push to `main`. To enable automatic production publishing, add a repository Actions secret named `NETLIFY_AUTH_TOKEN` (Netlify user settings → Applications → Personal access tokens). The workflow skips the deploy step until that secret exists.
