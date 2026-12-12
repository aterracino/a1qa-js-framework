import { Given, When } from '@wdio/cucumber-framework'
import { assert } from 'chai'

import Browser from '../../framework/browser/Browser.js'
import MainPage from '../page-objects/mainPage.js'

const mainPageUrl = 'https://the-internet.herokuapp.com/';

Given(/^I am on the '(.*)' page$/, async (page) => {
    await Browser.openUrl(mainPageUrl);
    await MainPage.clickNavigationLink(page);
});

Given('I open the main page', async () => {
    await Browser.openUrl(mainPageUrl);
    assert.isTrue(await MainPage.isPageOpened(), 'Main page should be opened');
});

When(/^I click the '(.*)' link on the main page$/, async (linkText) => {
    await MainPage.clickNavigationLink(linkText);
});
