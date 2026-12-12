import { assert } from 'chai';
import Browser from '../../framework/browser/Browser.js';
import MainPage from '../pageObjects/MainPage.js';
import TablesPage from '../pageObjects/TablesPage.js';

const url = 'https://the-internet.herokuapp.com/';

describe('List of elements (tables)', function () {
    beforeEach(async function () {
        await Browser.openUrl(url);
        assert.isTrue(await MainPage.isPageOpened(), 'Main page should be opened');
    });

    it('Example 1 dues sum equals 251.0', async function () {
        await MainPage.clickNavigationLink('Sortable Data Tables');
        assert.isTrue(await TablesPage.isPageOpened(), 'Sortable Data Tables page should be opened');

        assert.strictEqual(await TablesPage.getDuesSum(), 251.0, 'Example 1 dues sum should equal 251.0');
    });
});
