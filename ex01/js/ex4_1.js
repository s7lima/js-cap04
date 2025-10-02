//Faça um programa que peça para o usuário digitar duas notas. O programa deve calcular a média dessas notas e, depois, mostrar uma mensagem dizendo se o aluno foi aprovado (média maior ou igual a 7), ficou de recuperação (média entre 5 e 7) ou foi reprovado (média menor que 5). Além disso, a cor da mensagem deve mudar para verde, amarelo ou vermelho, dependendo do resultado.

// cria referência ao form e elementos de resposta do programa
// cria referência ao form e elementos de resposta do programa
const frm = document.querySelector("form")
const resp1 = document.querySelector("h3")
const resp2 = document.querySelector("h4")
 
// cria um "ouvinte" de evento, acionado quando o botão submit for clicado
// evita envio do form
// obtém valores do form
// calcula a média das notas
// cria as condições
// altera o texto e estilo da cor do elemento resp2
 
// cria referência ao form e elementos de resposta do programa
 
frm.addEventListener("submit", (e) => {
  e.preventDefault()
 
  const nome = frm.inNome.value
  const nota1 = parseFloat(frm.inNota1.value)
  const nota2 = parseFloat(frm.inNota2.value)
 
  const nota = (nota1 + nota2) / 2
 
resp1.textContent = `A média de ${nome} é ${nota.toFixed(1)}`
 
  if (nota >= 7) {
    resp2.innerText = "Parabéns! Você foi Aprovado🍻"
  } else if (nota >= 5) {
    resp2.innerText = "Atenção! Você está de Recuperação"
  } else {
    resp2.innerText = "Você foi Reprovado🤣"
  }
})



