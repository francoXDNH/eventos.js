// TALLER 3: El mayor de tres números.

let formulario = document.getElementById("formTaller3");
let resultado = document.getElementById("resultado");

formulario.addEventListener("submit", function (event) {
  event.preventDefault();

  let txtA = document.getElementById("numeroA").value.trim();
  let txtB = document.getElementById("numeroB").value.trim();
  let txtC = document.getElementById("numeroC").value.trim();

  resultado.className = "mensaje";

  if (txtA === "" || txtB === "" || txtC === "") {
    resultado.textContent = "Completa los tres números.";
    resultado.classList.add("error");
    return;
  }

  let a = parseFloat(txtA);
  let b = parseFloat(txtB);
  let c = parseFloat(txtC);

  if (isNaN(a) || isNaN(b) || isNaN(c)) {
    resultado.textContent = "Completa los tres números.";
    resultado.classList.add("error");
    return;
  }

  if (a === b && b === c) {
    resultado.textContent = "Los tres números son iguales.";
    resultado.classList.add("exito");
    return;
  }

  let mayor = a;
  if (b > mayor) {
    mayor = b;
  }
  if (c > mayor) {
    mayor = c;
  }

  resultado.textContent = `El número mayor es ${mayor}.`;
  resultado.classList.add("exito");
});
