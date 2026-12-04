# Migration and rollback plan

## Current state

The live public website remains Wix-hosted at `https://www.lughole.org`.
Development and preview deployments must use temporary Vercel URLs. No DNS or
production Wix setting should change during the implementation phases.

## URL preservation

The first migration should retain these known frontend paths:

| Current path | Target behavior |
| --- | --- |
| `/` | Custom Next.js homepage with Wix-backed events/products. |
| `/events/[slug]` | Dynamic Wix event detail and ticket flow. |
| `/shop` | Wix-backed product catalogue. |
| `/product-page/[slug]` | Wix-backed product detail and variant flow. |
| `/cart` | Visitor-specific Wix Current Cart. |
| `/past-events` | Corrected historical event gallery. |
| `/stores-success` | Wix eCommerce return presentation with verified order state. |
| `/events-success` | Wix Events return presentation. |

The live site must be crawled and its full URL inventory compared before any
domain switch. Any unavoidable change requires a permanent redirect map and a
test of representative links.

## Deployment sequence

1. Deploy the app to a temporary Vercel domain.
2. Configure `NEXT_PUBLIC_WIX_CLIENT_ID` in the Vercel environment without
   committing it to the repository.
3. Add the temporary domain to Wix's allowed redirect domains.
4. Verify read-only events/products, visitor sessions and cart behavior.
5. Verify hosted checkout redirects and cancellation returns in an approved
   test-safe context.
6. Compare SEO metadata, URLs, accessibility and mobile layouts against the
   Wix site.
7. Prepare DNS and Wix domain instructions for client approval.
8. Switch the production domain only after explicit approval and a documented
   rollback window.

## Rollback

Rollback means restoring the domain to the Wix-hosted frontend and leaving all
Wix business data in place. The custom frontend must not be the system of record
for orders, ticket inventory, products or memberships, so rollback should not
require data migration.

Before migration, record:

- current Wix DNS/domain settings;
- current Wix checkout and allowed redirect settings;
- Vercel deployment URL and environment variables;
- redirect map and smoke-test results; and
- the named person authorized to reverse the domain change.

## Production safety checklist

- No production DNS change has happened before approval.
- No real order or payment test was created without approval.
- Ticket availability was not consumed accidentally.
- Wix confirmation emails and automations remain enabled.
- Event check-in and customer records remain in Wix.
- Store shipping, tax and discount calculations still run in Wix.
- The previous Wix frontend remains available for rollback.
