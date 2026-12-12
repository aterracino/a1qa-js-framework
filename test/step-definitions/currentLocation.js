import { Then, When } from '@wdio/cucumber-framework'
import MainPage from '../page-objects/mainPage.js'
import { assert } from 'chai'

When('I click the search field', async() => {
  await MainPage.inputFieldClick();
});

Then(/^I should see label '(.*)'$/, async (label) => {
  assert.strictEqual(await MainPage.getFieldLabel(), label, 'Wrong label displayed')
});