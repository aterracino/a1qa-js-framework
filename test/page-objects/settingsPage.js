import BasePage from '../../framework/page/BasePage.js';
import { Dropdown } from '../../framework/elements/index.js'

class SettingsPage extends BasePage {
  constructor() {
    super();
    this.unitsDropdown = new Dropdown('//*[@id="unit"]', 'Units Dropdown');
  }


  async settingsPageDisplayed() {
    const url = await browser.getUrl();
    return url.includes('/settings');
  }

  async selectUnitsOption(value) {
    await this.unitsDropdown.selectOptionByValue(value);
    await browser.waitUntil(
        async () => (await $('//*[@id="unit"]').getValue()) === value,
        { timeout: 10000, timeoutMsg: `Units option ${value} was not selected` }
    );
  }

  async pageBack(){
    await browser.back();
  }
}

export default new SettingsPage;