package stepDefinition;

import org.junit.Assert;

import helper.BaseClass;
import io.cucumber.java.en.*;

import pageObjects.*;

public class SalarySteps extends BaseClass {

	LoginPage login = new LoginPage(driver);

	SalaryPage salary = new SalaryPage(driver);
	
	String component;
	String currency;
	String amount;

	@Given("user goes to salary page")
	public void openSalaryPage() {
		salary.openSalaryPage();
	}

	@When("user enters component {string}")
	public void component(String comp) {

		component = comp;
	}

	@When("select currency {string}")
	public void currency(String curr) {

		currency = curr;
	}

	@When("enters amount {string}")
	public void amount(String amt) {

		amount = amt;

		salary.addComponent(component, currency, amount);
	}

	@Then("system should show success")
	public void success() {

		Assert.assertFalse("Error message displayed when expecting success", salary.errorDisplayed());
	}

	@Then("system should show error")
	public void error() {

		Assert.assertTrue("Expected error message was not displayed", salary.errorDisplayed());
	}

	@Then("system should show {string}")
	public void result(String res) {

		if (res.equalsIgnoreCase("error")) {

			Assert.assertTrue("Error not displayed", salary.errorDisplayed());
		} else {

			Assert.assertFalse("Error displayed", salary.errorDisplayed());
		}
	}
}