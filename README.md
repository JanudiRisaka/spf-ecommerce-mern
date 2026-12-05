# Shakthi Picture Framing

A full-stack e-commerce portfolio project for a picture framing shop. The storefront lets customers browse frames, add them to a cart, and send inquiries. A separate admin area brings together catalog, orders, users, inquiries, and sales summaries.

## Portfolio walkthrough

| Where to look | What it shows |
| --- | --- |
| [Product catalog](client/src/pages/public/ProductsPage.tsx) and [cart store](client/src/store/cartStore.ts) | React components, category and price filters, and Zustand cart state |
| [Authentication](server/src/controllers/authController.ts) and [authorization middleware](server/src/middleware/authMiddleware.ts) | Password hashing with bcrypt, JWT sign-in, and server-side role checks |
| [Product API](server/src/controllers/productController.ts) and [product model](server/src/models/Product.ts) | Express request handling and MongoDB data modeling with Mongoose |
| [Admin dashboard](client/src/pages/admin/DashboardPage.tsx) and [dashboard API](server/src/controllers/dashboardController.ts) | Sales summaries and order data rendered with Recharts |
| [Checkout](client/src/pages/public/PaymentPage.tsx) and [payment API](server/src/controllers/paymentController.ts) | A Stripe test-mode checkout flow |

**Stack:** React, TypeScript, Vite, Tailwind CSS, Zustand, Node.js, Express, and MongoDB.

## Run locally

You’ll need Git, Node.js 24 with npm, and a running MongoDB instance. Use a separate demo database if you already have a MongoDB cluster.

```sh
git clone https://github.com/JanudiRisaka/spf-ecommerce-mern.git
cd spf-ecommerce-mern
npm --prefix server ci
npm --prefix client ci
```

1. Copy [`server/.env.example`](server/.env.example) to `server/.env`. The template uses a local database named `spf_ecommerce_demo`. If you use a remote cluster, set `MONGODB_URI` to your own connection string with the demo database name.
2. Generate a JWT secret and paste the output into `JWT_SECRET` in `server/.env`.

   ```sh
   node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
   ```

3. Open two terminals in the repository root. Start the API in the first and Vite in the second.

   ```sh
   npm --prefix server run dev
   ```

   ```sh
   npm --prefix client run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173). Check [API health](http://localhost:5000/api/health) for `{"ok":true}`, then open the [products API](http://localhost:5000/api/v1/products) to verify MongoDB. An empty database returns a successful response with an empty product list.

### Add a sample product and try the app

Open `mongosh` or the MongoDB Compass shell, connected to your demo database. Insert a sample product with an image bundled in the frontend. Running this command again keeps the existing demo product.

```javascript
db.getSiblingDB('spf_ecommerce_demo').products.updateOne(
  { name: 'Demo Oak Frame' },
  {
    $setOnInsert: {
      name: 'Demo Oak Frame',
      description: 'A sample wooden picture frame for the local demo.',
      price: 24.99,
      category: 'Wooden Frames',
      images: ['/frames/frame1.png'],
      stockStatus: 'In Stock',
      createdAt: new Date(),
      updatedAt: new Date()
    }
  },
  { upsert: true }
)
```

1. Visit `/products`, open **Demo Oak Frame**, and add it to your cart. Check `/cart` for the selected item and quantity.
2. Register at `/auth/register` with a demo email and password. Sign in at `/auth/login` and open `/profile`.
3. To try the admin area, register a second demo account with `admin@example.com`. In the same local demo database shell, give that account the admin role. Then sign in at `/admin/login`.

   ```javascript
   db.getSiblingDB('spf_ecommerce_demo').users.updateOne(
     { email: 'admin@example.com' },
     { $set: { role: 'admin' } }
   )
   ```

4. Submit a sample inquiry at `/contact`, then look for it at `/admin/inquiries`. With zero orders, the dashboard has no sales data to show.

Use your chosen database name in both shell snippets if you changed it in `MONGODB_URI`.

### Optional integrations

| Feature | Configuration |
| --- | --- |
| Stripe test checkout | Set `STRIPE_SECRET_KEY` in `server/.env`. Copy [`client/.env.example`](client/.env.example) to `client/.env.local` and set `VITE_STRIPE_PUBLISHABLE_KEY`. Use matching Stripe test keys and the test card shown on the payment page. |
| Product image uploads | Set `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET` in `server/.env`. |
| Customer support chatbot | Set `GOOGLE_GEMINI_API_KEY` and `GOOGLE_GEMINI_MODEL` in `server/.env`. Choose a model available to your account. |
| Order confirmation emails | Set `SMTP_USER`, `SMTP_PASS`, and `SENDER_EMAIL` for Brevo SMTP in `server/.env`. |

The project is intended for local demos. Checkout accepts Stripe test keys only. A production checkout would require server-side price calculation, payment verification, and duplicate-order protection.

### API and troubleshooting

| Check | Expected result |
| --- | --- |
| `GET /api/health` | HTTP 200 when the API is running |
| `GET /api/v1/products` | HTTP 200 with the product list, or 503 if MongoDB is unavailable |
| `GET /api/v1/products/:id` | HTTP 200 for an existing product and 404 for an unknown valid ID |
| `GET /api/v1/dashboard` | HTTP 401 without a token, 403 for a signed-in customer, and 200 for an admin |

- If the catalog is empty, confirm the database in `MONGODB_URI` matches the database used to add the sample product.
- Vite proxies `/api` to port 5000 by default. For a separate API origin, set `VITE_API_URL` to the backend origin without `/api/v1`, and set `CLIENT_URL` to the exact frontend origin. Restart both processes after editing their environment files.
- Keep local environment files private. The tracked examples contain only configuration names and local defaults.

### Build and learn the code

```sh
npm --prefix client run build
npm --prefix server run build
npm --prefix server run type-check
```

To trace a request, start at [`ProductsPage.tsx`](client/src/pages/public/ProductsPage.tsx), follow [`productApi.ts`](client/src/api/productApi.ts) to [`productRoutes.ts`](server/src/routes/productRoutes.ts), then read the product controller and model. The [Express app](server/src/app.ts) wires together the database connection and API routes.
