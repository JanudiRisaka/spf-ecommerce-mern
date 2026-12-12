# Recruiter walkthrough

Shakthi Picture Framing is a portfolio e-commerce application for a picture framing shop. The same app has a customer storefront and a role-restricted admin area.

## Five-minute review

| Feature | Where to look | What it demonstrates |
| --- | --- | --- |
| Catalog and cart | [Products page](../client/src/pages/public/ProductsPage.tsx) and [cart store](../client/src/store/cartStore.ts) | React product filtering and persisted cart state with Zustand |
| Sign-in and roles | [Auth controller](../server/src/controllers/authController.ts) and [auth middleware](../server/src/middleware/authMiddleware.ts) | Password hashing with bcrypt, JWT authentication, and role checks |
| Inquiry feedback | [Contact page](../client/src/pages/public/ContactPage.tsx) and [inquiry controller](../server/src/controllers/inquiryController.ts) | Inline validation and visible success or failure after submission |
| Admin dashboard | [Dashboard UI](../client/src/pages/admin/DashboardPage.tsx) and [dashboard API](../server/src/controllers/dashboardController.ts) | Sales summaries and order data displayed with Recharts |
| Checkout | [Payment page](../client/src/pages/public/PaymentPage.tsx) and [order confirmation](../client/src/pages/public/OrderCompletePage.tsx) | Stripe test checkout and messages for pending payment, declines, or order-save failures |
| QA | [Manual cases](../qa/01_manual_testing/test-cases.md) and [API smoke guide](../qa/02_api_testing/api-test-report.md) | Reproducible scenarios, API assertions, and recorded test scope |

To run the customer and admin flows, use the [student walkthrough](STUDENT-GUIDE.md). The [maintainer guide](MAINTAINER.md#before-accepting-real-payments) records the work still needed before real payments.
