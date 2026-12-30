# language: es
@compra
Característica: Compra de un producto
  Como cliente registrado de Bon-bonite
  Quiero comprar un bolso
  Para recibirlo en mi casa

  Escenario: Llevar un bolso hasta el paso de pago
    Dado que tengo una cuenta registrada
    Y que tengo un bolso en el carrito
    Cuando completo mis datos de facturación
    Entonces veo el bolso en el resumen del pedido
    Y el pedido queda listo para pagar con Wompi
