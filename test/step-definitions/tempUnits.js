import { Then, When } from '@wdio/cucumber-framework'
import MainPage from '../page-objects/mainPage.js'
import SettingsPage from '../page-objects/settingsPage.js';
import { assert } from 'chai'


When(/^Units value is '(.*)'$/, async(value) => {
    const unitsValue = await MainPage.getUnitsValue();
    assert.strictEqual(unitsValue, value, 'Units value should be C');
});

When('I click the header menu', async() => {
    await MainPage.clickHamburgerMenu();
});

When('I click on "Settings"', async() => {
    await MainPage.settingsButton();
});

Then('The settings page should be displayed', async () => {
    assert.isTrue(await SettingsPage.settingsPageDisplayed(), 'Settings page should be displayed')
});

When('I select Imperial Units', async() => {
    await SettingsPage.selectUnitsOption('F');
});

When('I go back to main page', async() => {
    await SettingsPage.pageBack();
    await browser.refresh();
    await MainPage.isPageOpened();
});


Then(/^The temperature is indicated in '(.*)' units$/, async (value) => {
    const updatedUnitsValue = await MainPage.getUnitsValue();
    assert.strictEqual(updatedUnitsValue, value, 'Units value should be F');
});
