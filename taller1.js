// TALLER 1: Par o impar.

let formulario = document.getElementById("formTaller1");
let resultado = document.getElementById("resultado");

formulario.addEventListener("submit", function (event) {
  event.preventDefault();

  let inputNumero = document.getElementById("numero").value.trim();
  resultado.className = "mensaje";

  if (inputNumero === "") {
    resultado.textContent = "Escribe un número.";
    resultado.classList.add("error");
    return;
  }

  let num = Number(inputNumero);

  if (isNaN(num) || !Number.isInteger(num)) {
    resultado.textContent = "Escribe un número entero.";
    resultado.classList.add("error");
    return;
  }

  let tipo = num % 2 === 0 ? "par" : "impar";
  resultado.textContent = `El número ${num} es ${tipo}.`;
  resultado.classList.add("exito");
});
