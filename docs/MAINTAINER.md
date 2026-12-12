# Maintainer guide

## Before opening a pull request

```sh
npm --prefix client run build
npm --prefix server run build
npm --prefix server run type-check
git check-ignore server/.env client/.env.local
```

The two local env paths should appear in the last command. Review the staged files before committing. Use the [QA plan](../qa/README.md) to repeat the flows that changed and record the branch or commit, expected result, and actual result for any issue. If a feature adds an environment variable, update the relevant example and the [setup guide](LOCAL-SETUP.md).

## Deploying a demo

The API entry points and routing configuration live in [server/api](../server/api) and [server/vercel.json](../server/vercel.json). Configure frontend and backend environment variables in their respective hosting environments. Set `VITE_API_URL` at frontend build time to the backend origin, and set `CLIENT_URL` to the exact deployed frontend origin. Configure the frontend host to serve the SPA entry page for routes such as `/products` and `/auth/login`. Use a separate demo database.

After deploying, check `/api/health`, `/api/v1/products`, a deep link on the frontend, sign-in with a demo account, and the inquiry flow. Use test credentials for any optional integrations.

## Before accepting real payments

Checkout is test-only. For a production release, calculate prices, tax, and shipping on the server using current product data. Verify payment server-side before marking orders paid and make order creation idempotent. Track declined, pending, and completed payments in QA, and verify the order and payment records agree.
