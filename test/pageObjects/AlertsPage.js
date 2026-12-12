import BasePage from '../../framework/page/BasePage.js';
import { Label, Button } from '../../framework/elements/index.js';

class AlertsPage extends BasePage {
    constructor() {
        super(new Label('//h3[text()="JavaScript Alerts"]', 'JavaScript Alerts heading'), 'JavaScript Alerts Page');

        this.jsAlertButton = new Button('//button[text()="Click for JS Alert"]', 'Click for JS Alert button');
        this.result = new Label('//p[@id="result"]', 'Result message');
    }

    async clickJsAlert() {
        await this.jsAlertButton.click();
    }

    async getResultText() {
        return await this.result.getText();
    }
}

export default new AlertsPage();
