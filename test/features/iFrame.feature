@iframe
Feature: IFrame Tests

  Background:
    Given I open the main page

  Scenario: Random text is added to the editor and undone with the Edit menu
    When I click the 'Frames' link on the main page
    Then the Frames page is opened
    When I click the 'iFrame' link on the Frames page
    Then the iFrame page is opened
    When I type random text into the editor
    Then 'Your content goes here.' plus the random text is displayed in the editor
    When I undo the changes with the Edit menu
    Then 'Your content goes here.' is displayed in the editor
