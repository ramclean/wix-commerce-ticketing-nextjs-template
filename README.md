# The Lughole — headless Wix website

![Template showcase](docs/media/template-showcase.gif)

This repository contains the custom frontend for [The Lughole](https://www.lughole.org), an independent DIY music venue in Sheffield. It uses [Wix Headless](https://dev.wix.com/docs/go-headless) as the business backend while the public-facing frontend is developed as a Next.js application and will be deployed independently on Vercel.

Wix remains the source of truth for events, tickets, products, memberships, inventory, customers, orders, payments and automations. The frontend must use Wix-hosted checkout and must not introduce a replacement database or payment provider.

## Project status

This is an incremental modernization of an existing Wix commerce/ticketing starter. The first milestone is an integration audit and proof of concept, not a destructive rewrite. Read the project documentation before making architectural changes:

- [`docs/AUDIT.md`](docs/AUDIT.md)
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)
- [`docs/WIX_INTEGRATION.md`](docs/WIX_INTEGRATION.md)
- [`docs/IMPLEMENTATION_PLAN.md`](docs/IMPLEMENTATION_PLAN.md)
- [`docs/MIGRATION.md`](docs/MIGRATION.md)
- [`AGENTS.md`](AGENTS.md)

## Local Development

Prerequisites:

1. Confirm the Wix Headless client belongs to the Lughole project and that Wix Events and Stores/eCommerce are enabled.
2. Add localhost and preview domains to the Wix allowed redirect domains before testing hosted checkout.

Set up environment variables to consume Wix Headless APIs:

1. In the repository root, create a file for local environment variables:
   ```sh
   cp .env.example .env.local
   ```
2. In `.env.local`, set `NEXT_PUBLIC_WIX_CLIENT_ID`. Do not commit `.env.local` or any secret.

Run the development server:

1. Run either:

   ```sh
   yarn dev
   ```

   or

   ```sh
   npm i
   npm run dev
   ```

2. Open http://localhost:3000 in your browser. The app can render only its fallback state until a Wix client ID is supplied.

Edit the application:

- Start editing the homepage by modifying **app/page.tsx**. The page auto-updates as you edit the file.
- Edit any other page using the pattern **app/page.tsx**. For more information, see [Defining Routes](https://beta.nextjs.org/docs/routing/defining-routes) in the Next.js documentation.

# Deployment

The target host is Vercel. Use a temporary Vercel domain during development. Do not change the production domain or DNS until the migration checklist has been completed and explicitly approved.

The minimum environment variable is `NEXT_PUBLIC_WIX_CLIENT_ID`. See [`.env.example`](.env.example) for the documented contract. Server-only credentials are optional and must never be exposed to the browser.

# Learn More

To learn how to customize the template and add more functionality using Wix APIs, see the [Wix JavaScript SDK reference](https://dev.wix.com/api/sdk).

This template is written in [Next.js](https://nextjs.org/docs) 13 using the [Next.js App Router](https://nextjs.org/docs/app).

To learn more about Next.js, see:

- [Next.js documentation](https://nextjs.org/docs): Learn about Next.js features and APIs.
- [Learn Next.js](https://nextjs.org/learn): An interactive Next.js tutorial.

Additionally, this template uses the following libraries and features:

- [React Server Components](https://nextjs.org/docs/advanced-features/react-18/server-components)
- [TypeScript](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html)
- [TanStack Query v4](https://tanstack.com/query/latest)
- [Tailwind CSS](https://tailwindcss.com/)
- [Flowbite](https://flowbite.com/)
- [Wix client SDK](https://dev.wix.com/api/sdk/introduction)

# Wix integration

The original starter reference remains in [`docs/integration-guide.md`](./docs/integration-guide.md). The Lughole-specific integration contract is in [`docs/WIX_INTEGRATION.md`](./docs/WIX_INTEGRATION.md).
