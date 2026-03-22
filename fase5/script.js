let desafios = [

["Milho","Plantação","Indústria alimentícia","Supermercado"],
["Leite","Pecuária","Indústria de laticínios","Mercado"],
["Madeira","Extração vegetal","Indústria de papel","Papelaria"],
["Algodão","Agricultura","Indústria têxtil","Loja de roupas"],
["Petróleo","Extração mineral","Indústria petroquímica","Posto de combustível"]

]

let atual = 0
let ordem = []
let acertos = 0
let erros = 0

function carregar(){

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

let index = ordem.findIndex(o=>o.elemento===div)

if(index !== -1){
div.classList.remove("selecionado")
ordem.splice(index,1)
return
}

if(ordem.length >= 4) return

div.classList.add("selecionado")
ordem.push({elemento:div, texto:texto})

}

document.getElementById("verificar").onclick = function(){

if(ordem.length !== 4){
alert("Selecione os 4 elementos!")
return
}

let correta = desafios[atual]
let resposta = ordem.map(o=>o.texto)

if(JSON.stringify(resposta) === JSON.stringify(correta)){

alert("🎉 Correto!")

acertos++
document.getElementById("acertos").innerText = acertos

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

}

document.getElementById("proximo").onclick = function(){

atual++

if(atual < desafios.length){

carregar()

}else{

alert(`🏆 FIM DO JOGO!
Acertos: ${acertos}
Erros: ${erros}`)

// 🔥 ATIVA FINALIZAÇÃO
let btn = document.getElementById("finalizar")
btn.disabled = false

btn.onclick = function(){

// SALVA PROGRESSO
localStorage.setItem("fase5", "ok")

// PONTUAÇÃO
let pontosFase = acertos

let total = localStorage.getItem("scoreTotal") || 0
total = parseInt(total) + pontosFase
localStorage.setItem("scoreTotal", total)

// VOLTA MENU
window.location.href = "../menu.html"

}

}

}

// iniciar
carregar()