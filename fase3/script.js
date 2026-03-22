let desafios = [

["Minério de ferro","Indústria automobilística","Carro"],
["Madeira","Indústria de papel","Caderno"],
["Leite","Indústria alimentícia","Queijo"],
["Algodão","Indústria têxtil","Roupa"],
["Petróleo","Indústria petroquímica","Plástico"],

["Cana-de-açúcar","Indústria alimentícia","Açúcar"],
["Trigo","Indústria alimentícia","Pão"],
["Borracha","Indústria industrial","Pneu"],
["Couro","Indústria calçadista","Sapato"],
["Soja","Indústria alimentícia","Óleo"]

]

let atual = 0
let ordem = []
let acertos = 0
let erros = 0
let limpezas = 0

function carregarDesafio(){

ordem = []

let jogo = document.getElementById("jogo")
jogo.innerHTML=""

let itens = [...desafios[atual]].sort(()=>Math.random()-0.5)

itens.forEach((texto)=>{

let div = document.createElement("div")
div.classList.add("bloco")
div.innerText = texto

div.onclick = ()=>selecionar(div, texto)

jogo.appendChild(div)

})

document.getElementById("proximo").disabled = true

}

function selecionar(div, texto){

let index = ordem.findIndex(o => o.elemento === div)

if(index !== -1){
div.classList.remove("selecionado")
ordem.splice(index,1)
return
}

if(ordem.length >= 3) return

div.classList.add("selecionado")
ordem.push({elemento:div, texto:texto})

}

document.getElementById("verificar").onclick = function(){

if(ordem.length !== 3){
alert("Selecione os 3 elementos na ordem correta!")
return
}

let correta = desafios[atual]
let resposta = ordem.map(o=>o.texto)

if(JSON.stringify(resposta) === JSON.stringify(correta)){

alert("🎉 Correto!")

acertos++
document.getElementById("contador").innerText = acertos

document.getElementById("proximo").disabled = false

}else{

alert("❌ Ordem incorreta!")

erros++
document.getElementById("erros").innerText = erros

}

}

document.getElementById("limpar").onclick = function(){

ordem.forEach(o=>{
o.elemento.classList.remove("selecionado")
})

ordem = []

limpezas++
document.getElementById("limpezas").innerText = limpezas

}

document.getElementById("proximo").onclick = function(){

atual++

if(atual < desafios.length){

carregarDesafio()

}else{

// 🔥 FINAL DA FASE
alert(`🏆 Fase concluída!
Acertos: ${acertos}
Erros: ${erros}
Limpezas: ${limpezas}`)

// SALVA PROGRESSO
localStorage.setItem("fase3", "ok")

// PONTUAÇÃO (BASE SIMPLES)
let pontosFase = acertos

// (OPCIONAL FUTURO)
// let pontosFase = acertos * 2 - erros

let total = localStorage.getItem("scoreTotal") || 0
total = parseInt(total) + pontosFase
localStorage.setItem("scoreTotal", total)

// VOLTA MENU
window.location.href = "../menu.html"

}

}

carregarDesafio()