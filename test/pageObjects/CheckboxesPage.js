import BasePage from '../../framework/page/BasePage.js'
import { Label } from '../../framework/elements/Label.js';
import { Input } from '../../framework/elements/Input.js'
import { browser } from '@wdio/globals';

class CheckboxesPage extends BasePage {
    constructor(){
        super(new Label('//h3[contains(text(), "Checkboxes")]'), 'Checkboxes Page')

        this.firstBox = new Input('//form[@id="checkboxes"]/input[1]', 'First Checkbox')
    }

    async firstCheckbox(){
        await this.firstBox.click();
    }

    async inputCheck(){
        return this.firstBox.state().isSelected();
    }

}

export default new CheckboxesPage();