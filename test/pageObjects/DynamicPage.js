import BasePage from '../../framework/page/BasePage.js'
import { Label } from '../../framework/elements/Label.js';
import { Button } from '../../framework/elements/Button.js'
import { Input } from '../../framework/elements/Input.js'
import { browser } from '@wdio/globals';

class DynamicPage extends BasePage {
    constructor(){
        super(new Label('//h4[contains(text(), "Dynamic Controls")]'), 'Dynamic Controls Page')

        this.enableButton = new Button('//button[contains(text(), "Enable")]')
        this.textInput = new Input('//input[@type = "text"]')
    }

    async enableClick(){
        await this.enableButton.click();
    }

    async inputCheck(){
        return this.textInput.state().waitForEnabled();
    }

}

export default new DynamicPage();//a[contains(text(), "Checkboxes")]