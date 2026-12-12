Feature: Search City Test

Scenario: Search City Test case
    Given I am on the "AccuWeather Main Page" page
    When I input "New York" in the search field
    And I click the first search result
    Then City Weather page should be displayed