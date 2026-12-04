# Target architecture

## Direction

Use a self-managed Next.js App Router frontend on Vercel with Wix as the
business backend. The frontend owns presentation, routing, accessibility and
SEO. Wix owns events, ticket inventory, products, memberships, customer data,
cart state, checkout, payments, orders and automations.

The first implementation should preserve the current Tailwind-based visual
language and working components. Architecture and API boundaries come before a
large visual rewrite.

## Proposed boundaries

```text
app/
  (site routes and route handlers)
src/
  lib/
    wix/
      client.ts              # typed client factories and module registration
      visitor-session.ts     # token read/renew/persist policy
      events.ts              # event and ticket normalization
      products.ts            # catalog and product normalization
      cart.ts                # visitor cart operations
      checkout.ts            # Wix redirect-session creation
      media.ts               # Wix media URL helpers
      cms.ts                 # optional staff-managed content
      types.ts               # frontend-safe normalized types
      errors.ts              # stable error categories
  domain/
    events.ts
    shop.ts
    membership.ts
  config/
    site.ts
components/
  ...
```

The exact directory can be introduced incrementally; the important rule is
that UI components should consume frontend-safe functions and types rather than
constructing Wix queries themselves.

## Runtime boundaries

### Server

Server components and route handlers may use Wix visitor credentials to fetch
public catalog/event data and to perform session-bound checkout operations.
They must not send client secrets or admin API keys to the browser. Admin-only
operations, if ever required, must live in server-only modules and use a
separate credential path.

### Browser

The browser owns UI state and optimistic presentation. It should not be the
only place where cart or checkout rules live. Prefer small internal route
handlers for cart mutations and checkout-session creation so validation,
logging and error mapping are consistent.

Visitor tokens need a deliberate policy. For the initial migration, keep the
Wix visitor session stable across requests, renew expired access tokens and
persist the rotated token securely. Avoid exposing a refresh token to ordinary
browser JavaScript unless a Wix SDK flow makes that unavoidable; if the client
SDK must remain browser-side for a specific feature, document the trade-off and
limit cookie scope.

## Data flow

```text
Visitor
  |
  v
Next.js route or server component
  |
  v
Wix integration layer
  |
  +--> Wix Events / ticket availability
  +--> Wix Stores / product and inventory data
  +--> Wix Current Cart
  +--> Wix Redirects / hosted checkout
  |
  v
Normalized frontend model
```

The two checkout paths remain explicit:

```text
Event page -> live ticket lookup -> reservation -> Wix Events checkout redirect
Store/cart -> current Wix cart -> eCommerce checkout -> Wix checkout redirect
```

## Rendering and caching

- Event and product listings may use short ISR/revalidation once the Wix project
  is connected.
- Ticket availability, reservations, cart contents, checkout calculations and
  order state must remain live and session-aware.
- All Wix API calls need loading, empty and categorized error states.
- Avoid build-time calls to Wix for dynamic routes unless a deliberately
  configured build environment is available.
- If webhook support is later needed, use it to invalidate or shorten cache
  windows rather than introducing a database.

## Normalized models

The frontend should not depend on every Wix response field. Normalize only the
fields the UI needs, for example:

- `Event`: id, slug, title, artwork, start/end, timezone, location,
  description, registration state and ticket summary.
- `TicketOption`: id, name, price, sale window, availability and per-checkout
  limit.
- `Product`: id, slug, name, description, images, price, options, variants and
  availability.
- `Cart`: line items, item count, subtotal, currency, availability warnings and
  Wix cart ID where returned.

This keeps Wix SDK upgrades isolated to the integration layer.

## Error policy

Map Wix errors into stable categories such as `configuration`, `unauthorized`,
`not-found`, `sold-out`, `unavailable`, `checkout-not-configured` and
`upstream`. Log the original Wix error server-side with request context, but
show visitors a useful message without leaking tokens or internal responses.

## Security policy

- Validate route parameters, quantities and product options with a small schema
  at route boundaries.
- Sanitize or safely render Wix rich text before inserting it into HTML.
- Use secure, scoped cookies for visitor session state.
- Treat callback URLs as allow-listed application URLs, not arbitrary request
  origins.
- Never trust a checkout return alone as proof that an order was paid.
- Keep production and preview Wix domains separated during migration.

## URL and SEO strategy

Retain the current public paths where practical:

- `/events`
- `/events/[slug]`
- `/shop`
- `/product-page/[slug]`
- `/cart`
- `/past-events`

Add dynamic metadata, canonical URLs, Open Graph images, sitemap, robots rules,
event JSON-LD and product JSON-LD after the integration proof of concept is
stable. Add permanent redirects before any path changes reach production.
