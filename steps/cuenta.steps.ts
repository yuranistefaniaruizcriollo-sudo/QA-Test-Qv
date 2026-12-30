import { Given, Then, When } from '@cucumber/cucumber';
import { page } from './hooks';
import { CuentaActions } from '../actions/cuenta.actions';
import { CuentaValidations } from '../validations/cuenta.validations';

Given('que estoy en el formulario de registro', async function () {
  await new CuentaActions(page).abrirRegistro();
  await new CuentaValidations(page).validarFormularioDeRegistro();
});

Given('que tengo una cuenta registrada', async function () {
  await new CuentaActions(page).abrirRegistro();
  await new CuentaActions(page).registrarUsuario();
  await new CuentaValidations(page).validarSaludo();
});

When('me registro con datos válidos', async function () {
  await new CuentaActions(page).registrarUsuario();
});

When('cambio mi nombre, apellido y teléfono', async function () {
  await new CuentaActions(page).abrirMisDatos();
  await new CuentaActions(page).modificarDatos();
});

Then('ingreso a mi cuenta y veo un saludo con mi nombre', async function () {
  await new CuentaValidations(page).validarSaludo();
});

Then('veo el mensaje {string}', async function (mensaje: string) {
  await new CuentaValidations(page).validarMensaje(mensaje);
});

Then('mis datos nuevos siguen guardados al volver a entrar', async function () {
  await new CuentaActions(page).abrirMisDatos();
  await new CuentaValidations(page).validarDatosGuardados();
});
