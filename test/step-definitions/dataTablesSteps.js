import { Then } from '@wdio/cucumber-framework'
import { assert } from 'chai'

import DataTablesPage from '../page-objects/dataTablesPage.js'

const currencySign = '$';

Then('the Data Tables page is opened', async () => {
    assert.isTrue(await DataTablesPage.isPageOpened(), 'Data Tables page should be opened');
});

Then(/^the sum of dues in the first table is '(.*)'$/, async (expectedSum) => {
    const dues = await DataTablesPage.getColumnValues();
    const sum = dues
        .map((due) => parseFloat(due.replace(currencySign, '')))
        .reduce((total, due) => total + due, 0);
    assert.strictEqual(sum, parseFloat(expectedSum), `Dues sum should equal ${expectedSum}`);
});
