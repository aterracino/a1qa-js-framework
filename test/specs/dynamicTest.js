import Browser from '../../framework/browser/Browser.js';
import MainPage from '../pageObjects/MainPage.js';
import DynamicPage from '../pageObjects/DynamicPage.js';
import { assert } from 'chai';

const url = 'https://the-internet.herokuapp.com/'

describe.skip('Main Page', function(){
    it('Check that im on the main page', async function() {
        await Browser.openUrl(url);
        const pageValue = await MainPage.isPageOpened();
        assert.isTrue(pageValue, 'MainPage is opened');

        await MainPage.clickNavigationLink('Dynamic Controls');
        const dynamicPageVal = await DynamicPage.isPageOpened();
        assert.isTrue(dynamicPageVal, 'Dynamic Page is opened');

        await DynamicPage.enableClick();

        const inputEnabled = await DynamicPage.inputCheck();
        assert.isTrue(inputEnabled, 'Input is enabled');

        await browser.back();
        assert.isTrue(await MainPage.isPageOpened(), 'Got back to MainPage');

    })

})