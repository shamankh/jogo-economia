let cliques = 0

document.addEventListener("DOMContentLoaded", ()=>{

let capa = document.getElementById("capa")

if(capa){
capa.addEventListener("click", ()=>{

cliques++

if(cliques >= 5){
localStorage.setItem("modoLivre", "true")
alert("🔥 Modo professor ativado!")
}

})
}

})

function entrar(){

let nome = document.getElementById("nome").value

if(!nome){
alert("Digite seu nome!")
return
}

localStorage.setItem("nomeAluno", nome)

// inicializa pontuação se não existir
if(!localStorage.getItem("scoreTotal")){
localStorage.setItem("scoreTotal", 0)
}

window.location.href = "menu.html"
}