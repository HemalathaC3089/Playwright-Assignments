import { chromium,firefox,test } from "@playwright/test"


test("Learn to Launch a Browser", async({page})=>{ 


const edgebrowser = await chromium.launch({channel:"msedge", headless:false}) // browser
const edgecontext = await edgebrowser.newContext()
const edgepage = await edgecontext.newPage() // opening a page inside a context(special window with certain characteristics)

await edgepage.goto("https://www.redbus.in");
const edgeurl = edgepage.url();
console.log("Redbus url:",edgeurl);
const edgetitle = await edgepage.title()
console.log("Redbus title:", edgetitle);

// // const browser = await webkit.launch()// browser

const firefoxbrowser = await firefox.launch()// browser
const firefoxcontext = await firefoxbrowser.newContext() //( similar to window with special chara.)
const firefoxpage = await firefoxcontext.newPage() // opening a page inside a context(special window with certain characteristics)

await firefoxpage.goto("https://www.flipkart.com");

const firefoxurl = firefoxpage.url();
console.log("Firefox Url:", firefoxurl);
const firefoxtitle = await firefoxpage.title()
console.log("Firefox Title:", firefoxtitle);

//await page.waitForTimeout(3000) // demo // visibilty purpose




} )