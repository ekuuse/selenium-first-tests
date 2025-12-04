const { Builder, By, Key } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');

async function submitNames() {
    let options = new chrome.Options();
    options.setChromeBinaryPath('/usr/bin/chromium-browser');  // adjust path!

    let driver = await new Builder()
        .forBrowser('chrome')
        .setChromeOptions(options)
        .build();

    await driver.get('https://www.w3schools.com/html/html_forms.asp');

    let fname = await driver.findElement(By.name('fname'));
    let lname = await driver.findElement(By.name('lname'));

    await fname.clear();
    await lname.clear();

    await fname.sendKeys('Erki');
    await lname.sendKeys('Kuuse', Key.ENTER);

    console.log("form submitted");
    await driver.quit();
}

submitNames();
