package testRunner;

import org.junit.AfterClass;
import org.junit.runner.RunWith;

import io.cucumber.junit.Cucumber;
import io.cucumber.junit.CucumberOptions;

@RunWith(Cucumber.class)
@CucumberOptions(
		features = "src/test/resources/Features", 
		glue =  {"stepDefinition", "hooks"},
		plugin = {
				"pretty",
				"html:src/test/resources/Reports/HTMLReport.html",
		        },
		dryRun = false)


public class TestRunner {
	@AfterClass
	public static void result() {
	
	}

}
