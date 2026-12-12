import BasePage from '../../framework/page/BasePage.js'
import { Button, Label, Input } from '../../framework/elements/index.js'

class MainPage extends BasePage {
  constructor() {
    super(new Label('//*[@class="accuweather"]', 'AccuWeather Page'), 'AccuWeather Main Page');

    this.inputField = new Input('//input[@class="search-input"]', 'Search Input');
    this.unitValue = new Label('//*[@class="recent-location-temp-unit"]')
    this.hamburgerMenu = new Button('//*[@data-qa="navigationMenu"]', 'Hamburger Menu');
    this.settingsLink = new Button('//*[@class="settings-link"]')
    this.currentLocation = new Label('//*[@class="current-location-text"]')
  }

  async inputFieldClick(){
    await this.inputField.click();
  }
  async inputTextIntoSearch(text) {
    await this.inputField.typeText(text);
  }

  async getInputTextSearch() {
    return await this.inputField.getText();
  }

  async searchResultsDisplayed() {
    const resultList = await browser.$('//*[@class="search-results"]');
    return await resultList.waitForDisplayed();
  }

  async clickFirstSearchResult() {
    const firstResult = await browser.$('.results-container > *:first-child');
    await firstResult.waitForDisplayed({ timeout: 10000 });
    await firstResult.scrollIntoView({ block: 'center' });
    try {
      await firstResult.waitForClickable({ timeout: 5000 });
      await firstResult.click();
    } catch (e) {
      await browser.execute((el) => el.click(), firstResult);
    }
  }

  async clickFirstRecentLocation(cityName){
    const firstRecLocation = await browser.$(`//*[contains(@class,"recent-location-item")][contains(., "${cityName}")]`);
    await firstRecLocation.waitForExist({ timeout: 10000 });
    await firstRecLocation.click()
  }

  async getFieldLabel(){
    await this.currentLocation.state().waitForDisplayed();
    return await this.currentLocation.getText();
  }

  async getUnitsValue() {
    return await this.unitValue.getText();
  }

  async clickHamburgerMenu() {
    await this.hamburgerMenu.click();
  }

  async settingsButton() {
    await this.settingsLink.click()
  }

  async acceptCookies() {
    const acceptButton = await $('//*[@id="ketch-banner-button-primary"]');
    try {
      await acceptButton.waitForDisplayed({ timeout: 5000 });
      await acceptButton.click();
    } catch (e) {
    }
  }
}

export default new MainPage();