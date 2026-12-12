import path from 'node:path';
import { assert } from 'chai';
import Browser from '../../framework/browser/Browser.js';
import MainPage from '../pageObjects/MainPage.js';
import UploadPage from '../pageObjects/UploadPage.js';

const url = 'https://the-internet.herokuapp.com/';
const fileName = 'upload.txt';
const filePath = path.resolve('./test/data', fileName);

describe('File Upload', function () {
    beforeEach(async function () {
        await Browser.openUrl(url);
        assert.isTrue(await MainPage.isPageOpened(), 'Main page should be opened');
    });

    it('File name on Upload page is correct', async function () {
        await MainPage.clickNavigationLink('File Upload');
        assert.isTrue(await UploadPage.isPageOpened(), 'File Upload page should be opened');

        await UploadPage.uploadFile(filePath);
        assert.strictEqual(await UploadPage.getUploadedFileName(), fileName, 'Uploaded file name should be correct');
    });
});
