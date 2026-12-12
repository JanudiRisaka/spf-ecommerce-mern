# API reference

The backend exposes a versioned REST API under `/api/v1`. For local development, the base URL is `http://localhost:5000`; requests from the Vite app are proxied to it. Configure `VITE_API_URL` as the backend origin (without `/api/v1`) when the frontend and API are hosted separately.

## Status endpoints

These endpoints do not require a database connection:

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/api/health` | Liveness response: `{ "ok": true }` |
| `GET` | `/api/ping` | Liveness response: `pong` |
| `GET` | `/api/db-status` | Current Mongoose connection state |
| `GET` | `/api/v1` | API welcome response |

Database-backed `/api/v1` routes connect to MongoDB before handling the request. If the database is unavailable, the API responds with `503`.

## Authentication

Register or sign in with the public auth endpoints. For protected routes, send the returned JWT in the `Authorization` header:

```http
Authorization: Bearer <token>
```

Routes marked **Admin** also require the authenticated account to have the `admin` role. A signed-in customer receives `403` for admin-only routes.

## Routes

| Method | Path | Access | Purpose |
| --- | --- | --- | --- |
| `POST` | `/api/v1/auth/register` | Public | Register an account |
| `POST` | `/api/v1/auth/login` | Public | Sign in |
| `GET` | `/api/v1/products` | Public | List products; accepts optional `category` and `limit` query parameters |
| `GET` | `/api/v1/products/:id` | Public | Get one product |
| `POST` | `/api/v1/products` | Admin | Create a product |
| `PUT` | `/api/v1/products/:id` | Admin | Update a product |
| `DELETE` | `/api/v1/products/:id` | Admin | Delete a product |
| `POST` | `/api/v1/inquiries` | Public | Submit a contact inquiry |
| `GET` | `/api/v1/inquiries` | Admin | List inquiries |
| `PUT` | `/api/v1/inquiries/:id/status` | Admin | Update inquiry status |
| `POST` | `/api/v1/orders` | Signed-in user | Create an order |
| `GET` | `/api/v1/orders/myorders` | Signed-in user | List the current user's orders |
| `GET` | `/api/v1/orders` | Admin | List all orders |
| `PUT` | `/api/v1/orders/:id/status` | Admin | Update order status |
| `GET` | `/api/v1/orders/sales-stats` | Admin | Get sales statistics |
| `POST` | `/api/v1/payment/create-payment-intent` | Signed-in user | Create a Stripe payment intent |
| `GET` | `/api/v1/users/profile` | Signed-in user | Get the current user's profile |
| `PUT` | `/api/v1/users/profile` | Signed-in user | Update the current user's profile |
| `DELETE` | `/api/v1/users/profile` | Signed-in user | Delete the current user's profile |
| `POST` | `/api/v1/users/change-password` | Signed-in user | Change the current user's password |
| `GET` | `/api/v1/users` | Admin | List users |
| `DELETE` | `/api/v1/users/:id` | Admin | Delete a user |
| `POST` | `/api/v1/upload` | Admin | Upload a product image to Cloudinary |
| `GET` | `/api/v1/dashboard` | Admin | Get dashboard summary data |
| `POST` | `/api/v1/chatbot/message` | Public | Send a message to the chatbot |

Stripe, Cloudinary, and Gemini-backed routes require their optional settings; see the [local setup guide](LOCAL-SETUP.md#optional-integrations). The [Postman collection](../qa/02_api_testing/postman/ecommerce-api.postman_collection.json) provides runnable smoke checks and examples for selected endpoints.

This project is a demo and portfolio application, not a production payment service. Review the [maintainer release checks](MAINTAINER.md#before-accepting-real-payments) before accepting real payments.
