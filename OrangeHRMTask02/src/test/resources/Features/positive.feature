Feature: Positive validation

Scenario Outline: Valid salary inputs

Given user logs in using username "Admin" and password "admin123"
When user goes to salary page
And user enters component "<component>"
And select currency "Indian Rupee"
And enters amount "<amount>"
Then system should show success

Examples:

| component | amount |
| Basic Pay | 5000 |
| Allowance | 1 |