class ResultsPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.continueButton = page.locator('a:has-text("Continue")').first();
  }

  // Select any quote and stop after pressing first Continue
  async selectAnyQuote() {
    await this.continueButton.waitFor({ state: "visible" });
    await this.continueButton.click();
  }
}

module.exports = { ResultsPage };
