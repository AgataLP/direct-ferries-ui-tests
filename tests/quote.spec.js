const { test, expect } = require("@playwright/test");
const { HomePage } = require("../pages/HomePage");
const { ResultsPage } = require("../pages/ResultsPage");

test.describe("Direct Ferries quote search", () => {
  const testCases = [
    { name: "Dover → Calais", route: "Dover-Calais" },
    { name: "Calais → Dover", route: "Calais-Dover" },
  ];

  for (const tc of testCases) {
    test(tc.name, async ({ page }) => {
      const homePage = new HomePage(page);
      const resultsPage = new ResultsPage(page);

      await homePage.goto();
      await homePage.acceptCookiesIfPresent();
      await homePage.untickPlacesToStay();

      await homePage.searchForRoute(tc.route);

      // Sanity check
      await expect(page).not.toHaveURL("https://www.directferries.co.uk/");

      // Click first Continue on results 
      await resultsPage.selectAnyQuote();
    });
  }
});
