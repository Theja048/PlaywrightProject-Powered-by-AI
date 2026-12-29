# Cart Page Core Functionality Test Plan

## Application Overview

Test the authenticated cart at https://www.scriptedqa.com/cart. Unauthenticated access redirects to the login page, so independent cases should sign in with the demo credentials displayed by the application (admin / Pass@9211). The cart shows an empty-state message when it has no items; with products, it displays item prices, quantities, line totals, a grand total, and controls to change quantity, remove items, clear the cart, return to shopping, and place an order.

## Test Scenarios

### 1. Cart page core functionality

**Seed:** `tests/seed.spec.ts`

#### 1.1. shows the empty state and clears all cart items

**File:** `tests/cart/cart-empty-and-clear.spec.ts`

**Steps:**
  1. Sign in with the displayed demo credentials and open https://www.scriptedqa.com/cart when the cart is empty.
    - expect: The page displays “Your cart is empty.”
    - expect: A Back to Shopping button is visible.
  2. Click Back to Shopping, add Mango and Apple to the cart, open Checkout Items, then click Clear Cart.
    - expect: The page displays “Your cart is empty.” again.
    - expect: The Back to Shopping button is visible and cart item controls are no longer shown.

#### 1.2. shows cart items and calculates line and grand totals

**File:** `tests/cart/cart-items-and-totals.spec.ts`

**Steps:**
  1. Sign in, open Shopping, add Mango and Apple, then open Checkout Items.
    - expect: The browser is on /cart and the bill lists Mango at $1.00 and Apple at $2.20, each with quantity 1.
    - expect: The Grand Total is $3.20.
    - expect: Each item row exposes quantity and remove controls.

#### 1.3. updates totals when quantities change and an item is removed

**File:** `tests/cart/cart-quantity-and-remove.spec.ts`

**Steps:**
  1. Sign in, add Mango and Apple from Shopping, open the cart, and click Increase quantity of Mango once.
    - expect: Mango quantity becomes 2 and its line total becomes $2.00.
    - expect: The Grand Total becomes $4.20.
  2. Click Decrease quantity of Mango once.
    - expect: Mango quantity returns to 1 and its line total returns to $1.00.
    - expect: The Grand Total returns to $3.20.
  3. Click Remove Apple from cart.
    - expect: Apple is removed, Mango remains in the cart, and the Grand Total is $1.00.

#### 1.4. places an order and shows confirmation

**File:** `tests/cart/place-order.spec.ts`

**Steps:**
  1. Sign in, add Mango from Shopping, open the cart, and click Place Order.
    - expect: The cart displays the “Order Placed Successfully!” confirmation.
    - expect: The confirmation includes “Thank you for your purchase.”
