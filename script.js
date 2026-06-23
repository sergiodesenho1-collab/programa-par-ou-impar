function verificar() {
  const numero = Number(document.getElementById("numero").value);

  if (numero % 2 === 0) {
    document.getElementById("resultado").textContent =
      "o número ${numero} é PAR.";
  } else {
    document.getElementById("resultado").textContent =
      "o número ${numero} é IMPAR.";
  }
}
function limpar() {
  document.getElementById("numero").value = "";
  document.getElementById("resultado").textContent = "";
}
