# Test strategy

## Scope

Test the storefront, authentication, cart, shipping, inquiries, profile, and admin access on a local demo database. Optional integrations can be tested with separate demo credentials. Stripe checks use test mode. Production payments, load testing, and comprehensive security testing are outside this test plan.

## Approach

1. Start with API health, catalog loading, and account sign-in.
2. Run the [manual cases](../01_manual_testing/test-cases.md) for success, validation failure, and service failure. Check the message, the state of the form or cart, and any saved record.
3. Run the [Postman smoke collection](../02_api_testing/api-test-report.md) for status codes and response shapes. Use the same test database for a repeatable run.
4. Check small-screen layout and keyboard navigation. Verify that field errors are associated with the relevant input and that feedback includes text as well as color.

## Evidence and completion

Record the commit, environment, test ID, expected result, actual result, and pass or fail. For a failure, include steps and redacted evidence. Re-run affected high-priority cases after fixes. Keep mock, local integration, and optional external-service results separate.
