//Faça um programa que peça para o usuário digitar um número e depois calcule a raiz quadrada desse número. Caso a raiz seja um número inteiro (sem parte decimal), o programa deve mostrar esse resultado. Caso contrário, deve exibir uma mensagem dizendo que o número não tem raiz quadrada exata.
const inNumero = document.getElementById('inNumero');
const resp = document.getElementById('resp');
const botao = document.getElementById('botao');

botao.addEventListener('click', (e) =>{
    e.preventDefault();
    const num = (inNumero.value)
    const raiz = Math.sqrt(num);

    if (raiz % 2 == 1) {
        resp.textContent = `A raiz quadrada do núemro: ${num} é ${raiz}`
    }else{
        resp.textContent = `O número ${num} não tem raiz quadrada exata`
    }
    
})

