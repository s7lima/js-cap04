//Desenvolva um programa que receba algumas informações do usuário, converta esses dados para um formato adequado e, com base em algumas condições, exiba mensagens específicas na tela. O objetivo é praticar o uso de entradas, processamentos condicionais e saídas na página.
const frm = document.querySelector("form") 
const resp1 = document.querySelector("#outSimNao")
const resp2 = document.querySelector("#outTipo")

frm.addEventListener("submit", (e) => {
  e.preventDefault();

  // lê os três lados
  const ladoA = (frm.inLadoA.value);
  const ladoB = (frm.inLadoB.value);
  const ladoC = (frm.inLadoC.value);

  if(ladoA == 0 || isNaN(ladoA) || ladoB == 0 || isNaN(ladoB) || ladoC == 0 || isNaN(ladoC)){
    resp1.textContent = "Valor invalido";
    resp2.textContent = "";
    return;
  }

  // soma total de linhas
  const total = ladoA + ladoB + ladoC;

  let estrelas = "";

  // gera linhas de 1 até total
  for (let i = 1; i <= total; i++) {
    estrelas += "*".repeat(i) +"<br>";
  }

  // saída
  resp1.textContent = `Foram usados os lados ${ladoA}, ${ladoB} e ${ladoC}`;
  resp2.innerHTML = estrelas;
});
