import BasePage from '../../framework/page/BasePage.js';
import { Label, Button } from '../../framework/elements/index.js';
import { PreciseTextLocator } from '../../framework/utils/locatorHelper.js';

class FramesPage extends BasePage {
    constructor() {
        super(new Label('//h3[text()="Frames"]', 'Frames heading'), 'Frames Page');

        this.iFrameLink = new Button(PreciseTextLocator('iFrame'), 'iFrame link');
    }

    async clickIFrame() {
        await this.iFrameLink.click();
    }
}

export default new FramesPage();
