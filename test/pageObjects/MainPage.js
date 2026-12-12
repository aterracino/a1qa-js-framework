import BasePage from '../../framework/page/BasePage.js';
import { Label, Button } from '../../framework/elements/index.js';
import { PreciseTextLocator } from '../../framework/utils/locatorHelper.js';

class MainPage extends BasePage {
    constructor() {
        super(new Label(PreciseTextLocator('Welcome to the-internet'), 'Welcome heading'), 'Main Page');

        this.navigationLink = (text) => new Button(PreciseTextLocator(text), `Navigation link: ${text}`);
    }

    async clickNavigationLink(linkText) {
        await this.navigationLink(linkText).click();
    }
}

export default new MainPage();
