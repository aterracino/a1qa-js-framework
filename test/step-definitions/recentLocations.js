import { Then, When } from '@wdio/cucumber-framework'
import MainPage from '../page-objects/mainPage.js'
import CityWeatherPage from '../page-objects/cityWeatherPage.js'
import { assert } from 'chai'

const cityName = "London"
const cityWeatherPage = new CityWeatherPage(cityName);

When('I input "London" in the search field', async() => {
  await MainPage.inputFieldClick();
  await MainPage.inputTextIntoSearch(cityName);
});

When('Click the first search result', async() => {
  await MainPage.clickFirstSearchResult();
});

When('I go back to main page and its displayed', async() => {
  await cityWeatherPage.cityPageIsDisplayed();

  await browser.waitUntil(
    async () => (await cityWeatherPage.getDisplayedCityName()).includes(cityName),
    { timeout: 10000, timeoutMsg: 'City page did not load' }
  );

  await browser.waitUntil(
    async () => (await browser.execute(() => document.readyState)) === 'complete',
    { timeout: 20000, timeoutMsg: 'City page did not finish loading' }
  );

  await browser.pause(5000);

  await cityWeatherPage.pageBack();
  await browser.refresh();

  const pageState = await MainPage.isPageOpened();
  assert.isTrue(pageState, 'Main Page should be displayed');
});

When('I click the first city in Recent Locations', async() => {
  await MainPage.clickFirstRecentLocation(cityName);
});

Then('The city weather page header contains city name from the search', async() => {
  const displayedCity = await cityWeatherPage.getDisplayedCityName();
  assert.include(displayedCity, cityName, 'City weather page header should match the searched city name');
});


