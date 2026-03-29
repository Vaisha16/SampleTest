package helper;

import java.time.Duration;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.openqa.selenium.By;
import org.openqa.selenium.OutputType;
import org.openqa.selenium.TakesScreenshot;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.edge.EdgeDriver;
import org.openqa.selenium.firefox.FirefoxDriver;
import org.openqa.selenium.ie.InternetExplorerDriver;
import org.openqa.selenium.safari.SafariDriver;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

public class BaseClass {

	public static WebDriver driver;
	
	protected final Logger logger = LogManager.getLogger(getClass());

	public static void launchBrowser(String browserName) {
		if (browserName == null) {
			System.out.println("Browser name is null, launching Chrome by default");
			launchChromeBrowser();
			return;
		}
		switch (browserName.toLowerCase()) {

		case "chrome":
			launchChromeBrowser();
			break;

		case "edge":
			launchEdgeBrowser();
			break;

		case "safari":
			launchSafariBrowser();
			break;

		case "firefox":
		case "gecko":
			launchFirefoxBrowser();
			break;

		case "ie":
		case "internet explorer":
			launchIEBrowser();
			break;

		default:
			System.out.println("Invalid browser name! Launching Chrome by default");
			launchChromeBrowser();
			break;
		}
	}

	public static void launchChromeBrowser() {
		driver = new ChromeDriver();
	}

	public static void launchEdgeBrowser() {
		driver = new EdgeDriver();
	}

	public static void launchSafariBrowser() {
		driver = new SafariDriver();
	}

	public static void launchFirefoxBrowser() {
		driver = new FirefoxDriver();
	}

	public static void launchIEBrowser() {
		driver = new InternetExplorerDriver();
	}

	public static void maximize() {
		driver.manage().window().maximize();
	}

	public static void minimize() {
		driver.manage().window().minimize();
	}

	public static void implicitWait(long seconds) {
		driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(seconds));
	}

	public static String getPageTitle() {
		return driver.getTitle();
	}

	public static String getUrl() {
		return driver.getCurrentUrl();
	}

	public static void openUrl(String url) {
		driver.get(url);
	}

	public static void quitBrowser() {
		if (driver != null) {
			driver.quit();
			driver = null;
		}
			
	}

	public static void click(WebElement element) {
		element.click();
	}

	public static void setText(WebElement element, String text) {
		element.sendKeys(text);
	}

//	public static String getText(WebElement element) {
//		return element.getText();
//	}
//
//	public static String getAttribute(WebElement element, String attribute) {
//		return element.getAttribute(attribute);
//	}

	public static boolean isDisplayed(WebElement element) {
		return element.isDisplayed();
	}

	public static boolean isEnabled(WebElement element) {
		return element.isEnabled();
	}
	
	public static WebElement waitForVisibility(By locator, long seconds) {
		return new WebDriverWait(driver, Duration.ofSeconds(seconds))
				.until(ExpectedConditions.visibilityOfElementLocated(locator));
	}
	
	public static WebElement waitForClickable(By locator, long seconds) {
		return new WebDriverWait(driver, Duration.ofSeconds(seconds))
				.until(ExpectedConditions.elementToBeClickable(locator));
	}
	
	public static byte[] takeScreenshotBytes() {	
		return ((TakesScreenshot) driver).getScreenshotAs(OutputType.BYTES);
    }
	
//	public static void takeScreenshot(String fileName) {
//		File src = ((TakesScreenshot) driver).getScreenshotAs(OutputType.FILE);
//		File dest = new File("./screenshots/" + fileName + ".png");
//		try {
//			FileUtils.copyFile(src, dest);
//		} catch (IOException e) {
//			e.printStackTrace();
//		}
//	}	
	
}
