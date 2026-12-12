import BasePage from '../../framework/page/BasePage.js';
import { Label, Button, Input } from '../../framework/elements/index.js';

class DynamicControlsPage extends BasePage {
    constructor() {
        super(new Label('//h4[text()="Dynamic Controls"]', 'Dynamic Controls heading'), 'Dynamic Controls Page');

        this.enableButton = new Button('//form[@id="input-example"]/button', 'Enable/Disable button');
        this.textInput = new Input('//form[@id="input-example"]/input', 'Enable/disable input');
    }

    async clickEnable() {
        await this.enableButton.click();
    }

    async isInputEnabled() {
        return await this.textInput.state().waitForEnabled();
    }

    async typeText(text) {
        await this.textInput.typeText(text);
    }

    async getInputValue() {
        return await this.textInput.getValue();
    }
}

export default new DynamicControlsPage();
