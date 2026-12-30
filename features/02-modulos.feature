# language: es
@modulos
Característica: Módulos del sitio web
  Como cliente de Bon-bonite
  Quiero abrir cada módulo del sitio
  Para encontrar los productos y servicios de la tienda

  Esquema del escenario: El módulo <modulo> abre correctamente
    Cuando abro el módulo "<modulo>"
    Entonces estoy en la dirección del módulo "<modulo>"
    Y veo el contenido principal del módulo "<modulo>"

    Ejemplos:
      | modulo          |
      | Zapatos         |
      | Bolsos          |
      | Cinturones      |
      | Accesorios      |
      | Outlet          |
      | PQRS            |
      | Mi cuenta       |
      | Bonos de regalo |
