let pares = [
["Extrativismo vegetal", "Coleta de açaí"],
["Extrativismo mineral", "Mineração"],
["Extrativismo animal", "Pesca"],
["Agricultura", "Plantação de milho"],
["Pecuária", "Criação de gado"],
["Agropecuária", "Produção integrada"],
["Impacto negativo", "Desmatamento"],
["Impacto positivo", "Manejo sustentável"]
]

let cartas = []

pares.forEach(par=>{
cartas.push({texto:par[0], id:par[0]})
cartas.push({texto:par[1], id:par[0]})
})

cartas.sort(()=>Math.random() - 0.5)

let primeira = null
let bloqueado = false
let acertos = 0
let tentativas = 0

let jogo = document.getElementById("jogo")

cartas.forEach((carta)=>{

let div = document.createElement("div")
div.classList.add("carta")
div.dataset.id = carta.id

div.innerHTML = `
<div class="card-inner">
<div class="face front">?</div>
<div class="face back">${carta.texto}</div>
</div>
`

div.onclick = ()=>clicarCarta(div)

jogo.appendChild(div)

})

function clicarCarta(carta){

if(bloqueado || carta.classList.contains("acertou")) return

carta.classList.add("virada")

if(!primeira){
primeira = carta
return
}

tentativas++
document.getElementById("tentativas").innerText = tentativas

let progresso = Math.min((tentativas/30)*100, 100)
document.getElementById("progressoTentativas").style.width = progresso+"%"

if(primeira.dataset.id === carta.dataset.id){

primeira.classList.add("acertou")
carta.classList.add("acertou")

acertos++
document.getElementById("contador").innerText = acertos

primeira = null

// FINAL DA FASE
if(acertos === 8){

let btn = document.getElementById("finalizar")
btn.disabled = false

alert("🏆 Parabéns! Fase concluída!")

btn.onclick = function(){

// SALVA PROGRESSO
localStorage.setItem("fase2", "ok")

// PONTOS
let pontosFase = acertos

let total = localStorage.getItem("scoreTotal") || 0
total = parseInt(total) + pontosFase
localStorage.setItem("scoreTotal", total)

// VOLTA MENU
window.location.href = "../menu.html"

}

}

}else{

bloqueado = true

setTimeout(()=>{
primeira.classList.remove("virada")
carta.classList.remove("virada")

primeira = null
bloqueado = false
},800)

}

}