import { Then, When } from '@wdio/cucumber-framework'
import { assert } from 'chai'

import FramesPage from '../page-objects/framesPage.js'
import IFramePage from '../page-objects/iFramePage.js'

let randomText;

Then('the Frames page is opened', async () => {
    assert.isTrue(await FramesPage.isPageOpened(), 'Frames page should be opened');
});

When(/^I click the '(.*)' link on the Frames page$/, async (linkText) => {
    await FramesPage.clickLink(linkText);
});

Then('the iFrame page is opened', async () => {
    assert.isTrue(await IFramePage.isPageOpened(), 'iFrame page should be opened');
});

When('I type random text into the editor', async () => {
    randomText = Math.random().toString(36).slice(2, 8);
    await IFramePage.typeInEditor(randomText);
});

Then(/^'(.*)' plus the random text is displayed in the editor$/, async (defaultText) => {
    assert.strictEqual(await IFramePage.getEditorText(), defaultText + randomText, 'Default text + random text should be displayed');
});

When('I undo the changes with the Edit menu', async () => {
    await IFramePage.undoWithEditMenu();
});

Then(/^'(.*)' is displayed in the editor$/, async (expectedText) => {
    assert.strictEqual(await IFramePage.getEditorText(), expectedText, 'Default text should be displayed');
});
