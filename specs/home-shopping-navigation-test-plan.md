# Home Page Shopping Navigation Test Plan

## Application Overview

Verify the Scripted QA authenticated home page displays a Shopping navigation tab and that selecting it opens the Shopping page at /shopping. Direct unauthenticated navigation to /home returns to the login page, so the test first signs in with the demo credentials displayed by the application (admin / Pass@9211).

## Test Scenarios

### 1. Home page navigation

**Seed:** `tests/seed.spec.ts`

#### 1.1. shows Shopping tab and navigates to the Shopping page

**File:** `tests/home/home-shopping-navigation.spec.ts`

**Steps:**
  1. Open https://www.scriptedqa.com/ and sign in with the displayed demo credentials (admin / Pass@9211).
    - expect: The browser is on /home and the home page is displayed.
  2. Locate the Shopping link in the Categories navigation.
    - expect: A visible link named Shopping is present on the home page.
  3. Click Shopping.
    - expect: The browser navigates to https://www.scriptedqa.com/shopping.
    - expect: The Shopping page displays the Products heading.
