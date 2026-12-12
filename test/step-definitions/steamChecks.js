import { Then, When } from '@wdio/cucumber-framework'
import { assert } from 'chai'

import SteamPage from '../page-objects/mainPage.js'
import ValvePage from '../page-objects/aboutPage.js'

Then('The Steam logo is displayed', async() => {
    const logo = await SteamPage.logoCheck();
    assert.isTrue(logo, 'Steam logo is displayed')
})

When('I click on "About Valve" on the Steam page', async() => {
    await SteamPage.clickValve();

    const valve = await ValvePage.getValve();
    assert.isTrue(valve, 'About us page is displayed');
});

When('I go back to Steam Page', async() => {
    await ValvePage.closeValvePage();
    const pageState = await SteamPage.isPageOpened();
    assert.isTrue(pageState, 'Main page is displayed')
})

Then('The install button is displayed', async()=> {
    const installButton = await SteamPage.installDisplayed();
    assert.isTrue(installButton, 'Install button is displayed')
})