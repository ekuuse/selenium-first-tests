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
        await driver.get('https://www.demoblaze.com/');

        let button = await driver.findElement(By.xpath("//a[text()='Laptops']"));
        await button.click();
        await driver.sleep(2000)
        await driver.wait(until.elementsLocated(By.css('h4 a')), 10000);
        
        let results = await driver.findElements(By.css('h4 a'));
        let firstFive = results.slice(0, 5);

        for (let i = 0; i < firstFive.length; i++) {
            let title = await firstFive[i].getText();
            let url = await firstFive[i].getAttribute("href");

            console.log(`Result ${i + 1}: ${title}`);
        }

        let image = await driver.takeScreenshot();
        fs.writeFileSync('screenshotminiproject.png', image, 'base64');
        console.log('Screenshot saved as screenshotminiproject.png');
    } finally {
        await driver.quit();
    }
}

basicSearch();