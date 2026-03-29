Feature: Negative validation

Scenario Outline: Missing fields validation

Given user logs in using username "Admin" and password "admin123"
When user goes to salary page
And user enters component "<component>"
And select currency "Indian Rupee"
And enters amount "<amount>"
Then system should show error

Examples:

| component | amount |
| NA | 5000 |
| Basic Pay | NA |