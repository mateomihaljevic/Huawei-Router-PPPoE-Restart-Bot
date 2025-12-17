const { chromium } = require("playwright");
require("dotenv").config();

(async () => {
  const browser = await chromium.launch({
    headless: false,
    slowMo: 300,
  });

  const page = await browser.newPage();

  // LOGIN
  await page.goto(process.env.ROUTER_URL);
  await page.waitForSelector("#index_username");
  await page.fill("#index_username", process.env.ROUTER_USER);
  await page.fill("#password", process.env.ROUTER_PASS);
  await page.click("#loginbtn");

  await page.waitForTimeout(5000);

  // INTERNET MENU
  await page.waitForSelector("#internet_settings_menu");
  await page.click("#internet_settings_menu");

  await page.waitForTimeout(5000);

  console.log("Čekam Restart PPPoE dugme...");
  const restartBtn =
    "#wan_setup_InternetGatewayDevice_WANDevice_1_WANConnectionDevice_1_WANPPPConnection_1__reset";

  await page.waitForSelector(restartBtn);

  console.log("Restart PPPoE...");
  await page.click(restartBtn);

  // obično ruter prikazuje loader / status
  console.log("PPPoE restart pokrenut");

  // ne zatvaramo browser
})();
