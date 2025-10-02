//Faça um programa que leia a velocidade de um condutor e verifique a situação dele. Por exemplo, se a velocidade for até o limite permitido, mostrar que está dentro da lei; se passou do limite, o programa deve mostrar que ele está multado.
const frm = document.querySelector("form") // obtém elementos da página
const resp = document.querySelector("h3")


frm.addEventListener('submit', (e) => {
    e.preventDefault();
    const velocidadeP = parseInt(frm.inVelPermitida.value);
    const velocidadeC = parseInt(frm.inVelCondutor.value);
    if (isNaN(velocidadeP) || velocidadeP === "" || isNaN(velocidadeC) || velocidadeC === "") {
      resp.innerHTML = "Digite a velocidade do veículo";
    
    }else if (velocidadeP  >= velocidadeC){
      resp.innerHTML = `Velocidade permitida ${velocidadeP}Km/h<br>O morista esta dentro da lei dirigindo á ${velocidadeC}Km/h`
    }else {
      resp.innerHTML = `Velocidade permitida ${velocidadeP}Km/h<br>O morista esta fora da lei dirigindo á ${velocidadeC}Km/h<br>O infrator ira receber uma multa por execesso de velocidade`
    }

});