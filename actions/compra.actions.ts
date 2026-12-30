import { Page } from '@playwright/test';
import { CompraLocators } from '../locators/compra.locators';
import { facturacion } from '../data/datos';

export class CompraActions {
  constructor(private page: Page) {}

  // Devuelve el nombre del bolso para compararlo después en el resumen.
  async abrirPrimerBolso() {
    await this.page.goto('/categoria-producto/bolsos-mujer/');
    await this.page.locator(CompraLocators.productos).first().click();
    await this.page.waitForURL('**/producto/**');
    return this.page.locator(CompraLocators.nombreProducto).first().innerText();
  }

  async anadirAlCarrito() {
    await this.page.locator(CompraLocators.botonAnadirAlCarrito).click();
  }

  async finalizarCompra() {
    await this.page.locator(CompraLocators.botonFinalizarCompra).click();
    await this.page.waitForURL('**/finalizar-compra/');
  }

  async llenarFacturacion() {
    await this.page.locator(CompraLocators.inputDireccion).fill(facturacion.direccion);
    await this.page.locator(CompraLocators.inputTelefono).fill(facturacion.telefono);
    await this.page.locator(CompraLocators.inputCodigoPostal).fill(facturacion.codigoPostal);

    // "force" es necesario porque el diseño del sitio tapa estas dos listas.
    await this.page.locator(CompraLocators.selectDepartamento).selectOption(facturacion.departamento, { force: true });
    await this.page.locator(CompraLocators.selectCiudad).selectOption(facturacion.ciudad, { force: true });
  }
}
