
class NavigationUtils {

    // Open a page relative to baseURL, e.g. 'SearchHotel.php'
    static async goTo(page, path = './') {
        await page.goto(path);
    }

    // Click a link in the top navigation bar by its visible text
    static async clickNavLink(page, linkText) {
        await page.getByRole('link', { name: linkText }).click();
    }

    static async goToSearchHotel(page) {
        await NavigationUtils.clickNavLink(page, 'Search Hotel');
    }

    static async goToBookedItinerary(page) {
        // This page loads slowly because it lists every booking
        await page.goto('BookedItinerary.php', {
            waitUntil: 'domcontentloaded',
            timeout: 60000
        });
    }

    static async goToChangePassword(page) {
        await NavigationUtils.clickNavLink(page, 'Change Password');
    }

    static async goBack(page) {
        await page.goBack();
    }

    static async refresh(page) {
        await page.reload();
    }
}

export default NavigationUtils;
