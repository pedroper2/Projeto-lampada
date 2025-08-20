
//Criando variaveis para cada parte do html
const lampada = document.querySelector('#lampada')
const btligar= document.querySelector('#btligar')
const btdesligar = document.querySelector ('#btdesligar')


//Evento da lampada
btligar.addEventListener('click',ligar)
btdesligar.addEventListener('click',desligar)


//Funções
function ligar(){
    lampada.src ='imagens/lampada-acesa.png'
    
}

function desligar () {
    lampada.src = 'imagens/lampada-apagada.png'
}