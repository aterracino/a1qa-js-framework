import BasePage from "../../framework/page/BasePage.js";
import {Button, Label } from '../../framework/elements/index.js'

class SteamPage extends BasePage {
    constructor() {
        super(new Label('//div[@id="home_featured_and_recommended"]'), 'Steam Main Page');

        this.aboutButton = new Button('//a[contains(text(), "About Valve")]', 'About Valve');
        this.installButton = new Button('//a[contains(@class, "header_installsteam_btn")]', "Install Steam");
        this.logoSteam = new Label('//div[@class="logo"]')
    }

    async logoCheck() {
        return await this.logoSteam.state().waitForDisplayed();
    }

    async clickValve(){
        await this.aboutButton.click()
    }

    async installDisplayed(){
        return await this.installButton.state().waitForDisplayed();
    }
}

export default new SteamPage();