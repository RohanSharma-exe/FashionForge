# Developer Notes

## Architecture
- Backend follows layered modules: routes -> controllers -> services -> db.
- Zod validates request payloads before controller execution.
- Security middleware includes Helmet, CORS, CSRF cookie, and rate limiting.

## Testing strategy
- Unit: JWT helpers.
- Integration: API endpoint contract checks using Supertest.
- E2E: auth flow skeleton + TODO for seeded DB flow.

## [REQUIRE HUMAN INPUT]
- Add payment gateway integration (Razorpay/Stripe) and PCI scope review.
- Add admin dashboard and content moderation workflows.
- Add image optimization pipeline + CDN invalidation.
