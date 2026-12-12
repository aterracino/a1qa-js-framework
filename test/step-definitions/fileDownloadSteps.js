import path from 'node:path'
import { Then, When } from '@wdio/cucumber-framework'
import { assert } from 'chai'

import Browser from '../../framework/browser/Browser.js'
import { downloadDir } from '../../framework/configs/main.wdio.conf.js'
import FileDownloadPage from '../page-objects/fileDownloadPage.js'

Then('the File Download page is opened', async () => {
    assert.isTrue(await FileDownloadPage.isPageOpened(), 'File Download page should be opened');
});

Then(/^the '(.*)' file link is displayed$/, async (fileName) => {
    assert.isTrue(await FileDownloadPage.isFileLinkDisplayed(fileName), `"${fileName}" file link should be displayed`);
});

When(/^I download the '(.*)' file$/, async (fileName) => {
    await FileDownloadPage.clickFileLink(fileName);
});

Then(/^the '(.*)' file is downloaded$/, async (fileName) => {
    const filePath = path.join(downloadDir, fileName);
    assert.isTrue(await Browser.File.isFileExist(filePath), `"${fileName}" file should be downloaded`);
});
