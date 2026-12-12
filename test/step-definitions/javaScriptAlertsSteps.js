import { Then, When } from '@wdio/cucumber-framework'
import { assert } from 'chai'

import JavaScriptAlertsPage from '../page-objects/javaScriptAlertsPage.js'

Then('the JavaScript Alerts page is opened', async () => {
    assert.isTrue(await JavaScriptAlertsPage.isPageOpened(), 'JavaScript Alerts page should be opened');
});

When("I click the 'Click for JS Alert' button", async () => {
    await JavaScriptAlertsPage.clickForJSAlertButton();
});

When('I accept the alert', async () => {
    await JavaScriptAlertsPage.acceptJSAlert();
});

Then(/^the result message is '(.*)'$/, async (expectedText) => {
    assert.strictEqual(await JavaScriptAlertsPage.getResultText(), expectedText, 'Success message should be displayed');
});
