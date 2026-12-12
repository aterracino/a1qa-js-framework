import BasePage from '../../framework/page/BasePage.js'
import { Label } from '../../framework/elements/Label.js';
import { Button } from '../../framework/elements/Button.js'
import { PreciseTextLocator } from '../../framework/utils/locatorHelper.js'

class MainPage extends BasePage {
    constructor(){
    super(new Label(PreciseTextLocator('Welcome to the-internet'), 'Welcome Label'), 'Main Page');

        this.navigationLink = (text) => new Button(PreciseTextLocator(text), `Navigation link: ${text}`);
    }

    async clickNavigationLink(navigationText){
        await this.navigationLink(navigationText).click();
    }
}

export default new MainPage();