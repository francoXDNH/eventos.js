// TALLER 5: Calculadora con selector.

let formulario = document.getElementById("formTaller5");
let resultado = document.getElementById("resultado");

formulario.addEventListener("submit", calcular);

function calcular(event) {
  event.preventDefault();

  let num1Txt = document.getElementById("primero").value.trim();
  let num2Txt = document.getElementById("segundo").value.trim();
  let operacion = document.getElementById("operacion").value;

  resultado.className = "mensaje";

  if (num1Txt === "" || num2Txt === "") {
    resultado.textContent = "Escribe los dos números.";
    resultado.classList.add("error");
    return;
  }

  let n1 = parseFloat(num1Txt);
  let n2 = parseFloat(num2Txt);

  if (isNaN(n1) || isNaN(n2)) {
    resultado.textContent = "Escribe los dos números.";
    resultado.classList.add("error");
    return;
  }

  if (operacion === "") {
    resultado.textContent = "Selecciona una operación.";
    resultado.classList.add("error");
    return;
  }

  let total;
  let simbolo = "";

  switch (operacion) {
    case "suma":
      total = n1 + n2;
      simbolo = "+";
      break;
    case "resta":
      total = n1 - n2;
      simbolo = "-";
      break;
    case "multiplicacion":
      total = n1 * n2;
      simbolo = "×";
      break;
    case "division":
      if (n2 === 0) {
        resultado.textContent = "No es posible dividir entre cero.";
        resultado.classList.add("error");
        return;
      }
      total = n1 / n2;
      simbolo = "÷";
      break;
    default:
      resultado.textContent = "Selecciona una operación.";
      resultado.classList.add("error");
      return;
  }

  resultado.textContent = `${n1} ${simbolo} ${n2} = ${total}.`;
  resultado.classList.add("exito");
}
