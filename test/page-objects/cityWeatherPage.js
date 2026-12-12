import BasePage from '../../framework/page/BasePage.js';

class CityWeatherPage extends BasePage {

  constructor(cityName) {
    super();
    this.cityName = cityName;
    this.cityHeaderSelector = '//*[@class="header-loc"]';
  }

  async cityPageIsDisplayed() {
    const cityWeatherHeader = await browser.$(this.cityHeaderSelector);
    return await cityWeatherHeader.waitForExist({ timeout: 10000 });
  }

  async getDisplayedCityName() {
    const cityWeatherHeader = await browser.$(this.cityHeaderSelector);
    await cityWeatherHeader.waitForExist({ timeout: 10000 });
    return await cityWeatherHeader.getText();
  }

  async pageBack(){
    await browser.back();
  }

}
  export default CityWeatherPage;