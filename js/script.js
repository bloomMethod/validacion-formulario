import { obtenerError as obtenerErrorExterno } from "./validation.js";

const form = document.querySelector("#form");
const inputs = document.querySelectorAll(".form-panel__input");

const password = document.querySelector('[name="password"]');


const nombre = document.querySelector('[name="name"]');
let user = {
  name: "",
};

// Track whether each field has already been validated
const camposValidados = {};

// Create an error message for each field
const errores = {};

inputs.forEach(function (input) {
  camposValidados[input.name] = false;

  errores[input.name] = document.createElement("p");
  errores[input.name].classList.add("form-panel__error");
});

// Validate an individual field
function validarCampo(input) {
  const inputWrap = input.parentElement;
  const field = input.closest(".form-panel__field");
  const error = errores[input.name];

  const mensaje = obtenerErrorExterno(input.name, input.value, password.value);

  if (mensaje !== "") {
    error.innerText = mensaje;

    if (!field.contains(error)) {
      field.appendChild(error);
    }

    inputWrap.classList.add("form-panel__input-wrap--error");
    inputWrap.classList.remove("form-panel__input-wrap--focus");
    inputWrap.classList.remove("form-panel__input-wrap--writing");

    return false;
  }

  error.remove();

  inputWrap.classList.remove("form-panel__input-wrap--error");
  inputWrap.classList.remove("form-panel__input-wrap--writing");
  inputWrap.classList.add("form-panel__input-wrap--focus");

  return true;
}

// Input events
inputs.forEach(function (input) {
  const inputWrap = input.parentElement;

  // Cuando entramos al campo
  input.addEventListener("focus", function () {
    if (camposValidados[input.name]) {
      validarCampo(input);
    } else {
      inputWrap.classList.add("form-panel__input-wrap--focus");
      inputWrap.classList.remove("form-panel__input-wrap--error");
      inputWrap.classList.remove("form-panel__input-wrap--writing");
    }
  });

  // Cuando salimos del campo
  input.addEventListener("blur", function () {
    camposValidados[input.name] = true;
    validarCampo(input);
  });

  // Cuando escribimos
  input.addEventListener("input", function () {
    if (camposValidados[input.name]) {
      validarCampo(input);
    } else {
      inputWrap.classList.add("form-panel__input-wrap--writing");
      inputWrap.classList.remove("form-panel__input-wrap--error");
    }
  });
});

// Validate the entire form
form.addEventListener("submit", function (e) {
  e.preventDefault();

  let formularioValido = true;

  inputs.forEach(function (input) {
    camposValidados[input.name] = true;

    const campoValido = validarCampo(input);

    if (!campoValido) {
      formularioValido = false;
    }
  });

  // Si todos los campos son válidos
  if (formularioValido) {
    // Guardar el nombre en el objeto user
    user.name = nombre.value.trim();

    // Guardar el objeto en localStorage
    localStorage.setItem("user", JSON.stringify(user));
    form.innerHTML = `
      <div class="form-panel__success">
        <h2>¡Formulario enviado!</h2>
        <p>Tus datos se han validado correctamente.</p>
      </div>
    `;
  } else {
    console.log("El formulario contiene errores");
  }
});

function loadForm() {
  const name = document.getElementById("user-name");
  const data = localStorage.getItem("user");

  if (data) {
    try {
      user = JSON.parse(data);
      name.innerText = " " + user.name;
    } catch (error) {
      console.error("Error al recuperar los datos del usuario:", error);
      localStorage.removeItem("user");
    }
  }
}
loadForm();
