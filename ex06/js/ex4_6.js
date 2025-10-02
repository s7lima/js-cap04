//Crie um programa que peça para o usuário informar um valor de saque (dinheiro). O programa deve calcular quantas notas de 100, 50 e 10 são necessárias para formar esse valor, e mostrar para o usuário quantas de cada nota devem ser entregues. Se o valor informado não for múltiplo de 10, o programa deve avisar que o saque não pode ser feito.
const frm = document.querySelector("form");
const saque = document.getElementById('saque');
const resp1 = document.querySelector("#outResp1");
const resp2 = document.querySelector("#outResp2");
const resp3 = document.querySelector("#outResp3");

frm.addEventListener('submit', (e) => {
    e.preventDefault();
    const notasSaque = parseFloat(saque.value);
    const sobra = notasSaque % 10
    if (isNaN(notasSaque) || notasSaque < 9 || notasSaque === "") {
        resp1.textContent = "Insira um valor maior ou igual a 10";
        resp2.textContent = ""
        resp3.textContent = ""
        return;
    }
    if (sobra != 0) {
        resp1.textContent = "Seu saque não e multiplo de 10";
        resp2.textContent = ""
        resp3.textContent = ""
        return;
    }

    let restante = notasSaque;
    let notaCem = 0;
    let notaCinquenta = 0;
    let notaDez = 0;

    notaCem = Math.floor(restante / 100);
    restante %= 100;

    notaCinquenta = Math.floor(restante / 50);
    restante %= 50;

    notaDez = Math.floor(restante / 10);
    restante %= 10;


    resp1.textContent = `Notas de R$ 100: ${notaCem}\n`;
    resp2.textContent = `Notas de R$ 50: ${notaCinquenta}\n`;
    resp3.textContent = `Notas de R$ 10: ${notaDez}\n`;

});