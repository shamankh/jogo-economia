// limpa bug antigo (opcional comentar depois)
// localStorage.clear()

let nome = localStorage.getItem("nomeAluno") || "Aluno"
document.getElementById("boasvindas").innerText = "Aluno: " + nome

let pontos = localStorage.getItem("scoreTotal") || 0
document.getElementById("pontuacao").innerText =
"Pontuação total: " + pontos

let modoLivre = localStorage.getItem("modoLivre")

let fase1 = document.getElementById("fase1")
let fase2 = document.getElementById("fase2")
let fase3 = document.getElementById("fase3")
let fase4 = document.getElementById("fase4")
let fase5 = document.getElementById("fase5")

// =======================
// LIBERAÇÃO
// =======================

if(modoLivre === "true"){

[fase1,fase2,fase3,fase4,fase5].forEach(btn=>{
btn.disabled = false
btn.classList.add("liberado")
btn.innerText = btn.innerText.replace("🔒","")
})

}else{

// FASE 1
fase1.classList.add("liberado")

// FASE 2
if(localStorage.getItem("fase1") === "ok"){
fase2.disabled = false
fase2.classList.add("liberado")
fase2.innerText = fase2.innerText.replace("🔒","")
}else{
fase2.disabled = true
fase2.classList.add("bloqueado")
}

// FASE 3
if(localStorage.getItem("fase2") === "ok"){
fase3.disabled = false
fase3.classList.add("liberado")
fase3.innerText = fase3.innerText.replace("🔒","")
}else{
fase3.disabled = true
fase3.classList.add("bloqueado")
}

// FASE 4
if(localStorage.getItem("fase3") === "ok"){
fase4.disabled = false
fase4.classList.add("liberado")
fase4.innerText = fase4.innerText.replace("🔒","")
}else{
fase4.disabled = true
fase4.classList.add("bloqueado")
}

// FASE 5
if(localStorage.getItem("fase4") === "ok"){
fase5.disabled = false
fase5.classList.add("liberado")
fase5.innerText = fase5.innerText.replace("🔒","")
}else{
fase5.disabled = true
fase5.classList.add("bloqueado")
}

}

// =======================
// PROGRESSO
// =======================

let total = 0

if(localStorage.getItem("fase1") === "ok") total++
if(localStorage.getItem("fase2") === "ok") total++
if(localStorage.getItem("fase3") === "ok") total++
if(localStorage.getItem("fase4") === "ok") total++
if(localStorage.getItem("fase5") === "ok") total++

document.getElementById("barra").style.width = (total/5*100) + "%"

// =======================
// NAVEGAÇÃO
// =======================

function ir(fase){

let btn = document.getElementById(fase)

if(btn.disabled) return

window.location.href = fase + "/index.html"
}