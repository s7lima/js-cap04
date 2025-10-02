// cria referência ao form e elemento onde será exibida a resposta
const frm = document.querySelector("form")
const resp = document.querySelector("h3")
 
frm.addEventListener("submit", (e) => {
  e.preventDefault()
 
  const nome = frm.inNome.value
  const masculino = frm.inMasculino.checked
  const feminino = frm.inFeminino.checked
  const altura = parseFloat(frm.inAltura.value)
 
  let sexo = "Nada declarado"
    if (masculino) {
      sexo = "Masculino"
    }if (feminino) {
      sexo = "Feminino"
    }
   
  resp.textContent = `Nome: ${nome},. Altura: ${altura}, Sexo: ${sexo}`
})