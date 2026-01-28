class HomePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Route picker
    this.routeTrigger = page.getByTestId("outbound-route-display");
    this.routeSearchInput = page.getByRole("textbox").first(); 

    // Search for places to stay checkbox 
    this.accommodationCheckbox = page.getByTestId("checkbox-checked");

    // Search submit
    this.searchButton = page.getByTestId("button-submit");
    this.routeOption = page.getByTestId("Dover-Calais")

    // Add vehicle
    this.chooseVehicleFromList = page.getByTestId('display-selected-vehicle-name')
    this.selectVeicle = page.getByTestId('DirectionsBikeIcon')

    // Add passanger
    this.passanger = page.getByTestId('outbound-adults')
    this.adult = page.getByTestId('AddIcon').first()
    this.buttonDone = page.getByTestId('button-done')
    this.searchButton = page.getByTestId('button-submit')
  }

  async goto() {
    await this.page.goto("https://www.directferries.co.uk/");
  }

  // Wait briefly for cookie banner to appear, then accept if it does
  async acceptCookiesIfPresent() {
    const acceptBtn = this.page.getByRole("button", { name: /accept/i }).first();
    try {
      await acceptBtn.waitFor({ state: "visible", timeout: 5000 });
      await acceptBtn.click();
    } catch {
    }
  }

  // Untick places to stay to avoid booking.com
  async untickPlacesToStay() {
    await this.accommodationCheckbox.click();
  }

  // Route selection: works for Dover-Calais AND Calais-Dover
  async selectRoute(routeText) {
    await this.routeTrigger.waitFor({ state: "visible" });
    await this.routeTrigger.click();

    await this.routeSearchInput.waitFor({ state: "visible" });
    await this.routeSearchInput.fill(routeText);
    await this.routeOption.click()

    // Choose vehicle
    await this.chooseVehicleFromList.click()
    await this.selectVeicle.click()

    // Choose passagers
    await this.passanger.click()
    await this.adult.click()
    await this.buttonDone.click()

  }

  async submitSearch() {
    await this.searchButton.click();
  }

  // Method for the test flow
  async searchForRoute(routeText) {
    await this.selectRoute(routeText);
    await this.submitSearch();
  }
}

module.exports = { HomePage };
