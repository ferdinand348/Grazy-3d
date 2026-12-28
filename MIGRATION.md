# Grazy3D – GitHub Pages migration

This branch is a staging deployment. The existing `main` branch and current production host are intentionally untouched.

## Hosting
- Static frontend: GitHub Pages via `.github/workflows/pages.yml`
- Order and inquiry API: AppDeploy app `grazy3d-shop-hdnqgb`
- Domain: keep `grazy3d.eu` on its current DNS target until the staging site and real browser checkout test pass.

## Before launch
1. Enable GitHub Pages in repository Settings → Pages → Build and deployment → GitHub Actions.
2. Wait for the Pages workflow and open the generated staging URL.
3. Test the API from the actual Pages origin. If browser CORS blocks the AppDeploy API, do not switch DNS; configure an approved proxy/API origin first.
4. Submit a controlled test order and inquiry, then verify both records in the AppDeploy owner dashboard.
5. Complete and legally review Impressum and Datenschutzhinweise. Existing pages contain TODO placeholders and are not launch-ready.
6. Confirm all product prices, shipping charges, availability, materials, and product photos.
7. Only then configure the custom domain and change DNS at STRATO. Keep the previous host available for rollback.

Checkout attempts the AppDeploy API first and falls back to a prefilled email if the browser cannot reach the API. A fallback email is not an order record until it is actually sent.
