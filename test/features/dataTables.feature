@dataTables
Feature: Data Table Tests

  Background:
    Given I open the main page

  Scenario: Example 1 dues sum equals 251.0
    When I click the 'Sortable Data Tables' link on the main page
    Then the Data Tables page is opened
    And the sum of dues in the first table is '251.0'
