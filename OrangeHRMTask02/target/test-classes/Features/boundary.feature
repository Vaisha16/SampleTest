Feature: Boundary validation

Scenario Outline: boundary amount validation

Given user logs in using username "Admin" and password "admin123"
When user goes to salary page
And user enters component "Basic Pay"
And select currency "Indian Rupee"
And enters amount "<amount>"
Then system should show "<result>"

Examples:

| amount | result |
| -1 | error |
|1|success|