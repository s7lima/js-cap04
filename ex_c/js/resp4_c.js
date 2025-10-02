const frm = document.querySelector("form") // obtém elementos da página
const resp1 = document.querySelector("#outTempo")
const resp2 = document.querySelector("#outTroco")
 
//Crie um programa que receba um valor em dinheiro e, com base nele, calcule quanto tempo de serviço pode ser utilizado e o troco que deve ser devolvido, considerando diferentes regras para cada faixa de valor inserido. Mostre essas informações ao usuário.
 
 
// evita envio do form
 
// obtém número digitado no form
 
  // caso valor insuficiente
 
  // declara variáveis
 
  // cria as condições para verificar tempo e troco
 
  // exibe as respostas
 
  frm.addEventListener("submit", (e) => {
    e.preventDefault()
 
    const valor = parseFloat(frm.inValor.value)
    resp1.textContent = `Valor depositado ${valor}`
 
    let tempo = 0;
    let troco = 0;
 
    if (valor < 5) {
      resp1.textContent = "Valor insuficiente, valor mínimo R$ 5,00)"
      return
    }
 
    if (valor >= 15.00) {
      tempo = tempo = 120
      troco = valor - 15.00
     
    }else if (valor > 10.00){
      tempo = tempo = 60
      troco = valor - 10.00
 
    }else if (valor > 5.00){
      tempo = tempo = 30
      troco = valor - 5.00
   
    }
 
    resp1.textContent = `Tempo adquirido: ${tempo} minutos `
    resp2.textContent = `Seu troco é R$ ${troco.toFixed(2)}`
 
  })
 