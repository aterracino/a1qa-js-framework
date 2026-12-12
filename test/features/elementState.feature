@elementState
Feature: Element State Tests

  Background:
    Given I open the main page

  Scenario: Enabled input accepts random text
    When I click the 'Dynamic Controls' link on the main page
    Then the Dynamic Controls page is opened
    When I click the 'Enable' button
    Then the input is enabled
    When I type random text into the input
    Then the random text is displayed in the input
