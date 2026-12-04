# Lughole repository audit

**Audit date:** 4 December 2026  
**Repository:** `ramclean/wix-commerce-ticketing-nextjs-template`  
**Branch audited:** `main` at commit `33dbac4`

## Executive summary

The repository is a working Wix commerce and ticketing starter that has already
been adapted with Lughole content and styling. It is not a blank application:
it contains event listings and detail pages, ticket selection and reservation,
Wix Stores product pages, a Wix-backed cart, Wix-hosted checkout redirects,
member login UI and Playwright coverage.

The central refactor should be incremental. The current Wix calls are valuable,
but they are spread across pages, hooks and components, the server and browser
clients do not expose the same modules, and visitor-token handling is too
fragile for a production Vercel deployment. The safest first milestone is a
read-only integration proof of concept and a dedicated Wix integration layer;
visual redesign should follow that milestone.

## Baseline verification

Dependencies were installed locally without adding credentials or calling
production Wix data. The current build:

- compiles successfully;
- passes TypeScript checking during the Next build;
- reports legacy configuration warnings (`experimental.appDir` and unsupported
  PostCSS configuration field);
- reports raw `<img>` warnings in several components; and
- attempts Wix API calls while collecting static parameters for event and
  product routes. With no `NEXT_PUBLIC_WIX_CLIENT_ID` configured, those calls
  fail with Wix SDK token-fetch errors. The build still finishes route output,
  but this is not a valid production build check until environment variables
  and a safe Wix project are available.

The installed dependency tree is substantially newer than the package ranges
look: for example, it resolves Next 13.5.7, React 18.3.1, `@wix/sdk` 1.13.0,
`@wix/ecom` 1.0.778, `@wix/events` 1.0.297 and `@wix/stores` 1.0.238.
`npm audit --omit=dev` reported 104 advisories in the installed tree (1 low,
4 moderate, 92 high and 7 critical). The suggested full fix includes a major
Next upgrade, so dependency remediation must be tested as a separate, reviewable
change rather than applying `npm audit fix --force` blindly.

## Current architecture

| Area | Current implementation | Assessment |
| --- | --- | --- |
| Framework | Next.js 13 App Router, React 18, TypeScript 4.8 | Functional but overdue for a compatibility-led upgrade. |
| Styling | Tailwind CSS plus Flowbite/Flowbite React and custom CSS | Reusable existing visual language; keep initially. |
| Wix client | `app/hooks/useWixClientServer.ts` and `app/components/Provider/ClientProvider.tsx` | Duplicated and inconsistent module configuration. |
| Visitor auth | Middleware creates visitor tokens and stores a refresh-token cookie | Needs rotation, secure cookie attributes and a clearer server/browser boundary. |
| Events | `@wix/events`: event queries, available tickets, reservation and redirect | Core flow exists; live availability and error states need hardening. |
| Store | `@wix/stores`: product/collection queries and product detail pages | Core catalog exists; pagination, categories and membership behavior need verification. |
| Cart | `@wix/ecom` current-cart hooks and client-side React Query | Functional pattern, but cart operations are browser-coupled and need a stable session strategy. |
| Checkout | Wix Redirects API for eCommerce and Events | Correct overall direction; success handling must not infer payment from a return alone. |
| Content | Mostly hardcoded venue pages and assets; Wix event/product data is live | Decide which frequently changing venue content belongs in Wix CMS. |
| Hosting | Netlify configuration and template Vercel references | Vercel is the target; deployment configuration still contains template names. |
| Tests | Playwright E2E and screenshots for the original template | Useful starting point, but screenshots are stale for Lughole and tests need Wix-safe fixtures. |

## Existing routes and functionality

- `/` fetches a small set of collections/products and future event data.
- `/events/[slug]` fetches an event, available ticket definitions and schedule
  items, then creates a Wix Events reservation and checkout redirect.
- `/shop` fetches published products.
- `/product-page/[slug]` fetches a product and renders variant/options UI.
- `/cart` and the sidebar use Wix Current Cart for add, update, remove and
  checkout operations.
- `/api/quick-buy/[productId]` creates a one-product eCommerce checkout.
- `/api/redirect-to-checkout` creates a Wix-hosted eCommerce redirect session.
- `/stores-success` reads an order ID and displays the returned Wix order.
- `/events-success` displays a generic event purchase confirmation.
- `/past-events` is incomplete: it calculates a future-event collection but
  passes images from the unfiltered event collection to the gallery.
- Login and sign-up use Wix member authentication directly in the browser,
  including a reCAPTCHA component.

## Findings

### High priority

1. **Visitor session handling is split across incompatible boundaries.** The
   middleware, browser provider and server client each construct or persist
   tokens differently. The refresh token is readable by JavaScript, is not
   marked `HttpOnly`, and the middleware does not persist rotated tokens. Wix's
   current visitor guidance says tokens should be renewed and stored so carts
   and reservations survive reloads.
2. **The build performs live Wix work during static parameter generation.** Both
   event and product routes call Wix from `generateStaticParams()`. This makes a
   build depend on credentials, network access and live catalog state. The target
   application should use dynamic rendering or explicit ISR for live Wix data,
   and only pre-render known safe data when configured.
3. **Wix integration code is scattered and duplicated.** Components import Wix
   SDK modules directly, while the two client factories expose different module
   sets. This makes API upgrades and permission review difficult.
4. **Rich text is inserted with `dangerouslySetInnerHTML` in events and product
   components without an explicit sanitisation policy.** Wix-managed HTML must
   be treated as untrusted input at the frontend boundary.
5. **Error handling is inconsistent.** Several server pages catch errors and
   return empty data, hiding outages from users and operators. Checkout errors
   are partially matched by a single Wix error code and otherwise discarded.

### Medium priority

1. Queries use fixed limits (10, 20 or 100) and do not implement pagination.
2. Upcoming/past event filtering is done in JavaScript after broad queries;
   query filters and explicit published/registration states should be used where
   supported.
3. `quick-buy` accepts JSON query parameters and quantity without schema
   validation or a clear upper bound.
4. The root layout forces all pages dynamic, while the site has a mix of
   cacheable catalog content, live inventory and session-specific cart data.
5. Metadata is largely static. Event/product metadata, canonical URLs, sitemap,
   robots policy and structured data are not yet implemented.
6. `next.config.js` retains the removed `experimental.appDir` option and the
   image configuration uses the older `domains` form.
7. CI still installs Node 16, uses template Netlify/Vercel names and does not
   provide a modern build/type/lint gate for the Lughole repository.
8. Both `package-lock.json` and `yarn.lock` are present while the package
   manifest declares Yarn. The project should choose one package manager and
   keep one authoritative lockfile.

### Lower priority / quality

- Several components use raw `<img>` instead of `next/image`.
- There are nested interactive elements in the shop card markup.
- There are `@ts-ignore` comments around Wix address data.
- Hardcoded homepage copy, membership route assumptions and social URLs should
  be moved to typed content configuration or Wix CMS where staff need to edit
  them.
- The repository is still named after Wix's generic template rather than the
  Lughole application.

## Compatibility assessment

The resolved SDK still contains the core methods used by the app: product and
collection queries, Wix Events queries, available-ticket lookup, event
reservation, Current Cart operations, eCommerce checkout creation and Redirects
API sessions. Wix's current Headless documentation continues to describe the
same high-level visitor-token, reservation and hosted-checkout flows.

Compatibility is not yet proven against the client's actual Wix project. The
following must be verified with a client ID and a non-production-safe test
configuration:

- the project has Wix Events, Wix Stores/eCommerce and Redirects capabilities;
- the OAuth client is allowed to use the required visitor/member operations;
- all Vercel preview and temporary domains are registered as allowed redirect
  domains;
- Lughole memberships are genuinely Wix Store products and not a separate
  pricing-plan or custom automation flow;
- ticket reservation and store checkout remain separate in the current setup;
- the order success callback includes a trustworthy order identifier and the
  order can be read under the current visitor/member context; and
- existing Wix automations, confirmation email templates and check-in flows are
  unchanged.

## Required credentials and permissions

No credentials are required to write the documentation or refactor local
boundaries. The integration proof of concept needs:

- `NEXT_PUBLIC_WIX_CLIENT_ID` for visitor/member access;
- Wix Headless project access to confirm enabled business solutions and OAuth
  permissions;
- allowed redirect domains for localhost, Vercel preview and temporary Vercel
  production URLs; and
- a safe test event/product or an explicit approval to use real catalog reads.

An admin client secret or API key is not required for the initial visitor-facing
catalog, cart and hosted-checkout proof of concept. It must not be added merely
because the old Netlify template mentions a refresh token.

## Recommended next step

Implement the dedicated integration layer and a read-only Wix health/catalog
proof of concept first. Once that passes with the client's project, migrate
cart and checkout behind the same boundary, then address route rendering, SEO,
content management and visual modernization.
