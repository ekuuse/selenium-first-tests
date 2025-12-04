const { Builder, By, Key, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');

async function basicSearch() {
    let options = new chrome.Options();
        options.setChromeBinaryPath('/usr/bin/chromium-browser');
    
        let driver = await new Builder()
            .forBrowser('chrome')
            .setChromeOptions(options)
            .build();
    try {
        await driver.get('https://www.duckduckgo.com');

        await driver.findElement(By.name('q')).sendKeys('WebDriver', Key.ENTER);


        let firstResult = await driver.wait(
            until.elementLocated(By.css('h2 a')),
            10000
        );

        console.log("First result:", await firstResult.getText());
    } finally {
        await driver.quit();
    }
}

basicSearch();