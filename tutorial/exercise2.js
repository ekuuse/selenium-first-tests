const { Builder } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');

async function getTitle() {
    let options = new chrome.Options();
    options.setChromeBinaryPath('/usr/bin/chromium-browser');  // adjust path!

    let driver = await new Builder()
        .forBrowser('chrome')
        .setChromeOptions(options)
        .build();

    await driver.get('https://en.wikipedia.org/wiki/Selenium_(software)');
    console.log(await driver.getTitle());
    await driver.quit();
}

getTitle();
