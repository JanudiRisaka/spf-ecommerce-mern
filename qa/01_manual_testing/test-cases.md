# Manual test cases

Use the [student walkthrough](../../docs/STUDENT-GUIDE.md) to prepare demo data. The results below are expectations to check during a run.

TC_ID: TC_GEN_01
Title: Verify application loads successfully
Precondition: Application is running
Steps:
1. Open application URL in browser
Expected Result:
- Home page loads without errors
Priority: High
Type: Smoke


TC_ID: TC_NAV_01
Title: Verify navigation links redirect correctly
Precondition: Application is running
Steps:
1. Click on navigation menu items
Expected Result:
- User is redirected to correct pages
Priority: High
Type: Functional


TC_ID: TC_PROD_01
Title: Verify product list is displayed
Precondition: Products exist in system
Steps:
1. Navigate to product listing page
Expected Result:
- Product list is visible with name and price
Priority: High
Type: Functional


TC_ID: TC_PROD_02
Title: Verify behavior when no products are available
Precondition: Product list is empty
Steps:
1. Navigate to product listing page
Expected Result:
- Appropriate "No products available" message displayed
Priority: Medium
Type: Edge Case


TC_ID: TC_CART_01
Title: Verify user can add product to cart
Precondition: An in-stock demo product exists and the customer is signed in
Steps:
1. Open product page
2. Click "Add to Cart"
Expected Result:
- Product added to cart successfully
Priority: High
Type: Functional


TC_ID: TC_CART_02
Title: Verify user can remove product from cart
Precondition: Cart contains product
Steps:
1. Open cart
2. Click remove option
Expected Result:
- Product removed from cart
Priority: Medium
Type: Functional


TC_ID: TC_FORM_01
Title: Verify validation for empty required fields
Precondition: Form is accessible
Steps:
1. Submit form without entering required data
Expected Result:
- Validation messages are displayed
Priority: High
Type: Negative


TC_ID: TC_ERR_01
Title: Verify UI behavior when API is unavailable
Precondition: Backend is stopped
Steps:
1. Refresh application
Expected Result:
- User-friendly error message displayed
Priority: Medium
Type: Negative


TC_ID: TC_PROD_03
Title: Verify product details page displays correct information
Precondition: An in-stock demo product exists and the customer is signed in
Steps:
1. Click on a product from product list
Expected Result:
- Product name, price, and description are displayed correctly
Priority: High
Type: Functional


TC_ID: TC_PROD_04
Title: Verify product details page for invalid product ID
Precondition: None
Steps:
1. Navigate to a product details URL with invalid ID
Expected Result:
- User-friendly error message or redirection shown
Priority: Medium
Type: Negative


TC_ID: TC_CART_03
Title: Verify cart does not allow negative quantity
Precondition: Product is in cart
Steps:
1. Change product quantity to a negative value
Expected Result:
- Quantity is reset or validation message displayed
Priority: High
Type: Negative


TC_ID: TC_CART_04
Title: Verify cart persists after page refresh
Precondition: Product is added to cart
Steps:
1. Refresh the browser
Expected Result:
- Cart contents remain unchanged
Priority: Medium
Type: Functional


TC_ID: TC_SEARCH_01
Title: Verify product search with special characters
Precondition: A search field is present on the page (otherwise mark the case not applicable)
Steps:
1. Enter special characters in search field
Expected Result:
- No application crash; appropriate message displayed
Priority: Medium
Type: Negative


TC_ID: TC_SEARCH_02
Title: Verify product search is case-insensitive
Precondition: A search field is present on the page (otherwise mark the case not applicable)
Steps:
1. Search using uppercase and lowercase inputs
Expected Result:
- Same results returned
Priority: Low
Type: Functional


TC_ID: TC_UI_01
Title: Verify loading indicator during data fetch
Precondition: Slow network or delayed response
Steps:
1. Load product listing page
Expected Result:
- Loading indicator displayed until data loads
Priority: Low
Type: Usability


TC_ID: TC_UI_02
Title: Verify UI layout on mobile screen size
Precondition: Responsive design implemented
Steps:
1. Resize browser to mobile width
Expected Result:
- UI adapts without overlapping elements
Priority: Medium
Type: UI


TC_ID: TC_ERR_02
Title: Verify application behavior on unexpected API response
Precondition: API returns malformed response
Steps:
1. Trigger API call
Expected Result:
- Application does not crash and shows fallback error
Priority: High
Type: Negative


TC_ID: TC_ERR_03
Title: Verify user session behavior after inactivity
Precondition: User session exists
Steps:
1. Leave application idle for extended period
Expected Result:
- Session handled gracefully (logout or refresh)
Priority: Medium
Type: Security


TC_ID: TC_SEC_01
Title: Verify input fields handle script injection safely
Precondition: Input field available
Steps:
1. Enter script tag into input field
Expected Result:
- Script is not executed
Priority: High
Type: Security


TC_ID: TC_SEC_02
Title: Verify direct access to restricted routes
Precondition: User not authenticated
Steps:
1. Enter restricted URL directly
Expected Result:
- Access denied or redirected
Priority: High
Type: Security


TC_ID: TC_SYS_01
Title: Verify browser back button behavior
Precondition: User navigated across pages
Steps:
1. Use browser back button
Expected Result:
- Navigation behaves correctly without errors
Priority: Low
Type: Usability

## Feedback regression checks

| ID | What to do | Expected |
| --- | --- | --- |
| TC_CONTACT_01 | Submit an empty inquiry, then use an invalid email. | Red errors appear next to the affected fields. |
| TC_CONTACT_02 | Submit a valid inquiry and check it in the admin area. | The contact page shows green confirmation, clears the fields, and the inquiry appears in Admin. |
| TC_CONTACT_03 | Stop the local API after opening Contact, then submit valid sample data. | The error is red and the entered values remain available to retry. |
| TC_AUTH_01 | Submit the login form empty, then enter valid-format credentials with the wrong password. | Empty fields are marked and the rejected login shows a red error. |
| TC_ADMIN_01 | Try admin sign-in with a customer account, then with an admin account. | The customer sees a red access-denied message. The admin sees green confirmation and reaches the dashboard. |
| TC_CART_05 | Add an in-stock item, remove it, then add another item and clear the cart. | Green notifications confirm each action and the cart reflects the changes. |
| TC_SHIP_01 | Submit a blank shipping form, then enter a valid address. | Missing fields get red errors. A valid address shows green confirmation and continues to payment. |
| TC_PROFILE_01 | Save a malformed email, then correct it and save again. | The email field shows a red error, then a valid update shows green confirmation. |
| TC_PAY_01 | With matching Stripe test keys, try a declined test card followed by a successful test card in a fresh checkout. | A decline shows an error. A successful order shows green confirmation with an order ID. |
