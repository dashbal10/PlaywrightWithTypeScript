import {test, expect, Browser, Page, Location, chromium, Locator} from 'playwright/test'

test('locators test', async() =>{

const browser:Browser = await chromium.launch({headless: false, channel: 'chrome'});
const page:Page = await browser.newPage();
await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");

//creat a web elemet(locator) + perform action on it
// 1. ID
const firstName:Locator = page.locator('id=input-firstname');
const lasttName:Locator = page.locator('id=input-lastname');

await firstName.fill("Naveen");
await lasttName.fill("AutoLAbs");

//2. Class Name
const logo:Locator = page.locator('.img-responsive');
const logoExist = await logo.isEnabled();
console.log(logoExist);

//3. text
const header:Locator = page.locator('text=Register Account');
const headerExist = await header.isEnabled();
console.log(headerExist);

// text
const continueBtb:Locator = page.locator('text=Continue');
const continueBtbExist = await continueBtb.isEnabled();
console.log(continueBtbExist);

// 4. CSS Selector
const email:Locator = page.locator('css=input#input-email');
const emailExists = await email.isEnabled();
console.log(emailExists);

const telephone:Locator = page.locator('css=input[name="telephone"]');
const privicyCheckBox:Locator = page.locator('css=input[type="checkbox"]')

await email.fill("naveen@gmail.com");
await telephone.fill("8888555599");
await privicyCheckBox.click();


///// XPATH
const password:Locator = page.locator('xpath=//input[@id="input-password"]');
const search:Locator = page.locator('xpath=//input[@name="search" and @type="text"]');

await password.fill("Test@123");
await search.fill("mackbook");


//await new Promise(() => {}); // Prevents script from exiting

});