# Wix integration notes

## Official documentation baseline

The implementation should follow the current Wix Headless documentation rather
than copying older starter-template snippets:

- [Go Headless](https://dev.wix.com/docs/go-headless)
- [JavaScript SDK](https://dev.wix.com/docs/sdk)
- [Self-managed Headless](https://dev.wix.com/docs/go-headless/self-managed-headless/about-self-managed-headless)
- [Authenticate visitors with the JS SDK](https://dev.wix.com/docs/go-headless/authentication/visitors/authenticate-visitors-js-sdk)
- [Redirect to Wix-hosted pages](https://dev.wix.com/docs/go-headless/business-solutions/wix-hosted-pages/redirect-using-the-js-sdk)
- [Events quick start](https://dev.wix.com/docs/go-headless/self-managed-headless/tutorials/java-script-sdk-tutorials/events-quick-start)
- [API reference](https://dev.wix.com/docs/api-reference)

The docs state that visitor tokens preserve visitor-specific state such as carts
and reservations, and that the SDK can renew expired access tokens. They also
require callback domains to be authorized before Wix redirects visitors back to
the external frontend.

## Environment contract

| Variable | Required | Where used | Notes |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_WIX_CLIENT_ID` | Yes | Visitor/member client | Public identifier, not a secret. |
| `WIX_CLIENT_SECRET` | No for the initial POC | Server-only admin OAuth | Add only for an approved admin operation. |
| `WIX_API_KEY` | No for the initial POC | Server-only admin API | Prefer least privilege; do not add by default. |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonicals and callback construction | Must match an allowed Wix redirect domain. |
| `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` | Conditional | Member sign-up | Only needed if the existing custom registration flow remains. |

The old Netlify configuration mentions `WIX_REFRESH_TOKEN`, but visitor refresh
tokens should be generated and managed as part of the visitor session rather
than committed or treated as a shared deployment secret.

## Current calls to preserve and verify

### Events

The existing code uses:

1. `queryEvents()` for listing and detail data.
2. `queryAvailableTickets()` for ticket definitions.
3. `checkout.createReservation()` for a selected ticket quantity.
4. `redirects.createRedirectSession({ eventsCheckout: ... })` for Wix-hosted
   ticket checkout.

The reservation must be created against current ticket availability at the time
of purchase. The frontend must handle sold-out, closed, expired-sale and
reservation-expired states.

### Store catalog

The existing code uses product and collection queries for the shop and homepage.
The POC must verify published visibility, categories, variants, stock state,
membership products, image URLs and pagination against the actual Wix project.

### Cart and eCommerce checkout

The current hooks use Wix Current Cart for add, update, remove and
`createCheckoutFromCurrentCart()`. The target flow should keep Wix authoritative
for cart contents, pricing, discounts, shipping and taxes, then create a Wix
Redirects session for hosted checkout.

### Order return

`/stores-success` currently reads an `orderId` query parameter and displays the
order. This is a presentation step only. A future implementation must verify
the returned order using an appropriate Wix API/context before describing it as
paid, and must handle cancellations or missing/expired parameters.

## Integration proof of concept

The first live Wix milestone should be read-heavy and reversible:

- fetch a small set of upcoming published events;
- fetch one event by slug;
- fetch its ticket definitions and registration state;
- fetch published products and variants;
- identify how Lughole membership is represented;
- create/renew a visitor session;
- read the visitor's current cart;
- add, update and remove a test-safe cart line item;
- create a store checkout redirect without completing payment; and
- create an event reservation/redirect only in a test-approved context.

Use a feature flag or a dedicated non-production Wix configuration if the
client's site cannot safely support these checks. Do not create real orders or
consume production ticket inventory without approval.

## Permissions and setup blockers

Before the POC can be run, confirm:

- the client ID belongs to the Lughole Wix Headless project/site;
- Wix Events and Wix Stores/eCommerce are installed and enabled;
- OAuth permissions cover the visitor operations used by the SDK;
- localhost and Vercel preview URLs are allowed redirect domains;
- the Wix project has an active checkout/payment configuration if checkout
  redirect generation is to be tested;
- membership products and automations are documented by the client; and
- any login/reCAPTCHA credentials are available only if member authentication is
  retained.

## Integration rules

- Keep public catalog reads cacheable but short-lived.
- Never cache visitor cart, reservation or checkout responses across visitors.
- Use Wix's live inventory and ticket availability at mutation time.
- Keep Events checkout and store checkout as separate adapters.
- Normalize Wix responses before passing them to React components.
- Preserve Wix confirmation emails, automations, order records and check-in
  workflows by using Wix checkout and ticket APIs rather than a replacement
  payment system.
