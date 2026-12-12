import { Then, When } from '@wdio/cucumber-framework'
import { assert } from 'chai'

import DynamicControlsPage from '../page-objects/dynamicControlsPage.js'

let randomText;

Then('the Dynamic Controls page is opened', async () => {
    assert.isTrue(await DynamicControlsPage.isPageOpened(), 'Dynamic Controls page should be opened');
});

When("I click the 'Enable' button", async () => {
    await DynamicControlsPage.clickEnableButton();
});

Then('the input is enabled', async () => {
    assert.isTrue(await DynamicControlsPage.isInputEnabled(), 'Enable/disable input should be enabled');
});

When('I type random text into the input', async () => {
    randomText = Math.random().toString(36).slice(2, 10);
    await DynamicControlsPage.typeText(randomText);
});

Then('the random text is displayed in the input', async () => {
    assert.strictEqual(await DynamicControlsPage.getInputValue(), randomText, 'Random text should be displayed');
});
