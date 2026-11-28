
class ScreenshotUtils {

    // Turn a test name into a safe file name
    static toFileName(name) {
        return name.replace(/[^a-zA-Z0-9-_]+/g, '-');
    }

    // Save a full-page screenshot to the screenshots/ folder
    static async takeScreenshot(page, name) {
        const path = `screenshots/${ScreenshotUtils.toFileName(name)}.png`;

        await page.screenshot({ path, fullPage: true });

        return path;
    }

    // Save a screenshot of one element only
    static async takeElementScreenshot(locator, name) {
        const path = `screenshots/${ScreenshotUtils.toFileName(name)}.png`;

        await locator.screenshot({ path });

        return path;
    }

    // Attach a screenshot to the HTML / Allure report for the current test
    static async attachToReport(page, testInfo, name = 'screenshot') {
        await testInfo.attach(name, {
            body: await page.screenshot({ fullPage: true }),
            contentType: 'image/png'
        });
    }
}

export default ScreenshotUtils;
