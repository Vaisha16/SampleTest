$(document).ready(function() {var formatter = new CucumberHTML.DOMFormatter($('.cucumber-report'));formatter.uri("file:src/test/resources/Features/Login.feature");
formatter.feature({
  "name": "Login Page validation",
  "description": "",
  "keyword": "Feature"
});
formatter.scenario({
  "name": "Verify login page elements and text",
  "description": "",
  "keyword": "Scenario"
});
formatter.before({
  "status": "passed"
});
formatter.before({
  "status": "passed"
});
formatter.before({
  "status": "passed"
});
formatter.step({
  "name": "user is on login page",
  "keyword": "Given "
});
formatter.match({
  "location": "LoginSteps.user_is_on_login_page()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "login page url should be correct",
  "keyword": "Then "
});
formatter.match({
  "location": "LoginSteps.verifyUrl()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "login page title should be visible",
  "keyword": "And "
});
formatter.match({
  "location": "LoginSteps.verifyTitle()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "username textbox should be enabled",
  "keyword": "And "
});
formatter.match({
  "location": "LoginSteps.usernameEnabled()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "login button should be displayed",
  "keyword": "And "
});
formatter.match({
  "location": "LoginSteps.loginBtnDisplayed()"
});
formatter.result({
  "status": "passed"
});
formatter.embedding("image/png", "embedded0.png", "Verify login page elements and text");
formatter.after({
  "status": "passed"
});
formatter.after({
  "status": "passed"
});
formatter.scenarioOutline({
  "name": "invalid login",
  "description": "",
  "keyword": "Scenario Outline"
});
formatter.step({
  "name": "user logs in using username \"\u003cusername\u003e\" and password \"\u003cpassword\u003e\"",
  "keyword": "Given "
});
formatter.step({
  "name": "login should fail",
  "keyword": "Then "
});
formatter.examples({
  "name": "",
  "description": "",
  "keyword": "Examples",
  "rows": [
    {
      "cells": [
        "username",
        "password"
      ]
    },
    {
      "cells": [
        "wrong",
        "admin123"
      ]
    },
    {
      "cells": [
        "Admin",
        "wrong123"
      ]
    }
  ]
});
formatter.scenario({
  "name": "invalid login",
  "description": "",
  "keyword": "Scenario Outline"
});
formatter.before({
  "status": "passed"
});
formatter.before({
  "status": "passed"
});
formatter.before({
  "status": "passed"
});
formatter.step({
  "name": "user logs in using username \"wrong\" and password \"admin123\"",
  "keyword": "Given "
});
formatter.match({
  "location": "LoginSteps.invalidLogin(String,String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "login should fail",
  "keyword": "Then "
});
formatter.match({
  "location": "LoginSteps.failLogin()"
});
formatter.result({
  "status": "passed"
});
formatter.embedding("image/png", "embedded1.png", "invalid login");
formatter.after({
  "status": "passed"
});
formatter.after({
  "status": "passed"
});
formatter.scenario({
  "name": "invalid login",
  "description": "",
  "keyword": "Scenario Outline"
});
formatter.before({
  "status": "passed"
});
formatter.before({
  "status": "passed"
});
formatter.before({
  "status": "passed"
});
formatter.step({
  "name": "user logs in using username \"Admin\" and password \"wrong123\"",
  "keyword": "Given "
});
formatter.match({
  "location": "LoginSteps.invalidLogin(String,String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "login should fail",
  "keyword": "Then "
});
formatter.match({
  "location": "LoginSteps.failLogin()"
});
formatter.result({
  "status": "passed"
});
formatter.embedding("image/png", "embedded2.png", "invalid login");
formatter.after({
  "status": "passed"
});
formatter.after({
  "status": "passed"
});
formatter.uri("file:src/test/resources/Features/boundary.feature");
formatter.feature({
  "name": "Boundary validation",
  "description": "",
  "keyword": "Feature"
});
formatter.scenarioOutline({
  "name": "boundary amount validation",
  "description": "",
  "keyword": "Scenario Outline"
});
formatter.step({
  "name": "user logs in using username \"Admin\" and password \"admin123\"",
  "keyword": "Given "
});
formatter.step({
  "name": "user goes to salary page",
  "keyword": "When "
});
formatter.step({
  "name": "user enters component \"Basic Pay\"",
  "keyword": "And "
});
formatter.step({
  "name": "select currency \"Indian Rupee\"",
  "keyword": "And "
});
formatter.step({
  "name": "enters amount \"\u003camount\u003e\"",
  "keyword": "And "
});
formatter.step({
  "name": "system should show \"\u003cresult\u003e\"",
  "keyword": "Then "
});
formatter.examples({
  "name": "",
  "description": "",
  "keyword": "Examples",
  "rows": [
    {
      "cells": [
        "amount",
        "result"
      ]
    },
    {
      "cells": [
        "-1",
        "error"
      ]
    },
    {
      "cells": [
        "1",
        "success"
      ]
    }
  ]
});
formatter.scenario({
  "name": "boundary amount validation",
  "description": "",
  "keyword": "Scenario Outline"
});
formatter.before({
  "status": "passed"
});
formatter.before({
  "status": "passed"
});
formatter.before({
  "status": "passed"
});
formatter.step({
  "name": "user logs in using username \"Admin\" and password \"admin123\"",
  "keyword": "Given "
});
formatter.match({
  "location": "LoginSteps.invalidLogin(String,String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "user goes to salary page",
  "keyword": "When "
});
formatter.match({
  "location": "SalarySteps.openSalaryPage()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "user enters component \"Basic Pay\"",
  "keyword": "And "
});
formatter.match({
  "location": "SalarySteps.component(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "select currency \"Indian Rupee\"",
  "keyword": "And "
});
formatter.match({
  "location": "SalarySteps.currency(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "enters amount \"-1\"",
  "keyword": "And "
});
formatter.match({
  "location": "SalarySteps.amount(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "system should show \"error\"",
  "keyword": "Then "
});
formatter.match({
  "location": "SalarySteps.result(String)"
});
formatter.result({
  "status": "passed"
});
formatter.embedding("image/png", "embedded3.png", "boundary amount validation");
formatter.after({
  "status": "passed"
});
formatter.after({
  "status": "passed"
});
formatter.scenario({
  "name": "boundary amount validation",
  "description": "",
  "keyword": "Scenario Outline"
});
formatter.before({
  "status": "passed"
});
formatter.before({
  "status": "passed"
});
formatter.before({
  "status": "passed"
});
formatter.step({
  "name": "user logs in using username \"Admin\" and password \"admin123\"",
  "keyword": "Given "
});
formatter.match({
  "location": "LoginSteps.invalidLogin(String,String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "user goes to salary page",
  "keyword": "When "
});
formatter.match({
  "location": "SalarySteps.openSalaryPage()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "user enters component \"Basic Pay\"",
  "keyword": "And "
});
formatter.match({
  "location": "SalarySteps.component(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "select currency \"Indian Rupee\"",
  "keyword": "And "
});
formatter.match({
  "location": "SalarySteps.currency(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "enters amount \"1\"",
  "keyword": "And "
});
formatter.match({
  "location": "SalarySteps.amount(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "system should show \"success\"",
  "keyword": "Then "
});
formatter.match({
  "location": "SalarySteps.result(String)"
});
formatter.result({
  "status": "passed"
});
formatter.embedding("image/png", "embedded4.png", "boundary amount validation");
formatter.after({
  "status": "passed"
});
formatter.after({
  "status": "passed"
});
formatter.uri("file:src/test/resources/Features/negative.feature");
formatter.feature({
  "name": "Negative validation",
  "description": "",
  "keyword": "Feature"
});
formatter.scenarioOutline({
  "name": "Missing fields validation",
  "description": "",
  "keyword": "Scenario Outline"
});
formatter.step({
  "name": "user logs in using username \"Admin\" and password \"admin123\"",
  "keyword": "Given "
});
formatter.step({
  "name": "user goes to salary page",
  "keyword": "When "
});
formatter.step({
  "name": "user enters component \"\u003ccomponent\u003e\"",
  "keyword": "And "
});
formatter.step({
  "name": "select currency \"Indian Rupee\"",
  "keyword": "And "
});
formatter.step({
  "name": "enters amount \"\u003camount\u003e\"",
  "keyword": "And "
});
formatter.step({
  "name": "system should show error",
  "keyword": "Then "
});
formatter.examples({
  "name": "",
  "description": "",
  "keyword": "Examples",
  "rows": [
    {
      "cells": [
        "component",
        "amount"
      ]
    },
    {
      "cells": [
        "NA",
        "5000"
      ]
    },
    {
      "cells": [
        "Basic Pay",
        "NA"
      ]
    }
  ]
});
formatter.scenario({
  "name": "Missing fields validation",
  "description": "",
  "keyword": "Scenario Outline"
});
formatter.before({
  "status": "passed"
});
formatter.before({
  "status": "passed"
});
formatter.before({
  "status": "passed"
});
formatter.step({
  "name": "user logs in using username \"Admin\" and password \"admin123\"",
  "keyword": "Given "
});
formatter.match({
  "location": "LoginSteps.invalidLogin(String,String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "user goes to salary page",
  "keyword": "When "
});
formatter.match({
  "location": "SalarySteps.openSalaryPage()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "user enters component \"NA\"",
  "keyword": "And "
});
formatter.match({
  "location": "SalarySteps.component(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "select currency \"Indian Rupee\"",
  "keyword": "And "
});
formatter.match({
  "location": "SalarySteps.currency(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "enters amount \"5000\"",
  "keyword": "And "
});
formatter.match({
  "location": "SalarySteps.amount(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "system should show error",
  "keyword": "Then "
});
formatter.match({
  "location": "SalarySteps.error()"
});
formatter.result({
  "status": "passed"
});
formatter.embedding("image/png", "embedded5.png", "Missing fields validation");
formatter.after({
  "status": "passed"
});
formatter.after({
  "status": "passed"
});
formatter.scenario({
  "name": "Missing fields validation",
  "description": "",
  "keyword": "Scenario Outline"
});
formatter.before({
  "status": "passed"
});
formatter.before({
  "status": "passed"
});
formatter.before({
  "status": "passed"
});
formatter.step({
  "name": "user logs in using username \"Admin\" and password \"admin123\"",
  "keyword": "Given "
});
formatter.match({
  "location": "LoginSteps.invalidLogin(String,String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "user goes to salary page",
  "keyword": "When "
});
formatter.match({
  "location": "SalarySteps.openSalaryPage()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "user enters component \"Basic Pay\"",
  "keyword": "And "
});
formatter.match({
  "location": "SalarySteps.component(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "select currency \"Indian Rupee\"",
  "keyword": "And "
});
formatter.match({
  "location": "SalarySteps.currency(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "enters amount \"NA\"",
  "keyword": "And "
});
formatter.match({
  "location": "SalarySteps.amount(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "system should show error",
  "keyword": "Then "
});
formatter.match({
  "location": "SalarySteps.error()"
});
formatter.result({
  "status": "passed"
});
formatter.embedding("image/png", "embedded6.png", "Missing fields validation");
formatter.after({
  "status": "passed"
});
formatter.after({
  "status": "passed"
});
formatter.uri("file:src/test/resources/Features/positive.feature");
formatter.feature({
  "name": "Positive validation",
  "description": "",
  "keyword": "Feature"
});
formatter.scenarioOutline({
  "name": "Valid salary inputs",
  "description": "",
  "keyword": "Scenario Outline"
});
formatter.step({
  "name": "user logs in using username \"Admin\" and password \"admin123\"",
  "keyword": "Given "
});
formatter.step({
  "name": "user goes to salary page",
  "keyword": "When "
});
formatter.step({
  "name": "user enters component \"\u003ccomponent\u003e\"",
  "keyword": "And "
});
formatter.step({
  "name": "select currency \"Indian Rupee\"",
  "keyword": "And "
});
formatter.step({
  "name": "enters amount \"\u003camount\u003e\"",
  "keyword": "And "
});
formatter.step({
  "name": "system should show success",
  "keyword": "Then "
});
formatter.examples({
  "name": "",
  "description": "",
  "keyword": "Examples",
  "rows": [
    {
      "cells": [
        "component",
        "amount"
      ]
    },
    {
      "cells": [
        "Basic Pay",
        "5000"
      ]
    },
    {
      "cells": [
        "Allowance",
        "1"
      ]
    }
  ]
});
formatter.scenario({
  "name": "Valid salary inputs",
  "description": "",
  "keyword": "Scenario Outline"
});
formatter.before({
  "status": "passed"
});
formatter.before({
  "status": "passed"
});
formatter.before({
  "status": "passed"
});
formatter.step({
  "name": "user logs in using username \"Admin\" and password \"admin123\"",
  "keyword": "Given "
});
formatter.match({
  "location": "LoginSteps.invalidLogin(String,String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "user goes to salary page",
  "keyword": "When "
});
formatter.match({
  "location": "SalarySteps.openSalaryPage()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "user enters component \"Basic Pay\"",
  "keyword": "And "
});
formatter.match({
  "location": "SalarySteps.component(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "select currency \"Indian Rupee\"",
  "keyword": "And "
});
formatter.match({
  "location": "SalarySteps.currency(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "enters amount \"5000\"",
  "keyword": "And "
});
formatter.match({
  "location": "SalarySteps.amount(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "system should show success",
  "keyword": "Then "
});
formatter.match({
  "location": "SalarySteps.success()"
});
formatter.result({
  "status": "passed"
});
formatter.embedding("image/png", "embedded7.png", "Valid salary inputs");
formatter.after({
  "status": "passed"
});
formatter.after({
  "status": "passed"
});
formatter.scenario({
  "name": "Valid salary inputs",
  "description": "",
  "keyword": "Scenario Outline"
});
formatter.before({
  "status": "passed"
});
formatter.before({
  "status": "passed"
});
formatter.before({
  "status": "passed"
});
formatter.step({
  "name": "user logs in using username \"Admin\" and password \"admin123\"",
  "keyword": "Given "
});
formatter.match({
  "location": "LoginSteps.invalidLogin(String,String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "user goes to salary page",
  "keyword": "When "
});
formatter.match({
  "location": "SalarySteps.openSalaryPage()"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "user enters component \"Allowance\"",
  "keyword": "And "
});
formatter.match({
  "location": "SalarySteps.component(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "select currency \"Indian Rupee\"",
  "keyword": "And "
});
formatter.match({
  "location": "SalarySteps.currency(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "enters amount \"1\"",
  "keyword": "And "
});
formatter.match({
  "location": "SalarySteps.amount(String)"
});
formatter.result({
  "status": "passed"
});
formatter.step({
  "name": "system should show success",
  "keyword": "Then "
});
formatter.match({
  "location": "SalarySteps.success()"
});
formatter.result({
  "status": "passed"
});
formatter.embedding("image/png", "embedded8.png", "Valid salary inputs");
formatter.after({
  "status": "passed"
});
formatter.after({
  "status": "passed"
});
});