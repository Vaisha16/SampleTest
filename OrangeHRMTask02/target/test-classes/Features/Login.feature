Feature: Login Page validation

Scenario: Verify login page elements and text

Given user is on login page
Then login page url should be correct
And login page title should be visible
And username textbox should be enabled
And login button should be displayed


Scenario Outline: invalid login

Given user logs in using username "<username>" and password "<password>"
Then login should fail

Examples:

| username | password |
| wrong | admin123 |
| Admin | wrong123 |