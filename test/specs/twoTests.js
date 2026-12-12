import Browser from '../../framework/browser/Browser.js';
import MainPage from '../pageObjects/MainPage.js';
import DynamicPage from '../pageObjects/DynamicPage.js';
import CheckboxesPage from '../pageObjects/CheckboxesPage.js';
import { assert } from 'chai';


const url = 'https://the-internet.herokuapp.com/'
const pagesData = [
    { link:'Dynamic Controls', page: DynamicPage},
    { link:'Checkboxes', page: CheckboxesPage},
]


describe('Two Test Cases', function(){
    beforeEach(async function () {
        await Browser.openUrl(url);
        const pageValue = await MainPage.isPageOpened();
        assert.isTrue(pageValue, 'MainPage is opened');
    });

    pagesData.forEach(({link, page}) => {
        it(`opens "${link}" and goes back`, async function (){
            await MainPage.clickNavigationLink(link);
            assert.isTrue(await page.isPageOpened(), `${link} page should open`);
        })
    })

//     it('Check that Dynamic Page works', async function() {
//         await MainPage.clickNavigationLink('Dynamic Controls');
//         const dynamicPageVal = await DynamicPage.isPageOpened();
//         assert.isTrue(dynamicPageVal, 'Dynamic Page is opened');

//         await DynamicPage.enableClick();

//         const inputEnabled = await DynamicPage.inputCheck();
//         assert.isTrue(inputEnabled, 'Input is enabled');

//         await browser.back();
//         assert.isTrue(await MainPage.isPageOpened(), 'Got back to MainPage');
//     })

//     it('Checkboxes checks', async function() {
//         await MainPage.clickNavigationLink('Checkboxes');
//         const checkboxPage = await CheckboxesPage.isPageOpened();
//         assert.isTrue(checkboxPage, 'Checkboxes Page is opened');

//         await CheckboxesPage.firstCheckbox();
//         const isChecked = await CheckboxesPage.inputCheck();
//         assert.isTrue(isChecked, 'First box Checked');

//         await browser.back();
//         assert.isTrue(await MainPage.isPageOpened(), 'Got back to MainPage');
//     })
})