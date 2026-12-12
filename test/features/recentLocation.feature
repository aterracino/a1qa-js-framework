Feature: Recent Location Test

Scenario: Recent Location Test case
    Given I am on the "AccuWeather Main Page" page
    When I input "London" in the search field
    And Click the first search result
    When I go back to main page and its displayed
    And I click the first city in Recent Locations
    Then The city weather page header contains city name from the search