# API smoke tests and results

## Run the collection

1. Start the API and a disposable MongoDB database using the [local setup guide](../../docs/LOCAL-SETUP.md). Set `JWT_SECRET` for the account tests.
2. Import [ecommerce-api.postman_collection.json](postman/ecommerce-api.postman_collection.json) in Postman. The collection's `baseUrl` defaults to `http://localhost:5000`; change it if your API uses another port.
3. Run **Smoke** for health, ping, catalog responses, missing fields, signed-out access, and the database connection. This folder does not create records.
4. Optionally run **Customer account flow**. It creates one fresh demo user per run, rejects duplicate registration, signs in, and verifies that the customer cannot access the admin dashboard. Keep these runs in a disposable database.

You can run both folders from the repository root with Newman. Use `--folder Smoke` to run only the smoke checks.

```sh
npx --yes newman@6 run qa/02_api_testing/postman/ecommerce-api.postman_collection.json
```

## Verified local run

| Environment | Result |
| --- | --- |
| App commit `f38690b`, Node.js 24, MongoDB 7.0, Newman 6 | 12 requests, 18 assertions, zero failures |

The run covered the live local Express API and MongoDB. Stripe, Cloudinary, Gemini, and email were outside this collection's scope. Use the [manual feedback cases](../01_manual_testing/test-cases.md#feedback-regression-checks) for browser and optional checkout scenarios.
