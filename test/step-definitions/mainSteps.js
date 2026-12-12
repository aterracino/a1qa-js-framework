import { Given } from '@wdio/cucumber-framework'
import { assert } from 'chai'

import MainPage from '../page-objects/mainPage.js'
import Browser from '../../framework/browser/Browser.js'

Given('I am on the "AccuWeather Main Page" page', async () => {
    await Browser.openUrl('https://www.accuweather.com/');
    await MainPage.acceptCookies();
    const pageState = await MainPage.isPageOpened();
    assert.isTrue(pageState, 'Main Page should be displayed');
});

