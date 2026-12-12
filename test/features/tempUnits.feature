Feature: Search City Test

Scenario: Search City Test case
    Given I am on the "AccuWeather Main Page" page
    And Units value is 'C'
    When I click the header menu
    And I click on "Settings"
    Then The settings page should be displayed
    When I select Imperial Units
    And I go back to main page
    Then The temperature is indicated in 'F' units