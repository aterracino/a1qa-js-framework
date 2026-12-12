import BasePage from '../../framework/page/BasePage.js';
import { Label, Button, Input } from '../../framework/elements/index.js';

class IFramePage extends BasePage {
    constructor() {
        super(new Label('//h3[contains(text(), "An iFrame containing")]', 'iFrame page heading'), 'iFrame Page');

        this.editor = new Input('//body[@id="tinymce"]', 'Text editor body');
        this.editMenu = new Button('//button[.//span[text()="Edit"]]', 'Edit menu');
        this.undoItem = new Button('//div[@title="Undo"]', 'Undo menu item');
    }

    async switchToEditorFrame() {
        await browser.switchFrame($('//iframe[@id="mce_0_ifr"]'));
    }

    async switchToParent() {
        await browser.switchToParentFrame();
    }

    async typeInEditor(text) {
        await this.switchToEditorFrame();
        await this.editor.click();
        await browser.keys(['Control', 'End']);
        await this.editor.typeText(text);
        await this.switchToParent();
    }

    async getEditorText() {
        await this.switchToEditorFrame();
        const text = await this.editor.getText();
        await this.switchToParent();
        return text;
    }

    async undoWithEditMenu() {
        await this.editMenu.click();
        await this.undoItem.click();
    }
}

export default new IFramePage();
