# Scripted QA Login Page Test Plan

## Application Overview

Test the Scripted QA login page at https://www.scriptedqa.com/. The page presents Username and Password inputs, a Sign In button, and the demo credentials admin / Pass@9211. A successful sign-in routes to /home, where a Sign Out button ends the session and returns to the login page. Invalid and empty submissions display “Oops! The credentials are incorrect.”

## Test Scenarios

### 1. Login core functionality

**Seed:** `tests/seed.spec.ts`

#### 1.1. shows the login form and displayed demo credentials

**File:** `tests/login/login-form-display.spec.ts`

**Steps:**
  1. Navigate to https://www.scriptedqa.com/.
    - expect: The page shows the “Sign In” heading, Username textbox, Password textbox, and Sign In button.
    - expect: The credentials panel displays the demo username admin and password Pass@9211.

#### 1.2. masks password input while typing

**File:** `tests/login/password-masking.spec.ts`

**Steps:**
  1. Navigate to the login page and enter a sample value in the Password textbox.
    - expect: The Password input is a password-type field so the entered value is masked.

#### 1.3. rejects submission with both credentials empty

**File:** `tests/login/empty-credentials.spec.ts`

**Steps:**
  1. Leave Username and Password empty, then click Sign In.
    - expect: The page remains on the login screen.
    - expect: The page displays “Oops! The credentials are incorrect.”

#### 1.4. rejects incorrect credentials

**File:** `tests/login/invalid-credentials.spec.ts`

**Steps:**
  1. Enter an incorrect username and password, then click Sign In.
    - expect: The page remains on the login screen.
    - expect: The page displays “Oops! The credentials are incorrect.”

#### 1.5. authenticates with demo credentials and signs out

**File:** `tests/login/sign-in-sign-out.spec.ts`

**Steps:**
  1. Enter the credentials displayed on the login page (admin / Pass@9211) and click Sign In.
    - expect: The browser navigates to /home.
    - expect: The home page shows “Welcome back, Automation Engineer!” and a Sign Out button.
  2. Click Sign Out.
    - expect: The browser returns to https://www.scriptedqa.com/.
    - expect: The login form is visible again.
