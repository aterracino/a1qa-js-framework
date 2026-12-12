import BasePage from '../../framework/page/BasePage.js'
import { Label, Button, Input } from '../../framework/elements/index.js'

class TextBoxPage extends BasePage {
    constructor() {
        super(new Label('//h1[text()="Text Box"]', 'Text Box heading'), 'Text Box Page');

        this.fullNameInput = new Input('//input[@id="userName"]', 'Full Name input');
        this.emailInput = new Input('//input[@id="userEmail"]', 'Email input');
        this.submitButton = new Button('//button[@id="submit"]', 'Submit button');
        this.outputName = new Label('//div[@id="output"]//p[@id="name"]', 'Output name');
        this.outputEmail = new Label('//div[@id="output"]//p[@id="email"]', 'Output email');
    }

    async fillForm(fullName, email) {
        await this.fullNameInput.typeTextWithClear(fullName);
        await this.emailInput.typeTextWithClear(email);
    }

    async clickSubmit() {
        await this.submitButton.scrollIntoView();
        await this.submitButton.clickByJS();
    }

    async getOutputName() {
        return this.outputName.getText();
    }

    async getOutputEmail() {
        return this.outputEmail.getText();
    }
}

export default new TextBoxPage();
