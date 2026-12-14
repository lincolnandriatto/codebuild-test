const { test, expect } = require('@playwright/test');
// require('dotenv').config({ path: 'test.env' });

// Caso queira forçar o modo visual APENAS neste arquivo específico:
test.use({ headless: true, args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'] });

test('teste login', async ({ page }) => {

  console.log('iniciando teste de login');

  await page.goto('http://localhost:3000');

  console.log('pagina carregada');

  await new Promise(resolve => setTimeout(resolve, 3000)); 

  console.log('passo 1');

  await page.locator('body > app-root > button').click();

  console.log('passo 2');

  await new Promise(resolve => setTimeout(resolve, 3000)); 

  await page.locator('#i0116').fill(process.env.USER);

  console.log('passo 3');

  await new Promise(resolve => setTimeout(resolve, 3000)); 
  
  await page.locator('#idSIButton9').click();

  console.log('passo 4');

  await page.locator('#i0118').fill(process.env.PW);

  console.log('passo 5');

  await page.locator('#idSIButton9').click();

  console.log('passo 6');

  await new Promise(resolve => setTimeout(resolve, 3000)); 

  await page.locator('#idSIButton9').click();
  
  console.log('passo 7');
  
  await new Promise(resolve => setTimeout(resolve, 3000)); 

  const result = await page.evaluate(async () => {
    const result = document.querySelector("body > app-root > button").innerText == 'Logout'
    return result;
  });

  console.log('Resultado do teste de login:', result);

  await expect(result).toBeTruthy();
});
