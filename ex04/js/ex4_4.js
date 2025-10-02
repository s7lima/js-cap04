// cria referência ao form e elemento onde será exibida a resposta
const frm = document.querySelector("form")
const resp = document.querySelector("h3")
 
  frm.addEventListener("submit", (e) => {
    e.preventDefault()
 
    const horaBrasil = parseFloat(frm.inHoraBrasil.value)
 
    const horaFranca = horaBrasil + 5
 
    const horaFinal = horaFranca > 23 ? horaFranca - 24 : horaFranca
 
    resp.textContent = `Hora da França: ${horaFinal.toFixed(2)}`
  })
 