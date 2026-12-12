import Browser from '../../framework/browser/Browser.js';
import MainPage from '../pageObjects/MainPage.js';
import CheckboxesPage from '../pageObjects/CheckboxesPage.js';
import { assert } from 'chai';

const url = 'https://the-internet.herokuapp.com/'

describe.skip('Second Practice', function() {
    it('Checkboxes checks', async function() {
        await Browser.openUrl(url);
        const pageValue = await MainPage.isPageOpened();
        assert.isTrue(pageValue, 'MainPage is opened');

        await MainPage.clickNavigationLink('Checkboxes');
        const checkboxPage = await CheckboxesPage.isPageOpened();
        assert.isTrue(checkboxPage, 'Checkboxes Page is opened');

        await CheckboxesPage.firstCheckbox();
        const isChecked = await CheckboxesPage.inputCheck();
        assert.isTrue(isChecked, 'First box Checked');

        await browser.back();
        assert.isTrue(await MainPage.isPageOpened(), 'Got back to MainPage');
    })
})
