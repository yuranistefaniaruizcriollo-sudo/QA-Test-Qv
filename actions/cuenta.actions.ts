import { Page } from '@playwright/test';
import { CuentaLocators } from '../locators/cuenta.locators';
import { datosNuevos, usuario } from '../data/datos';

export class CuentaActions {
  constructor(private page: Page) {}

  async abrirRegistro() {
    await this.page.goto('/mi-cuenta/');
    await this.page.locator(CuentaLocators.linkRegistrate).click();
  }

  async registrarUsuario() {
    // La hora actual hace que la cédula y el correo sean diferentes cada vez.
    const unico = Date.now().toString();

    await this.page.locator(CuentaLocators.inputCedula).fill('9' + unico.slice(-9));
    await this.page.locator(CuentaLocators.inputNombre).fill(usuario.nombre);
    await this.page.locator(CuentaLocators.inputApellido).fill(usuario.apellido);
    await this.page.locator(CuentaLocators.inputCorreo).fill(`qa.${unico}@example.com`);
    await this.page.locator(CuentaLocators.inputClave).fill(usuario.clave);
    await this.page.locator(CuentaLocators.inputConfirmarClave).fill(usuario.clave);
    await this.page.locator(CuentaLocators.checkTratamientoDatos).check();
    await this.page.locator(CuentaLocators.botonRegistrarme).click();
  }

  async abrirMisDatos() {
    await this.page.goto('/mi-cuenta/edit-account/');
    await this.page.locator(CuentaLocators.botonActualizarInformacion).click();
  }

  async modificarDatos() {
    await this.page.locator(CuentaLocators.inputNombreActual).fill(datosNuevos.nombre);
    await this.page.locator(CuentaLocators.inputApellidoActual).fill(datosNuevos.apellido);
    await this.page.locator(CuentaLocators.inputTelefonoActual).fill(datosNuevos.telefono);
    await this.page.locator(CuentaLocators.botonGuardar).click();
  }
}
