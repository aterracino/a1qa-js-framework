import fs from 'fs-extra'
import path from 'node:path'
import { assert } from 'chai'

import Browser from '../../framework/browser/Browser.js'
import TextBoxPage from '../pageObjects/textBoxPage.js'

const url = 'https://demoqa.com/text-box';

const testData = JSON.parse(fs.readFileSync(path.resolve('./test/data/textBoxData.json'), 'utf8'));

describe('Text Box DDT', function () {
    testData.forEach(({ fullName, email }) => {
        it(`Full Name "${fullName}" and Email "${email}" are displayed after Submit`, async function () {
            await Browser.openUrl(url);
            assert.isTrue(await TextBoxPage.isPageOpened(), 'Text Box page should be opened');

            await TextBoxPage.fillForm(fullName, email);
            await TextBoxPage.clickSubmit();

            assert.include(await TextBoxPage.getOutputName(), fullName, 'Full Name from test data should be displayed');
            assert.include(await TextBoxPage.getOutputEmail(), email, 'Email from test data should be displayed');
        });
    });
});
