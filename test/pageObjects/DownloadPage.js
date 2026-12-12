import BasePage from '../../framework/page/BasePage.js';
import { Label, Button } from '../../framework/elements/index.js';
import { PreciseTextLocator } from '../../framework/utils/locatorHelper.js';

class DownloadPage extends BasePage {
    constructor() {
        super(new Label('//h3[text()="File Downloader"]', 'File Downloader heading'), 'File Download Page');

        this.fileLink = (fileName) => new Button(PreciseTextLocator(fileName), `File link: ${fileName}`);
    }

    async isFileLinkDisplayed(fileName) {
        return await this.fileLink(fileName).state().waitForDisplayed();
    }

    async downloadFile(fileName) {
        await this.fileLink(fileName).click();
    }
}

export default new DownloadPage();
