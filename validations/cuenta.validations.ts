import { expect, Page } from '@playwright/test';
import { CuentaLocators } from '../locators/cuenta.locators';
import { datosNuevos, usuario } from '../data/datos';

const ESPERA = { timeout: 15_000 }; // tiempo máximo para que responda el sitio

export class CuentaValidations {
  constructor(private page: Page) {}

  async validarFormularioDeRegistro() {
    await expect(this.page.locator(CuentaLocators.botonRegistrarme)).toBeVisible(ESPERA);
  }

  async validarSaludo() {
    await expect(this.page.locator(CuentaLocators.saludo)).toContainText(usuario.nombre, ESPERA);
  }

  async validarMensaje(mensaje: string) {
    await expect(this.page.getByText(mensaje)).toBeVisible(ESPERA);
  }

  async validarDatosGuardados() {
    await expect(this.page.locator(CuentaLocators.inputNombreActual)).toHaveValue(datosNuevos.nombre);
    await expect(this.page.locator(CuentaLocators.inputApellidoActual)).toHaveValue(datosNuevos.apellido);
    await expect(this.page.locator(CuentaLocators.inputTelefonoActual)).toHaveValue(datosNuevos.telefono);
  }
}
