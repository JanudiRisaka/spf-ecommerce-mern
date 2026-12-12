# Local setup

Start with the [quick start](../README.md#quick-start). Use a dedicated database for demo accounts, products, and inquiries.

## Database and local files

- **Local MongoDB** — Start your MongoDB service and keep the template URI `mongodb://127.0.0.1:27017/spf_ecommerce_demo`.
- **MongoDB Atlas** — Create a database user with access to your demo database and add your current IP to the project's network access list. Copy your driver's connection string, add your demo database name to the path, and save it as `MONGODB_URI` in `server/.env`. If you build the URI manually, URL-encode reserved characters in the database password.
- **Frontend overrides** — The development proxy works with no client env file on the default ports. To configure Stripe or a different backend, copy [`client/.env.example`](../client/.env.example) to `client/.env.local` and fill the relevant values.

Keep `server/.env` and `client/.env.local` private. Every `VITE_` value can be read in the browser. Put only the Stripe publishable key on the frontend.

## Optional integrations

| Feature | Environment variables | Setup |
| --- | --- | --- |
| API on a different origin or port | `VITE_API_URL`, `CLIENT_URL`, `PORT` | Set `VITE_API_URL` to the backend origin without `/api/v1`. Set `CLIENT_URL` to the exact frontend origin. The Vite proxy targets port 5000 by default. |
| Stripe test checkout | `STRIPE_SECRET_KEY`, `VITE_STRIPE_PUBLISHABLE_KEY` | Use an `sk_test_` and a `pk_test_` key from the same Stripe sandbox. |
| Admin image uploads | `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | Use the credentials for your Cloudinary product environment. |
| Chatbot | `GOOGLE_GEMINI_API_KEY`, `GOOGLE_GEMINI_MODEL` | Use your key and a model available to it. |
| Order confirmation email | `SMTP_USER`, `SMTP_PASS`, `SENDER_EMAIL` | Use Brevo SMTP credentials and a verified sender. |

Restart the relevant processes after editing environment files.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| The page opens with an empty catalog | Confirm the products API returns `200`, then add the [sample product](STUDENT-GUIDE.md#add-a-demo-product) to the same database named in the URI. |
| The products API returns `503` | Check the server logs, MongoDB service or Atlas cluster status, and the host in `MONGODB_URI`. An Atlas `ENOTFOUND` error calls for checking the connection string and DNS first. |
| The API works directly but requests fail in Vite | Check that Vite points to the correct API origin and that the backend allows the frontend origin. |
| Registration or sign-in fails locally | Make sure `JWT_SECRET` is filled, restart the server, and use a fresh demo email for registration. |
| Checkout is disabled or Stripe reports a key mismatch | Check both test-key prefixes, confirm both keys came from the same sandbox, restart both processes, and start checkout again. |

Try [API health](http://localhost:5000/api/health) to verify that Express is running, and use the [products API](http://localhost:5000/api/v1/products) to verify database access.
