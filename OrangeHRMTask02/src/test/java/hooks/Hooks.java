package hooks;

import java.io.IOException;

import com.aventstack.extentreports.ExtentTest;
import com.aventstack.extentreports.MediaEntityBuilder;

import helper.BaseClass;
import helper.ConfigReader;
import io.cucumber.core.api.Scenario;
import io.cucumber.java.*;

public class Hooks extends BaseClass {

	private static ExtentTest test;

	static String scenarioName;

	@Before(order = 0)
	public void loadConfig() {

		ConfigReader.loadConfig();
	}

	@Before(order = 1)
	public void setUp() {
		launchBrowser(ConfigReader.getProperty("browser"));
		maximize();
		implicitWait(Long.parseLong(ConfigReader.getProperty("implicitWait")));
	}

	@Before(order = 2)
	public void openUrl() {
		openUrl(ConfigReader.getProperty("BaseUrl"));
	}

//	@AfterStep
//	public void takeScreenshotOnFailure(Scenario scenario) throws IOException {
//		final byte[] screenshot = takeScreenshotBytes();
//
//		String base64Image = java.util.Base64.getEncoder().encodeToString(screenshot);
//
//		if (scenario.isFailed()) {
//			test.fail("Step Failed", MediaEntityBuilder.createScreenCaptureFromBase64String(base64Image).build());
//		} else {
//			test.pass("Step Passed", MediaEntityBuilder.createScreenCaptureFromBase64String(base64Image).build());
//		}
//	}

	@After(order = 1)
	public void endScenario(Scenario scenario) {
		scenario.embed(takeScreenshotBytes(), "image/png", scenario.getName());
	}

	@After(order = 0)
	public void tearDown() {
		quitBrowser();
	}
}
