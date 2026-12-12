import { assert } from 'chai';
import Browser from '../../framework/browser/Browser.js';
import MainPage from '../pageObjects/MainPage.js';
import FramesPage from '../pageObjects/FramesPage.js';
import IFramePage from '../pageObjects/IFramePage.js';

const url = 'https://the-internet.herokuapp.com/';
const defaultText = 'Text content goes here.';

describe('IFrame', function () {
    beforeEach(async function () {
        await Browser.openUrl(url);
        assert.isTrue(await MainPage.isPageOpened(), 'Main page should be opened');
    });

    it('Random text is added to the editor and undone with the Edit menu', async function () {
        await MainPage.clickNavigationLink('Frames');
        assert.isTrue(await FramesPage.isPageOpened(), 'Frames page should be opened');

        await FramesPage.clickIFrame();
        assert.isTrue(await IFramePage.isPageOpened(), 'iFrame page should be opened');

        const randomText = Math.random().toString(36).slice(2, 10);
        await IFramePage.typeInEditor(randomText);
        assert.strictEqual(await IFramePage.getEditorText(), defaultText + randomText,
            '"Your content goes here." + random text should be displayed in the editor');

        await IFramePage.undoWithEditMenu();
        assert.strictEqual(await IFramePage.getEditorText(), defaultText,
            '"Your content goes here." text should be displayed in the editor');
    });
});
