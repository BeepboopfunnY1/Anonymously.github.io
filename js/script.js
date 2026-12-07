
const wow = document.querySelector("#wow")
const enviar = document.querySelector("#enviar")
const caixinha = document.querySelector("#caixinhaowo")
const wowie = document.querySelector("#wowie")
const body = document.body
const textoNome = document.querySelector("#textoNome")
const textoMensagem = document.querySelector("#textoMensagem")
const nome = document.querySelector("#nome")
const mensagem = document.querySelector("#mensagem")
const resposta = document.querySelector("#resposta")
const meuForm = document.querySelector("#meuForm")
let r = 0
let b = 0
let g = 0
setInterval(() => {
    setTimeout(() => {
        enviar.style.backgroundColor = `rgba(0, 255, 64, 1)`
    }, 2000)
}, 1000)
setInterval(() => {
    setTimeout(() => {
        enviar.style.backgroundColor = `rgba(238, 255, 0, 1)`
    }, 2000)
}, 2000)
setInterval(() => {
    r = Math.floor(Math.random() * 256)
    g = Math.floor(Math.random() * 256)
    b = Math.floor(Math.random() * 256)
    let cor = `rgb(${r}, ${g}, ${b})`
    wow.style.color = cor
}, 500)
wow.addEventListener("mousedown", () => {
    if (r - 200 < 50 && g - 200 > 0) {
        if (intervalo) {
            clearInterval(intervalo)
        }
        body.style.backgroundColor = "rgb(0, 0, 0)"
    }
    else {
        let intervalo = setInterval(() => {
            body.style.backgroundColor = `rgb(${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)})`
        }, 250)
        setTimeout(() => {
            clearInterval(intervalo)
            body.style.backgroundColor = `rgba(0, 255, 13, 1)`
        }, 6000)
    }
})
enviar.addEventListener("click", (event) =>{
 event.preventDefault()
    if (!caixinha.checked) {
        wowie.textContent = "oxi, tem que clicar aqui por algum motivo"
    }
    else if (textoNome.value == "") {
        nome.textContent = "Nome: (falta aqui ow)"
    }
    else if (textoMensagem.value == "") {
        mensagem.textContent = "mensagem: (falta isso aqui)"
    }
    else {
        resposta.textContent = "enviando..."
        const formData = new FormData(meuForm)

        fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        })
        .then((response) => {
            if (response.ok) {
                resposta.textContent = "niceee, obrigado pela resenha :)"
                meuForm.reset()
            } else {
                resposta.textContent = "deu ruim no envio, tenta de novo"
            }
        })
        .catch(() => {
            resposta.textContent = "erro de conexão, tenta de novo"
        })
    }
})
textoMensagem.addEventListener("input", function()  {
    this.style.height = 'auto'
    this.style.height = this.scrollHeight + 'px'
})