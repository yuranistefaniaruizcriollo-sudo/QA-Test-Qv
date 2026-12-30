import { Then, When } from '@cucumber/cucumber';
import { page } from './hooks';
import { ModulosActions } from '../actions/modulos.actions';
import { ModulosValidations } from '../validations/modulos.validations';

When('abro el módulo {string}', async function (modulo: string) {
  await new ModulosActions(page).abrirModulo(modulo);
});

Then('estoy en la dirección del módulo {string}', async function (modulo: string) {
  await new ModulosValidations(page).validarDireccion(modulo);
});

Then('veo el contenido principal del módulo {string}', async function (modulo: string) {
  await new ModulosValidations(page).validarContenido(modulo);
});
