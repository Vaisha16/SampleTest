package pageObjects;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;

import helper.BaseClass;

public class LoginPage extends BaseClass{

	WebDriver driver;

	public LoginPage(WebDriver driver) {

		this.driver = driver;
	}

	By username = By.name("username");

	By password = By.name("password");

	By pageTitle = By.xpath("//h5[text()='Login']");

	By loginBtn = By.xpath("//button[@type='submit']");

	By loginError = By.xpath("//p[contains(@class,'alert')]");

	
	public void login(String user, String pass) {
		
		setText(driver.findElement(username), user);
		
		setText(driver.findElement(password), pass);
		
		click(driver.findElement(loginBtn));
	}

	public boolean loginErrorDisplayed() {

		return driver.findElements(loginError).size() > 0;
	}

	public boolean isUsernameDisplayed() {

		return isDisplayed(driver.findElement(username));
	}

	public boolean isUsernameEnabled() {

		return isEnabled(driver.findElement(username));
	}

	public boolean isLoginButtonDisplayed() {
		
		return isDisplayed(driver.findElement(loginBtn));
	}
	
	public boolean isLoginTitleVisible() {

		return isDisplayed(driver.findElement(pageTitle));
	}

	public String getPageUrl() {
		return getUrl();
	}
}