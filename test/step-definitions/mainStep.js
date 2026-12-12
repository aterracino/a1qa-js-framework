import { assert } from 'chai'
import { Given } from '@wdio/cucumber-framework'

import SteamPage from '../page-objects/mainPage.js'
import Browser from '../../framework/browser/Browser.js'

Given ('I am on "Steam Main Page" page', async()=> {
    await Browser.openUrl('https://store.steampowered.com/');
    const pageState = await SteamPage.isPageOpened();
    assert.isTrue(pageState, 'Steam page should be displayed');
});

