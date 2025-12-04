const { Builder, By, Key, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
const fs = require('fs');

async function submitNames() {
    let options = new chrome.Options();
    options.setChromeBinaryPath('/usr/bin/chromium-browser');  // adjust path!

    let driver = await new Builder()
        .forBrowser('chrome')
        .setChromeOptions(options)
        .build();

    await driver.get('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    console.log("waiting for the page to load...")
    await driver.wait(until.elementsLocated(By.name('username')), 10000);

    let user = await driver.findElement(By.name('username'));
    let pass = await driver.findElement(By.name('password'));

    await user.sendKeys('user');
    await pass.sendKeys('thiswasloggedforsure', Key.ENTER);
    console.log("logging in...")
    await driver.wait(until.elementsLocated(By.xpath("//p[text()='Invalid credentials']")), 10000);
    console.log("na bro they didnt let us in")
    console.log("ima login with the snusbase leak now")

    // redefine cuz page reloads lol
    user = await driver.findElement(By.name('username'));
    pass = await driver.findElement(By.name('password'));

    await user.sendKeys('Admin');
    await pass.sendKeys('admin123', Key.ENTER);

    console.log("sent right credentials trying to log in...")
    await driver.wait(
    until.elementsLocated(
        By.xpath("//h6[text()='仪表盘' or text()='Dashboard']")
    ),
    10000
    );

    console.log("we actually got in")
    console.log("time to save the cookies to sell them in a 0.99$ cookie dump")
    let cookies = await driver.manage().getCookies();

    fs.writeFileSync('cookies.json', JSON.stringify(cookies, null, 2));
    console.log("okay i logged the cookies")
    console.log("closing the browser window...")
    await driver.quit();

    // next session

    console.log("opening a new session")
    driver = await new Builder()
        .forBrowser('chrome')
        .setChromeOptions(options)
        .build();

    console.log("waiting for the page to load...")
    await driver.get('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    console.log("getting cookies...")
    cookies = JSON.parse(fs.readFileSync('cookies.json', 'utf-8'));

    // add each cooki
    console.log("adding cookies...")
    for (let cookie of cookies) {
        delete cookie.domain
        await driver.manage().addCookie(cookie);
    }

    // refresh the page to apply cookies
    console.log("refresh the page...")
    await driver.navigate().refresh();

    await driver.wait(
    until.elementsLocated(
        By.xpath("//h6[text()='仪表盘' or text()='Dashboard']")
    ),
    10000
    );
    console.log("the cookies worked and can be sold in a cookie dump")
    console.log("lets go to admin user management")
    let admintab = await driver.wait(
        until.elementLocated(By.xpath("//a[span[text()='Admin']]")),
        10000
    );
    await admintab.click();
    console.log("we're in user management")
    await driver.quit();
}

submitNames();
