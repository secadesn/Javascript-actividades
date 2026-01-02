'use script'

function calcular() {
    let n = Number(document.querySelector('#numeromaximo').value)
    let suma = 0
    for (let i = 0; i <= n; i++) {
        if (i % 2 !== 0) {
            suma += i
        }
    }
    document.querySelector('#resultado').innerHTML = 'La suma de los numeros impares es' + suma
}