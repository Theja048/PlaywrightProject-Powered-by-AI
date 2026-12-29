@cart
Feature: Cart page core functionality
  As an authenticated shopper
  I want to review and manage my cart
  So that I can verify my order before placing it

  @positive
  Scenario: shows the empty state and clears all cart items
    Given I am signed in and viewing the Shopping page
    Then the checkout item count should be 0
    When I open Checkout Items
    Then the empty cart message should be displayed
    And the Back to Shopping button should be visible
    When I return to Shopping
    And I add "Mango" to the cart
    And I add "Apple" to the cart
    And I open Checkout Items
    When I clear all cart items
    Then the empty cart message should be displayed
    And no cart item controls should be displayed
    And the Back to Shopping button should be visible

  @positive @data-driven
  Scenario: lists cart items with unit prices, quantities, and the grand total
    Given I am signed in and viewing the Shopping page
    When I add "Mango" to the cart
    And I add "Apple" to the cart
    And I open Checkout Items
    Then the cart should show these items:
      | product | price | quantity |
      | Mango   | $1.00 | 1        |
      | Apple   | $2.20 | 1        |
    And the grand total should be "$3.20"
    And these cart items should have quantity and removal controls:
      | product |
      | Mango   |
      | Apple   |

  @positive
  Scenario: updates totals when quantities change and an item is removed
    Given I am signed in and viewing the Shopping page
    When I add "Mango" to the cart
    And I add "Apple" to the cart
    And I open Checkout Items
    When I increase the quantity of "Mango" once
    Then the quantity of "Mango" should be 2
    And the line total for "Mango" should be "$2.00"
    And the grand total should be "$4.20"
    When I decrease the quantity of "Mango" once
    Then the quantity of "Mango" should be 1
    And the line total for "Mango" should be "$1.00"
    And the grand total should be "$3.20"
    When I remove "Apple" from the cart
    Then "Apple" should not be in the cart
    And "Mango" should remain in the cart
    And the grand total should be "$1.00"

  @positive
  Scenario: places an order and displays confirmation
    Given I am signed in and viewing the Shopping page
    When I add "Mango" to the cart
    And I open Checkout Items
    And I place the order
    Then the order placed confirmation should be displayed
    And the purchase thank-you message should be displayed
