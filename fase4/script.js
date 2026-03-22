// GARANTE EXECUÇÃO APÓS DOM
document.addEventListener("DOMContentLoaded", ()=>{

// =====================
// CLASSIFICAÇÃO
// =====================

let itens = [
["Supermercado","Comércio"],
["Loja de roupas","Comércio"],
["Venda online","Comércio"],
["Farmácia","Comércio"],
["Feira","Comércio"],
["Hospital","Serviço"],
["Escola","Serviço"],
["Transporte","Serviço"],
["Banco","Serviço"],
["Internet","Serviço"]
]

itens.sort(()=>Math.random()-0.5)

let acertos = 0
let jogo = document.getElementById("jogo")

itens.forEach((item)=>{

let div = document.createElement("div")
div.classList.add("item")
div.innerText = item[0]

let btn1 = document.createElement("button")
btn1.innerText = "Comércio"

let btn2 = document.createElement("button")
btn2.innerText = "Serviço"

btn1.onclick = ()=>verificar(item, "Comércio", div)
btn2.onclick = ()=>verificar(item, "Serviço", div)

div.appendChild(document.createElement("br"))
div.appendChild(btn1)
div.appendChild(btn2)

jogo.appendChild(div)

})

function verificar(item, escolha, div){

if(div.classList.contains("bloqueado")) return

if(item[1] === escolha){

acertos++
document.getElementById("acertos").innerText = acertos

div.classList.add("acertou")
div.classList.add("bloqueado")

}else{
alert("❌ Errado")
}

}

// =====================
// FORCA
// =====================

let banco = [
{palavra:"COMERCIO", dica:"Venda de produtos"},
{palavra:"SERVICOS", dica:"Atividades prestadas"},
{palavra:"CLIENTE", dica:"Pessoa que compra"},
{palavra:"VENDA", dica:"Ato de comercializar"},
{palavra:"ATENDIMENTO", dica:"Contato com público"}
]

let rodada = 0
let palavraAtual = ""
let exibicao = ""
let erradas = []
let tentativas = 0

function iniciarForca(){

let atual = banco[rodada]

palavraAtual = atual.palavra
exibicao = "_".repeat(palavraAtual.length)
erradas = []

document.getElementById("dica").innerText = "Dica: " + atual.dica
document.getElementById("erradas").innerText = ""
document.getElementById("resultado").innerText = ""
document.getElementById("proximaForca").style.display = "none"

atualizar()

}

function atualizar(){
document.getElementById("palavra").innerText = exibicao.split("").join(" ")
}

window.chutar = function(){

let letra = document.getElementById("letra").value.toUpperCase()
document.getElementById("letra").value=""

if(!letra) return

tentativas++
document.getElementById("tentativas").innerText = tentativas

let nova = ""
let acertou = false

for(let i=0;i<palavraAtual.length;i++){
if(palavraAtual[i] === letra){
nova += letra
acertou = true
}else{
nova += exibicao[i]
}
}

if(!acertou && !erradas.includes(letra)){
erradas.push(letra)
document.getElementById("erradas").innerText = erradas.join(", ")
}

exibicao = nova
atualizar()

if(exibicao === palavraAtual){

document.getElementById("resultado").innerText =
`✔ Palavra concluída!`

document.getElementById("proximaForca").style.display = "inline-block"

}

}

// =====================
// FINALIZAÇÃO
// =====================

document.getElementById("proximaForca").onclick = function(){

rodada++

if(rodada < banco.length){

iniciarForca()

}else{

document.getElementById("resultado").innerText =
`🏆 Fim do jogo! Tentativas: ${tentativas}`

let btn = document.getElementById("finalizar")
btn.disabled = false

btn.onclick = function(){

localStorage.setItem("fase4", "ok")

let pontosFase = acertos

let total = localStorage.getItem("scoreTotal") || 0
total = parseInt(total) + pontosFase
localStorage.setItem("scoreTotal", total)

window.location.href = "../menu.html"

}

}

}

// iniciar
iniciarForca()

})