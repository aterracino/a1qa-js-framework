import { Then, When } from '@wdio/cucumber-framework'
import MainPage from '../page-objects/mainPage.js'
import CityWeatherPage from '../page-objects/cityWeatherPage.js'
import { assert } from 'chai'

const cityName = "New York"

When('I input "New York" in the search field', async() => {
  await MainPage.inputFieldClick();
  await MainPage.inputTextIntoSearch(cityName);
  assert.isTrue(await MainPage.searchResultsDisplayed(), 'Search results list should be displayed');
});

When('I click the first search result', async() => {
  await MainPage.clickFirstSearchResult()
});

Then('City Weather page should be displayed', async () => {
  const cityWeatherPage = new CityWeatherPage(cityName);
  assert.isTrue(await cityWeatherPage.cityPageIsDisplayed(), 'City weather page should be displayed');
});
