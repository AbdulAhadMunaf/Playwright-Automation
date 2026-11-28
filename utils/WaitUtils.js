
import { expect } from '@playwright/test';

class WaitUtils {

    // Wait until an element is visible on the page
    static async waitForVisible(locator, timeout = 10000) {
        await locator.waitFor({ state: 'visible', timeout });
    }

    // Wait until an element disappears from the page
    static async waitForHidden(locator, timeout = 10000) {
        await locator.waitFor({ state: 'hidden', timeout });
    }

    // Wait until the page has finished loading
    static async waitForPageLoad(page, state = 'domcontentloaded') {
        await page.waitForLoadState(state);
    }

    // Wait until the URL matches a pattern, e.g. /SelectHotel/
    static async waitForUrl(page, urlPattern, timeout = 30000) {
        await page.waitForURL(urlPattern, { timeout });
    }

    // Wait until an input box has a non-empty value (e.g. the order number)
    static async waitForValue(locator, timeout = 30000) {
        await expect(locator).toHaveValue(/\S+/, { timeout });
    }
}

export default WaitUtils;
