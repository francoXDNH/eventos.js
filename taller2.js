// TALLER 2: Clasificar una nota.

let formulario = document.getElementById("formTaller2");
let resultado = document.getElementById("resultado");

formulario.addEventListener("submit", clasificarNota);

function clasificarNota(event) {
  event.preventDefault();

  let valorTexto = document.getElementById("nota").value.trim();
  resultado.className = "mensaje";

  if (valorTexto === "") {
    resultado.textContent = "Escribe la nota.";
    resultado.classList.add("error");
    return;
  }

  let nota = parseFloat(valorTexto);

  if (isNaN(nota) || nota < 0 || nota > 5) {
    resultado.textContent = "La nota debe estar entre 0.0 y 5.0.";
    resultado.classList.add("error");
    return;
  }

  let desempeno = "";
  let estado = "";

  if (nota >= 4.5) {
    desempeno = "Excelente";
    estado = "Aprobado";
  } else if (nota >= 4.0) {
    desempeno = "Bueno";
    estado = "Aprobado";
  } else if (nota >= 3.0) {
    desempeno = "Aceptable";
    estado = "Aprobado";
  } else {
    desempeno = "Insuficiente";
    estado = "No aprobado";
  }

  resultado.textContent = `Nota ${nota}: ${desempeno}. ${estado}.`;
  resultado.classList.add("exito");
}
