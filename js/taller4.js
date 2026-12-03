// TALLER 4: Formulario de registro.

let formulario = document.getElementById("formTaller4");
let resultado = document.getElementById("resultado");

formulario.addEventListener("submit", validarRegistro);

function validarRegistro(event) {
  event.preventDefault();

  let nombre = document.getElementById("nombre").value.trim();
  let edadTxt = document.getElementById("edad").value.trim();
  let correo = document.getElementById("correo").value.trim();
  let clave = document.getElementById("clave").value;
  let confirmar = document.getElementById("confirmar").value;

  resultado.className = "mensaje";

  if (nombre === "") {
    resultado.textContent = "Escribe tu nombre.";
    resultado.classList.add("error");
    return;
  }

  if (edadTxt === "") {
    resultado.textContent = "Escribe tu edad.";
    resultado.classList.add("error");
    return;
  }

  let edad = Number(edadTxt);
  if (isNaN(edad) || !Number.isInteger(edad) || edad < 18 || edad > 100) {
    resultado.textContent = "La edad debe ser un número entero entre 18 y 100.";
    resultado.classList.add("error");
    return;
  }

  if (!correo.includes("@")) {
    resultado.textContent = "Escribe un correo válido.";
    resultado.classList.add("error");
    return;
  }

  if (clave === "" || clave !== confirmar) {
    resultado.textContent = "Las contraseñas no coinciden.";
    resultado.classList.add("error");
    return;
  }

  resultado.textContent = `Registro exitoso. Bienvenido(a), ${nombre}.`;
  resultado.classList.add("exito");
}
