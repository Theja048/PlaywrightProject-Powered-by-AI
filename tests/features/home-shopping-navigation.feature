@home
Feature: Home page Shopping navigation
  As an authenticated user
  I want to access the Shopping page from Home
  So that I can browse products

  Scenario Outline: shows Shopping tab and navigates to the Shopping page
    Given I open the Scripted QA login page
    When I sign in using username "<username>" and password "<password>"
    Then I should see the home page
    And the Shopping tab should be visible
    When I select the Shopping tab
    Then the Shopping products page should be displayed

    Examples:
      | username | password  |
      | admin    | Pass@9211 |

  Scenario: preserves the authenticated navigation after opening Shopping
    Given I open the Scripted QA login page
    When I sign in using username "admin" and password "Pass@9211"
    Then I should see the home page
    When I select the Shopping tab
    Then the Shopping products page should be displayed
    And the authenticated navigation controls should remain visible

  Scenario: redirects signed-out visitors before they can see Shopping navigation
    Given I navigate directly to Home while signed out
    Then I should be redirected to the login page
    And the Shopping tab should not be available
