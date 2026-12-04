# Lughole repository guidance

## Project intent

This repository is the independently hosted frontend for The Lughole, backed by
the existing Wix business platform. Wix remains the source of truth for events,
tickets, products, memberships, inventory, customers, orders and payments.

Do not modify, delete or migrate production Wix data. Do not create real orders,
change production DNS, or switch the production domain without explicit approval.

## Working rules

- Inspect existing behavior before replacing it.
- Keep Wix-specific code behind a small integration layer rather than importing
  Wix modules throughout UI components.
- Keep privileged credentials server-side. The public Wix client ID is not a
  secret; refresh tokens, client secrets and API keys are.
- Use official Wix Headless SDK or REST APIs. Do not add undocumented endpoints.
- Treat Wix as authoritative for prices, inventory, ticket availability, carts,
  checkout and order state.
- Keep event-ticket checkout and store checkout as separate flows unless Wix
  explicitly supports combining them for the current site.
- Make changes in small, reviewable commits and update the docs when behavior
  or configuration changes.

## Frontend art direction

For customer-facing visual work, read `skills/lughole-art-direction/SKILL.md`.
It defines the Lughole-specific constraints for bold, human, experimental UI.

## Required checks

Before opening a pull request, run the checks that are possible without Wix
credentials:

```bash
npm run build
npx tsc --noEmit
npx next lint
```

With a configured Wix Headless client ID, run the local app and verify the
read-only catalog and event flows. Real checkout/payment tests require explicit
approval and must use a test-safe Wix configuration.

## Documentation map

- `docs/AUDIT.md` — repository and integration audit.
- `docs/ARCHITECTURE.md` — target application architecture.
- `docs/WIX_INTEGRATION.md` — authentication, API and checkout notes.
- `docs/IMPLEMENTATION_PLAN.md` — staged delivery plan and acceptance criteria.
- `docs/MIGRATION.md` — URL, deployment and rollback plan.
