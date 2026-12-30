import { expect, Page } from '@playwright/test';
import { ModulosLocators } from '../locators/modulos.locators';

const ESPERA = { timeout: 15_000 }; // tiempo máximo para que responda el sitio

export class ModulosValidations {
  constructor(private page: Page) {}

  async validarDireccion(modulo: string) {
    await expect(this.page).toHaveURL(new RegExp(ModulosLocators[modulo].ruta));
  }

  async validarContenido(modulo: string) {
    await expect(this.page.locator(ModulosLocators[modulo].contenido).first()).toBeVisible(ESPERA);
  }
}
