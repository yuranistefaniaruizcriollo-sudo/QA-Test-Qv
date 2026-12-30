export const CompraLocators = {
  // Producto
  productos: 'a[href*="/producto/"]:not([href*="bono"]):visible',
  nombreProducto: 'h1',
  botonAnadirAlCarrito: 'button[name="add-to-cart"]',

  // Panel "Tu bolsa", que se abre al añadir un producto
  productoEnBolsa: '.bb-bolsa__item-nombre',
  botonFinalizarCompra: '.bb-bolsa__btn--principal',

  // Facturación
  inputDireccion: '#billing_address_1',
  selectDepartamento: '#billing_state',
  selectCiudad: '#billing_city',
  inputTelefono: '#billing_phone',
  inputCodigoPostal: '#billing_postcode',

  // Resumen y pago
  resumenPedido: '#order_review',
  metodoPagoWompi: 'text=Paga a través de Wompi',
  botonPagarAhora: '#place_order',
};
