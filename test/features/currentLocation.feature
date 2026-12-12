Feature: Search City Test

Scenario: Search City Test case
    Given I am on the "AccuWeather Main Page" page
    When I click the search field
    Then I should see label 'Use your current location'