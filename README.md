# Crazy 3D

Static storefront built with Vite and published using GitHub Pages.

## Publishing
GitHub Actions runs the TypeScript check and Vite production build, then publishes the `dist` folder to GitHub Pages on pushes to `main`.

In repository settings, set **Pages → Build and deployment → Source → GitHub Actions** if it is not already enabled. Add the custom domain `grazy3d.eu` in Pages settings and configure the DNS records GitHub provides.

## Contact and requests
The static site opens the visitor's email application for order, custom project, and print requests. Update `CONTACT_EMAIL` in `src/main.ts` if the business contact address changes. Uploaded 3D files must be attached manually to the email.

## Limitations
There is no online payment, server-side order storage, or private manager dashboard. GitHub Pages is static hosting; it cannot securely store private uploads or protect manager data. Do not put secret keys or private customer information in this repository.
