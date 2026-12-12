# Shakthi Picture Framing

A MERN portfolio project for a picture framing shop. Customers can browse frames, manage a cart, send inquiries, and try test checkout. Admins can manage products, orders, users, and inquiries, and review sales summaries.

**Stack** — React, TypeScript, Vite, Tailwind CSS, Zustand, Express, Node.js, MongoDB, and Mongoose.

## Website preview

[![Shakthi Picture Framing storefront homepage](docs/screenshots/home.webp)](docs/SCREENSHOTS.md)

[View the full screenshot gallery](docs/SCREENSHOTS.md) for the storefront, checkout, customer account, and admin area.

## Quick start

Install Git and Node.js 24 with npm. Start local MongoDB, or have a connection string for a dedicated MongoDB Atlas demo database.

```sh
git clone --branch fix/student-recruiter-setup https://github.com/JanudiRisaka/spf-ecommerce-mern.git
cd spf-ecommerce-mern
npm --prefix server ci
npm --prefix client ci
```

Copy [`server/.env.example`](server/.env.example) to `server/.env`. In PowerShell, run `Copy-Item server/.env.example server/.env`. On macOS or Linux, run `cp server/.env.example server/.env`. Generate a secret and put the output in `JWT_SECRET` in the copied file.

```sh
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Run `npm --prefix server run dev` in one terminal and `npm --prefix client run dev` in another. Open the storefront at [http://localhost:5173](http://localhost:5173) and the [products API](http://localhost:5000/api/v1/products). An empty catalog is expected until you [add a demo product](docs/STUDENT-GUIDE.md). See the [local setup guide](docs/LOCAL-SETUP.md) for Atlas, optional integrations, and troubleshooting.

## Project guides

| Reader | Guide |
| --- | --- |
| Students | [Run and explore a demo](docs/STUDENT-GUIDE.md) |
| Recruiters | [Portfolio walkthrough and code samples](docs/PORTFOLIO.md) |
| Maintainers | [Build, configuration, and release checks](docs/MAINTAINER.md) |
| API users | [Routes, access levels, and local API checks](docs/API-REFERENCE.md) |
| Testers | [QA strategy, manual tests, and API testing](qa/README.md) |

The storefront, accounts, cart, inquiries, and basic admin walkthrough run without paid-service keys. Checkout uses Stripe test mode. Image uploads, chatbot responses, and order emails use optional services.
