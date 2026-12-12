@upload
Feature: File Upload Tests

  Background:
    Given I open the main page

  Scenario: File name on Upload page is correct
    When I click the 'File Upload' link on the main page
    Then the File Upload page is opened
    When I upload the 'upload.txt' file and click the Upload button
    Then the uploaded file name is 'upload.txt'
