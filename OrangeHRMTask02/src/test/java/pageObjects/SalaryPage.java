package pageObjects;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;

import helper.BaseClass;

public class SalaryPage extends BaseClass{

	WebDriver driver;

	public SalaryPage(WebDriver driver) {
		this.driver = driver;
	}

	By pimMenu = By.xpath("//span[text()='PIM']");

	By employee = By.xpath("(//div[@role='row'])[2]");

	By salaryTab = By.xpath("//a[text()='Salary']");

	By addBtn = By.xpath("//button[text()=' Add ']");

	By componentName = By.xpath("//label[text()='Salary Component']/ancestor::div[2]/descendant::input");

	By amount = By
			.xpath("//label[normalize-space()='Amount']/ancestor::div[contains(@class,'oxd-input-group')]//input");

	By saveBtn = By.xpath("//button[@type='submit']");

	By errorMsg = By.xpath("//span[contains(@class,'error')]");

	By currencyDrpdwn = By.xpath(
			"//label[normalize-space()='Currency']/ancestor::div[contains(@class,'oxd-input-group')]//div[contains(@class,'oxd-select-text-input')]");


	public void openSalaryPage() {
		
		waitForClickable(pimMenu, 10);
		click(driver.findElement(pimMenu));
		waitForClickable(employee, 10);
		click(driver.findElement(employee));
		waitForClickable(salaryTab, 10);
		click(driver.findElement(salaryTab));
	}

	public void addComponent(String comp, String currency, String amt) {

		waitForClickable(addBtn, 10);
		click(driver.findElement(addBtn));

		if (!comp.equals("NA")) {
			setText(driver.findElement(componentName), comp);
		}

		if (!currency.equals("NA") || !currency.equals(" ")) {
			click(driver.findElement(currencyDrpdwn));
			click(driver.findElement(By.xpath("//div[@role='listbox']//span[text()='" + currency + "']")));
		}

		if (!amt.equals("NA")) {
			setText(driver.findElement(amount), amt);
		}

		click(driver.findElement(saveBtn));
	}

	public boolean errorDisplayed() {

		return driver.findElements(errorMsg).size() > 0;
	}
}