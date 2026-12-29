# Shopping Page Core Functionality Test Plan

## Application Overview

Test the authenticated Shopping page at https://www.scriptedqa.com/shopping. Unauthenticated navigation is redirected to the login page, so each independent test should sign in with the demo credentials shown by the application (admin / Pass@9211) and begin with an empty cart. The Shopping page contains product cards, a product search box, category and price filters, Add to Cart controls, a Checkout Items button, and a cart page with quantity and total controls.

## Test Scenarios

### 1. Shopping page core functionality

**Seed:** `tests/seed.spec.ts`

#### 1.1. displays products with category, price, and add-to-cart controls

**File:** `tests/shopping/product-listing.spec.ts`

**Steps:**
  1. Sign in with the displayed demo credentials and open Shopping from the home page Categories navigation.
    - expect: The browser is on /shopping and the Products heading is visible.
  2. Inspect the product listing.
    - expect: Product cards are displayed with product names, category labels, prices, and Add to Cart buttons.
    - expect: Representative products include Laptop in electronics and Mango in Fruits.

#### 1.2. filters products by category, price, and search text

**File:** `tests/shopping/product-filters.spec.ts`

**Steps:**
  1. Sign in, open Shopping, select Fruits in the category filter, then select Under $25 in the price filter.
    - expect: Only matching fruit products are displayed, including Mango, Apple, and Dragon Fruit.
    - expect: Products from other categories, such as Laptop, are not displayed.
  2. Click Reset Filters, then enter Mango in the Search products field.
    - expect: The product listing is narrowed to the matching Mango product.

#### 1.3. adds a product and updates the cart item count

**File:** `tests/shopping/add-to-cart.spec.ts`

**Steps:**
  1. Sign in, open Shopping with an empty cart, and click Add to Cart on the Mango product card.
    - expect: The Checkout Items count changes from 0 to 1.
    - expect: The Mango action reflects that one item has been added (Add to Cart (1)).

#### 1.4. opens checkout and recalculates totals when quantity changes

**File:** `tests/shopping/cart-quantity-and-total.spec.ts`

**Steps:**
  1. Sign in, open Shopping with an empty cart, add Mango to the cart, and click Checkout Items.
    - expect: The browser opens /cart and the bill lists Mango at $1.00 with quantity 1.
    - expect: The grand total is $1.00.
  2. Click Increase quantity of Mango once.
    - expect: The Mango quantity changes to 2.
    - expect: The Mango line total and grand total both update to $2.00.
