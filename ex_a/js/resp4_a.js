// Elabore um programa que leia um número do usuário e verifique se ele é par ou ímpar. Mostre uma mensagem simples dizendo "O número X é par" ou "O número X é ímpar".

const frm = document.querySelector("form") // obtém elementos da página
const resp = document.querySelector("h3")

frm.addEventListener('submit', (e) => {
    e.preventDefault();
    const num = parseInt(frm.inNumero.value);
    if (isNaN(num) || num === "") {
      resp.innerHTML = "Digite um número";
    
    }else if (num % 2 == 0){
      resp.innerHTML = `O número ${num} é par`
    }else {
      resp.innerHTML = `O número ${num} é impar`
    }

});
