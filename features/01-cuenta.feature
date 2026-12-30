# language: es
@cuenta
Característica: Registro y datos del usuario
  Como cliente nuevo de Bon-bonite
  Quiero crear mi cuenta y actualizar mis datos
  Para poder comprar en la tienda

  Escenario: Registro exitoso de un usuario nuevo
    Dado que estoy en el formulario de registro
    Cuando me registro con datos válidos
    Entonces ingreso a mi cuenta y veo un saludo con mi nombre

  Escenario: Modificar los datos de un usuario registrado
    Dado que tengo una cuenta registrada
    Cuando cambio mi nombre, apellido y teléfono
    Entonces veo el mensaje "Datos personales actualizados correctamente"
    Y mis datos nuevos siguen guardados al volver a entrar
