import { After, Before, setDefaultTimeout } from '@cucumber/cucumber';
import { Browser, chromium, Page } from '@playwright/test';

setDefaultTimeout(90_000); // tiempo máximo de cada step

let browser: Browser;
export let page: Page; // la página que usan todos los steps

// Antes de cada escenario: abre un navegador limpio.
Before(async function () {
  browser = await chromium.launch({ headless: false });
  page = await browser.newPage({ baseURL: 'https://www.bon-bonite.com', locale: 'es-CO' });
  page.setDefaultNavigationTimeout(60_000);

  // Si aparece el aviso de cookies, lo acepta para que no tape la página.
  const aceptarCookies = page.getByRole('button', { name: /aceptar todo|accept all/i });
  await page.addLocatorHandler(aceptarCookies, async () => {
    await aceptarCookies.click();
  });
});

// Después de cada escenario: guarda una captura en el reporte y cierra el navegador.
After(async function () {
  this.attach(await page.screenshot(), 'image/png');
  const titulo = await page.title();
  await browser.close();

  // El sitio bloquea la conexión un rato si recibe muchas visitas seguidas (error 403).
  // Este mensaje aclara que la falla es del ambiente y no de la prueba.
  if (titulo.includes('403')) {
    throw new Error('AMBIENTE: el sitio bloqueó la conexión (403). Espera unos minutos y ejecuta de nuevo.');
  }
});
