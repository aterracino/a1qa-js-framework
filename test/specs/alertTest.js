import { assert } from 'chai';
import Browser from '../../framework/browser/Browser.js';
import MainPage from '../pageObjects/MainPage.js';
import AlertsPage from '../pageObjects/AlertsPage.js';

const url = 'https://the-internet.herokuapp.com/';

describe('Alert handling', function () {
    beforeEach(async function () {
        await Browser.openUrl(url);
        assert.isTrue(await MainPage.isPageOpened(), 'Main page should be opened');
    });

    it('Success message is shown after accepting the JS alert', async function () {
        await MainPage.clickNavigationLink('JavaScript Alerts');
        assert.isTrue(await AlertsPage.isPageOpened(), 'JavaScript Alerts page should be opened');

        await AlertsPage.clickJsAlert();
        assert.isTrue(await Browser.Dialog.isDialogOpened(), 'JS alert should be opened');

        await Browser.Dialog.acceptDialog();
        assert.strictEqual(await AlertsPage.getResultText(), 'You successfully clicked an alert', 'Success message should be displayed');
    });
});
