let symbols = ['♦', '♥', '♠', '♣']
let valor = ['A',2,3,4,5,6,7,8,9,10,'J','Q','K']
let colors = ['red','black']

let elementSymbol = Math.floor((Math.random()*(symbols.length-0.01)));
console.log(symbols[elementSymbol])

let elementValor = Math.floor((Math.random()*(valor.length-0.01)));
console.log(valor[elementValor])

let elementColors = Math.floor((Math.random()*(colors.length-0.01)));

const conexionValor = document.getElementsByClassName('value')
const conexionSymbol = document.getElementsByClassName('symbol')

for (let i = 0; i < conexionValor.length; i++) {
    conexionValor[i].innerHTML = valor[elementValor];
}

for (let i = 0; i < conexionSymbol.length; i++) {
  conexionSymbol[i].innerHTML = symbols[elementSymbol];
}

for (let i = 0; i < conexionValor.length; i++) {
  conexionValor[i].style.color = colors[elementColors];
}

for (let i = 0; i < conexionSymbol.length; i++) {
  conexionSymbol[i].style.color = colors[elementColors];
}
