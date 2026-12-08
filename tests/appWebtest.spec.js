const { test, expect } = require('@playwright/test');
require('dotenv').config({ path: '.env' });

// Caso queira forçar o modo visual APENAS neste arquivo específico:
test.use({ headless: true, args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'] });

test('teste login', async ({ page }) => {

  // await new Promise(resolve => setTimeout(resolve, 40000)); 

  await page.goto('http://localhost:3000');

  await new Promise(resolve => setTimeout(resolve, 3000)); 

  await page.locator('body > app-root > button').click();

  await new Promise(resolve => setTimeout(resolve, 3000)); 

  await page.locator('#i0116').fill(process.env.USER);

  await new Promise(resolve => setTimeout(resolve, 3000)); 
  
  await page.locator('#idSIButton9').click();

  await page.locator('#i0118').fill(process.env.PW);

  await page.locator('#idSIButton9').click();

  await new Promise(resolve => setTimeout(resolve, 3000)); 

  await page.locator('#idSIButton9').click();

  await new Promise(resolve => setTimeout(resolve, 3000)); 

  const result = await page.evaluate(async () => {
    const result = document.querySelector("body > app-root > button").innerText == 'Logout'
    return result;
  });

  console.log('Resultado do teste de login:', result);

  await expect(result).toBeTruthy();
});
