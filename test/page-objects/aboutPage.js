import BasePage from "../../framework/page/BasePage";
import {Button, Label } from '../../framework/elements/index.js'
import { browser } from "@wdio/globals";

class ValvePage extends BasePage {
    constructor(){
        super(new Label('//section[@class="row popular"]'), 'Valve About Page');
    }

    async getValve(){
        const tabs = await browser.getWindowHandles();
        await browser.switchToWindow(tabs[tabs.length - 1]);
        return await browser.waitUntil(
            async () => (await browser.getUrl()).includes('/about'),
            { timeout: 10000, timeoutMsg: 'About Valve page did not open' }
        );
    }

    async closeValvePage(){
        await browser.closeWindow();
        const tabs = await browser.getWindowHandles();
        await browser.switchToWindow(tabs[0]);
    }

}

export default new ValvePage();