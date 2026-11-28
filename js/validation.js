export function obtenerError(nombreCampo, valor, password = "") {
  const valorLimpio = valor.trim();

  if (nombreCampo === "name") {
    if (valorLimpio === "") {
      return "Debes insertar un nombre";
    }
  }

  if (nombreCampo === "email") {
    if (valorLimpio === "") {
      return "Debes insertar un correo";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valorLimpio)) {
      return "Debes agregar un correo válido";
    }
  }

  if (nombreCampo === "password") {
    if (valorLimpio === "") {
      return "Debes insertar una contraseña";
    }

    if (valorLimpio.length < 6) {
      return "Utiliza al menos 6 caracteres";
    }
  }

  if (nombreCampo === "confirmarPassword") {
    if (valorLimpio === "") {
      return "Debes confirmar tu contraseña";
    }

    if (valor !== password) {
      return "Las contraseñas no coinciden";
    }
  }

  return "";
}