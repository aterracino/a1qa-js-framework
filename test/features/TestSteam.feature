@steam
Feature: Check Steam Page

Scenario: Steam Test Case
    Given I am on "Steam Main Page" page
    Then The Steam logo is displayed
    When I click on "About Valve" on the Steam page
    When I go back to Steam Page
    Then The install button is displayed