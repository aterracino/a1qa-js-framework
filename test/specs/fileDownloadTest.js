import path from 'node:path';
import { assert } from 'chai';
import Browser from '../../framework/browser/Browser.js';
import { downloadDir } from '../../framework/configs/main.wdio.conf.js';
import MainPage from '../pageObjects/MainPage.js';
import DownloadPage from '../pageObjects/DownloadPage.js';

const url = 'https://the-internet.herokuapp.com/';
const fileName = 'textfile.txt';

describe('File Download', function () {
    beforeEach(async function () {
        await Browser.openUrl(url);
        assert.isTrue(await MainPage.isPageOpened(), 'Main page should be opened');
    });

    it('"Test.txt" file is downloaded', async function () {
        await MainPage.clickNavigationLink('File Download');
        assert.isTrue(await DownloadPage.isPageOpened(), 'File Download page should be opened');
        assert.isTrue(await DownloadPage.isFileLinkDisplayed(fileName), `"${fileName}" file link should be displayed`);

        await DownloadPage.downloadFile(fileName);
        const filePath = path.join(downloadDir, fileName);
        assert.isTrue(await Browser.File.isFileExist(filePath), `"${fileName}" file should be downloaded`);
    });
});
