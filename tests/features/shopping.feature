@shopping
Feature: Shopping page core functionality
  As an authenticated shopper
  I want to browse and filter products, manage my cart, and review totals
  So that I can complete shopping tasks reliably

  @positive @data-driven
  Scenario Outline: displays product details and a cart action for catalog products
    Given I am signed in and viewing the Shopping page
    Then product "<product>" should show category "<category>", price "<price>", and an Add to Cart action

    Examples:
      | product | category    | price |
      | Laptop  | electronics | $1000 |
      | Mango   | Fruits      | $1    |

  @positive
  Scenario: filters products by category, price, and search text
    Given I am signed in and viewing the Shopping page
    When I filter products by category "Fruits" and price "Under $25"
    Then the matching fruit products should be "Mango, Apple, Dragon Fruit"
    And the product "Laptop" should not be displayed
    When I reset the product filters and search for "Mango"
    Then only the product "Mango" should be displayed

  @negative
  Scenario: shows an empty state when a search has no matches and restores products on reset
    Given I am signed in and viewing the Shopping page
    When I search for "no-such-product-xyz"
    Then the no matching products message should be displayed
    And no product cards should be displayed
    When I reset all product filters
    Then the product "Mango" should be displayed
    And the product "Laptop" should be displayed

  @positive @data-driven
  Scenario Outline: adds a product and updates the cart item count
    Given I am signed in and viewing the Shopping page
    When I add "<product>" to the cart
    Then the checkout item count should be 1
    And the cart action for "<product>" should show "Add to Cart (1)"

    Examples:
      | product |
      | Mango   |
      | Apple   |

  @positive
  Scenario: opens checkout and recalculates the total when quantity changes
    Given I am signed in and viewing the Shopping page
    When I add "Mango" to the cart
    And I open Checkout Items
    Then the cart page should show "Mango" with unit price "$1.00" and quantity 1
    And the grand total should be "$1.00"
    When I increase the quantity of "Mango" once
    Then the quantity of "Mango" should be 2
    And the line total for "Mango" should be "$2.00"
    And the grand total should be "$2.00"

  @negative
  Scenario: displays the empty cart when checkout is opened with no items
    Given I am signed in and viewing the Shopping page
    Then the checkout item count should be 0
    When I open Checkout Items
    Then the empty cart message should be displayed
