@download
Feature: File Download Tests

  Background:
    Given I open the main page

  Scenario: "test.txt" file is downloaded
    When I click the 'File Download' link on the main page
    Then the File Download page is opened
    And the 'test.txt' file link is displayed
    When I download the 'test.txt' file
    Then the 'test.txt' file is downloaded
