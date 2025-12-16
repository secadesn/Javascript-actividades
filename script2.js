'use script'
let str_html = '<div>'
const numero1 = Number(prompt('introduce el numero'));
const numero2 = Number(prompt('introduce el otro numero'));

console.log(numero1);
console.log(numero2);
const nodoRespueta = document.querySelector('#resultado');

if (numero1 > numero2) {
    nodoRespueta.innerHTML = 'El número 1 (' + numero1 + ') es MAYOR que el número 2 (' + numero2 + ')';
} else {
    nodoRespueta.innerHTML = 'El número 1 (' + numero1 + ')  no es mayor que el número 2 (' + numero2 + ')';
}
if (numero1 < numero2) {
    nodoRespueta.innerHTML = 'El número 1 (' + numero1 + ') es menor que el número 2 (' + numero2 + ')';
} else {
    nodoRespueta.innerHTML = 'El número 1 (' + numero1 + ')  no es menor que el número 2 (' + numero2 + ')';
}
if (numero1 === numero2) {
    nodoRespueta.innerHTML = 'El número 1 (' + numero1 + ') es igual que el número 2 (' + numero2 + ')';
} else {
    nodoRespueta.innerHTML = 'El número 1 (' + numero1 + ')  no igual que el número 2 (' + numero2 + ')';
}