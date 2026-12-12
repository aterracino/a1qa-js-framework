import BasePage from '../../framework/page/BasePage.js'
import { Label, Button } from '../../framework/elements/index.js'
import { PreciseTextLocator } from '../../framework/utils/locatorHelper.js'

class FramesPage extends BasePage {
    constructor() {
        super(new Label('//h3[text()="Frames"]', 'Frames heading'), 'Frames Page');

        this.link = (text) => new Button(PreciseTextLocator(text), `Frames link: ${text}`);
    }

    async clickLink(text) {
        await this.link(text).click();
    }
}

export default new FramesPage();
