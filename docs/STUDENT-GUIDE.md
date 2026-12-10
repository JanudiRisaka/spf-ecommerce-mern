# Student walkthrough

Follow the [local setup guide](LOCAL-SETUP.md) and use sample data in a dedicated demo database.

## Add a demo product

Open `mongosh` or the MongoDB Compass shell connected to your demo instance. Run the following command. Replace `spf_ecommerce_demo` if you used a different database name. Running it again keeps the existing sample product.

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

The image ships in `client/public/frames`, so this demo works without Cloudinary.

## Try the customer and admin flows

1. Register a demo customer at `/auth/register`. Use a sample email such as `customer@example.com`, then sign in at `/auth/login` and open `/profile`.
2. Open `/products`, choose **Demo Oak Frame**, and add it to the cart. Open `/cart`, change the quantity, select **Proceed to Checkout**, and try submitting the shipping page with a missing field.
3. Send a sample inquiry at `/contact`. Try a wrong email format first, then correct it and look for the green confirmation.
4. Sign out and register a separate demo account with `admin@example.com`. In the demo database shell, give this account the admin role and check that the command matched one account.

   ```javascript
   db.getSiblingDB('spf_ecommerce_demo').users.updateOne(
     { email: 'admin@example.com' },
     { $set: { role: 'admin' } }
   )
   ```

5. Sign out, then visit `/admin/login` and sign in with the demo admin account. Open `/admin/inquiries` to review the inquiry or `/admin/products` to view the catalog. Product image uploads require the optional Cloudinary settings.

For test checkout, follow the [Stripe setup](LOCAL-SETUP.md#optional-integrations) and use **Show Dummy Card** on the payment page. For a walkthrough without Stripe, stop the shopping flow after the shipping address saves.

## Trace one feature through the code

Start at [ProductsPage.tsx](../client/src/pages/public/ProductsPage.tsx), follow [productApi.ts](../client/src/api/productApi.ts) to [productRoutes.ts](../server/src/routes/productRoutes.ts), then compare [productController.ts](../server/src/controllers/productController.ts) with the [Mongoose product model](../server/src/models/Product.ts). Try the [API smoke collection](../qa/02_api_testing/api-test-report.md) to see actual response codes.
