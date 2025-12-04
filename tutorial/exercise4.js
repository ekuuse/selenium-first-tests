const { Builder, By, Key, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
const fs = require('fs');

async function basicSearch() {
    let options = new chrome.Options();
        options.setChromeBinaryPath('/usr/bin/chromium-browser');
    
        let driver = await new Builder()
            .forBrowser('chrome')
            .setChromeOptions(options)
            .build();
    try {
        await driver.get('https://www.duckduckgo.com');

        await driver.findElement(By.name('q')).sendKeys('Selenium WebDriver', Key.ENTER);
        await driver.wait(until.elementsLocated(By.css('h2 a')), 10000);

        let results = await driver.findElements(By.css('h2 a'));
        let firstThree = results.slice(0, 3);

        for (let i = 0; i < firstThree.length; i++) {
            let title = await firstThree[i].getText();
            let url = await firstThree[i].getAttribute("href");

            console.log(`Result ${i + 1}: ${title}`);
            console.log(`URL: ${url}`);
        }

        let image = await driver.takeScreenshot();
        fs.writeFileSync('screenshot.png', image, 'base64');
        console.log('Screenshot saved as screenshot.png');
    } finally {
        await driver.quit();
    }
}

basicSearch();