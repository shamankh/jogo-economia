let acertos = 0

let perguntas = [

{p:"Produção de leite pertence a qual setor?", op:["Primário","Secundário","Terciário"], r:0},
{p:"Plantação de milho pertence a qual setor?", op:["Primário","Secundário","Terciário"], r:0},
{p:"Extração de minério pertence a qual setor?", op:["Primário","Secundário","Terciário"], r:0},

{p:"Fabricação de carros pertence a qual setor?", op:["Primário","Secundário","Terciário"], r:1},
{p:"Fábrica de roupas pertence a qual setor?", op:["Primário","Secundário","Terciário"], r:1},
{p:"Produção de máquinas pertence a qual setor?", op:["Primário","Secundário","Terciário"], r:1},

{p:"Supermercado pertence a qual setor?", op:["Primário","Secundário","Terciário"], r:2},
{p:"Hospital pertence a qual setor?", op:["Primário","Secundário","Terciário"], r:2},
{p:"Transporte pertence a qual setor?", op:["Primário","Secundário","Terciário"], r:2},
{p:"Loja de roupas pertence a qual setor?", op:["Primário","Secundário","Terciário"], r:2}

]

function abrirPergunta(i){

let p = perguntas[i]

document.getElementById("popup").classList.remove("hidden")
document.getElementById("pergunta").innerText = p.p

let opcoesDiv = document.getElementById("opcoes")
opcoesDiv.innerHTML=""

p.op.forEach((texto,index)=>{

let btn = document.createElement("button")
btn.innerText = texto

btn.onclick = ()=>responder(index, p.r, i)

opcoesDiv.appendChild(btn)

})

}

function responder(escolha, correta, i){

if(escolha === correta){

acertos++

document.getElementById("contador").innerText = acertos

let progresso = (acertos/10)*100
document.getElementById("barra").style.width = progresso+"%"

alert("✔ Correto")

// esconder ponto
let pontos = document.getElementsByClassName("ponto")
pontos[i].style.display = "none"

document.getElementById("popup").classList.add("hidden")

}else{

alert("❌ Tente novamente")

}

// FINALIZAÇÃO
if(acertos >= 7){

let btn = document.getElementById("finalizar")
btn.disabled = false

btn.onclick = function(){

// salvar fase
localStorage.setItem("fase1","ok")

// pontuação acumulada
let total = localStorage.getItem("scoreTotal") || 0
total = parseInt(total) + acertos
localStorage.setItem("scoreTotal", total)

// voltar menu
window.location.href = "../menu.html"

}

}

}