'use script'

const contenedor = document.getElementById ('tablas');
    

for( let i = 1; i<=10 ; i++ ){
    let titulo = document.createElement ('h2');
    titulo.textContent = 'TABLA DEL  ' + i;
    contenedor.appendChild (titulo)

    let lista = document.createElement ('ul');
    for (let j =1; j<=10 ; j++){
        let item = document.createElement ('li');
        item.textContent = `${i} x ${j} = ${i*j}`;
        lista.appendChild (item)
    }
    contenedor.appendChild (lista)
}
