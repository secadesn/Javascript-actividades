'use script'

function quiz() {
    let str_html = '<div> dime la capital de italia'
    const nombre = prompt('Introduce el nombre de usuario');
    console.log(nombre);

    const respuesta1 = prompt(nombre + ', ' + 'Cual es la capital de italia');
    const nodoRespueta = document.querySelector('#respuesta');
    str_html += respuesta1 + '</div>'


    if (respuesta1 === 'Roma') {
        console.log('correcto');
        const respuesta2 = prompt(nombre + ', ' + 'Cual es la capital de España');
        if (respuesta2 === 'madrid') {
            console.log('correcto2');
            const respuesta3 = prompt(nombre + ', ' + 'Cual es la capital de Portugal');
            if (respuesta3 === 'Lisboa') {
                nodoRespueta.innerHTML = 'Felicidades';
            } else {
                console.log('incorrecto');
            }
        } else {
            console.log('incorrecto');
        }
    } else {
        console.log('incorrecto');
        nodoRespueta.innerHTML = 'Estudia mas';
    }
}