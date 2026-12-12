import BasePage from '../../framework/page/BasePage.js'
import { Label, Button, Input } from '../../framework/elements/index.js'
import { PreciseTextLocator } from '../../framework/utils/locatorHelper.js'

class FileUploadPage extends BasePage {
    constructor() {
        super(new Label('//h3[text()="File Uploader"]', 'File Uploader heading'), 'File Upload Page');

        this.fileInput = new Input('//*[@id="file-upload"]', 'File input');
        this.uploadButton = new Button('//*[@id="file-submit"]', 'Upload button');
        this.uploadedFiles = new Label('//*[@id="uploaded-files"]', 'Uploaded file name');
    }

    async uploadFile(filePath) {
        const remotePath = await browser.uploadFile(filePath);
        await this.fileInput.typeText(remotePath);
    }

    async clickUploadButton() {
        await this.uploadButton.click();
    }

    async getUploadedFileName() {
        return this.uploadedFiles.getText();
    }
}

export default new FileUploadPage();
