import { assert } from 'chai';
import Browser from '../../framework/browser/Browser.js';
import MainPage from '../pageObjects/MainPage.js';
import DynamicControlsPage from '../pageObjects/DynamicControlsPage.js';

const url = 'https://the-internet.herokuapp.com/';

describe('Element state', function () {
    beforeEach(async function () {
        await Browser.openUrl(url);
        assert.isTrue(await MainPage.isPageOpened(), 'Main page should be opened');
    });

    it('Enabled input accepts random text', async function () {
        await MainPage.clickNavigationLink('Dynamic Controls');
        assert.isTrue(await DynamicControlsPage.isPageOpened(), 'Dynamic Controls page should be opened');

        await DynamicControlsPage.clickEnable();
        assert.isTrue(await DynamicControlsPage.isInputEnabled(), 'Enable/disable input should be enabled');

        const randomText = Math.random().toString(36).slice(2, 10);
        await DynamicControlsPage.typeText(randomText);
        assert.strictEqual(await DynamicControlsPage.getInputValue(), randomText, 'Random text should be displayed in the input');
    });
});
