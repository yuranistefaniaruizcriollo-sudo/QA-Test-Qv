export const CuentaLocators = {
  // Registro
  linkRegistrate: ':text-is("Regístrate"):visible',
  inputCedula: '#reg_username',
  inputNombre: '#first_name',
  inputApellido: '#last_name',
  inputCorreo: '#reg_email',
  inputClave: '#reg_password',
  inputConfirmarClave: '#reg_password2',
  checkTratamientoDatos: '#privacy_policy_reg',
  botonRegistrarme: 'button[name="register"]',

  // Mi cuenta
  saludo: 'role=heading[name=/Hola,/]',
  botonActualizarInformacion: 'role=button[name=/actualizar información/i]',
  inputNombreActual: 'input[name="first_name"]',
  inputApellidoActual: 'input[name="last_name"]',
  inputTelefonoActual: 'input[name="billing_phone"]',
  botonGuardar: 'role=button[name="Guardar" i]',
};
