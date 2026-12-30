import { expect, Page } from '@playwright/test';
import { CompraLocators } from '../locators/compra.locators';

const ESPERA = { timeout: 15_000 }; // tiempo máximo para que responda el sitio

export class CompraValidations {
  constructor(private page: Page) {}

  async validarProductoEnBolsa(producto: string) {
    await expect(this.page.locator(CompraLocators.productoEnBolsa)).toHaveText(producto, ESPERA);
  }

  async validarProductoEnResumen(producto: string) {
    await expect(this.page.locator(CompraLocators.resumenPedido)).toContainText(producto, ESPERA);
  }

  async validarListoParaPagar() {
    await expect(this.page.locator(CompraLocators.metodoPagoWompi)).toBeVisible(ESPERA);
    await expect(this.page.locator(CompraLocators.botonPagarAhora)).toBeEnabled(ESPERA);
  }
}
