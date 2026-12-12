@alert
Feature: Alert Tests

  Background:
    Given I open the main page

  Scenario: Success message is displayed after accepting the JS alert
    When I click the 'JavaScript Alerts' link on the main page
    Then the JavaScript Alerts page is opened
    When I click the 'Click for JS Alert' button
    And I accept the alert
    Then the result message is 'You successfully clicked an alert'
