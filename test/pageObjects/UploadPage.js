import BasePage from '../../framework/page/BasePage.js';
import { Label, Button, Input } from '../../framework/elements/index.js';

class UploadPage extends BasePage {
    constructor() {
        super(new Label('//h3[text()="File Uploader"]', 'File Uploader heading'), 'File Upload Page');

        this.fileInput = new Input('//input[@id="file-upload"]', 'File input');
        this.uploadButton = new Button('//input[@id="file-submit"]', 'Upload button');
        this.uploadedFiles = new Label('//div[@id="uploaded-files"]', 'Uploaded file name');
    }

    async uploadFile(filePath) {
        const remotePath = await browser.uploadFile(filePath);
        await this.fileInput.typeText(remotePath);
        await this.uploadButton.click();
    }

    async getUploadedFileName() {
        return await this.uploadedFiles.getText();
    }
}

export default new UploadPage();
