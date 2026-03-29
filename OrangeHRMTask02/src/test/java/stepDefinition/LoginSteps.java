package stepDefinition;

import org.junit.Assert;

import helper.BaseClass;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import pageObjects.LoginPage;

public class LoginSteps extends BaseClass {

	LoginPage login = new LoginPage(driver);

	@Given("user is on login page")
	public void user_is_on_login_page() {

	}
	
	@Given("user logs in using username {string} and password {string}")
	public void invalidLogin(String user, String pass) {

		login.login(user, pass);
	}

	@Then("login page should display")
	public void verifyLoginPage() {

		Assert.assertTrue("User is not redirected to login page", driver.getCurrentUrl().contains("login"));
	}

	@Then("login should fail")
	public void failLogin() {

		Assert.assertTrue("Login error message was expected but not displayed", login.loginErrorDisplayed());
	}

	@Then("login page url should be correct")
	public void verifyUrl() {

		Assert.assertTrue(

				"Login URL mismatch",

				login.getPageUrl().contains("login"));
	}

	@Then("login page title should be visible")
	public void verifyTitle() {

		Assert.assertTrue(

				"Login title not visible",

				login.isLoginTitleVisible());
	}

	@Then("username textbox should be enabled")
	public void usernameEnabled() {

		Assert.assertTrue(

				"Username textbox disabled",

				login.isUsernameEnabled());
	}

	@Then("login button should be displayed")
	public void loginBtnDisplayed() {

		Assert.assertTrue(

				"Login button not displayed",

				login.isLoginButtonDisplayed());
	}
}