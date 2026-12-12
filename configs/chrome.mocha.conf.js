import { downloadDir, mainConfig } from "../framework/configs/main.wdio.conf.js";


export const config = {
    ...mainConfig,
    ...{
        specs: [
            '../test/specs/**/*.js'
        ],
        capabilities: [
            {
                browserName: "chrome",
                "goog:chromeOptions": {
                    args: ['--window-position=1920,0', '--start-maximized'],
                    prefs: {
                        "download.default_directory": downloadDir
                    }
                },
            },
        ],
    },
};
