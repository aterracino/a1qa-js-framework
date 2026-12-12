import path from 'node:path'
import { Then, When } from '@wdio/cucumber-framework'
import { assert } from 'chai'

import FileUploadPage from '../page-objects/fileUploadPage.js'

const testDataDir = path.resolve('./test/data');

Then('the File Upload page is opened', async () => {
    assert.isTrue(await FileUploadPage.isPageOpened(), 'File Upload page should be opened');
});

When(/^I upload the '(.*)' file and click the Upload button$/, async (fileName) => {
    await FileUploadPage.uploadFile(path.join(testDataDir, fileName));
    await FileUploadPage.clickUploadButton();
});

Then(/^the uploaded file name is '(.*)'$/, async (fileName) => {
    assert.strictEqual(await FileUploadPage.getUploadedFileName(), fileName, 'Uploaded file name should be correct');
});
