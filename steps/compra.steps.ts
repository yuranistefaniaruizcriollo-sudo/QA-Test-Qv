import { Given, Then, When } from '@cucumber/cucumber';
import { page } from './hooks';
import { CompraActions } from '../actions/compra.actions';
import { CompraValidations } from '../validations/compra.validations';

let producto: string; // nombre del bolso elegido

Given('que tengo un bolso en el carrito', async function () {
  producto = await new CompraActions(page).abrirPrimerBolso();
  await new CompraActions(page).anadirAlCarrito();
  await new CompraValidations(page).validarProductoEnBolsa(producto);
});

When('completo mis datos de facturación', async function () {
  await new CompraActions(page).finalizarCompra();
  await new CompraActions(page).llenarFacturacion();
});

Then('veo el bolso en el resumen del pedido', async function () {
  await new CompraValidations(page).validarProductoEnResumen(producto);
});

Then('el pedido queda listo para pagar con Wompi', async function () {
  await new CompraValidations(page).validarListoParaPagar();
});
