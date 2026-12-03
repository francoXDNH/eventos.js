// EJERCICIO 4: Uso de una función con nombre y el evento submit.

let formularioDividir = document.getElementById("formularioDividir");
formularioDividir.addEventListener("submit", division);

function division(event) {
  event.preventDefault();

  let valor1 = parseFloat(document.getElementById("num1").value);
  let valor2 = parseFloat(document.getElementById("num2").value);

  if (isNaN(valor1) || isNaN(valor2)) {
    alert("Escribe los dos números.");
    return;
  }

  if (valor2 === 0) {
    alert("No es posible dividir entre cero.");
    return;
  }

  let resultado = valor1 / valor2;
  alert(`División: ${resultado}`);
}
