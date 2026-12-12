import { Before, After } from '@wdio/cucumber-framework'
import fs from 'fs-extra'

import { downloadDir } from '../../framework/configs/main.wdio.conf.js'

Before({ tags: '@download' }, async () => {
    await fs.emptyDir(downloadDir);
});

After(async () => {
    await browser.deleteAllCookies();
});
