// En la biblioteca prohibida de Valtherion, existe un pergamino mágico que guarda palabras antiguas. Pero cada palabra tiene un “eco mágico”: "Un carácter que vibra más fuerte que los demás".

// Tu misión es ayudar al mago archivista a descubrir:

// ¿Cuál es el símbolo que más se repite en el pergamino? Si hay empate, debe devolver el que apareció primero.

// 📜 Reglas

// Recibes un string.
// Debes devolver el carácter más repetido.
// No uses librerías mágicas como .sort().
// Piensa en contador con objeto.

const pergamino = "Parajo";
const ecoMagico = {};

for(let i=0; i < pergamino.length; i++) {

    let caracter = pergamino[i];
// contador de caracteres
    if( ecoMagico[caracter] ) {
        ecoMagico[caracter] += 1;
    } else {
        ecoMagico[caracter] = 1;
    }
}

// contador de valor mas repetido
let maxValue = 0;
let maxCaracter = "";
for (let [clave, valor] of Object.entries(ecoMagico) ) {

    if (valor > maxValue) {
        maxValue = valor;
        maxCaracter = clave;
    }
    
}

console.log(ecoMagico)        
console.log(`El símbolo que más se repite en el pergamino es: ${maxCaracter}:${maxValue} `)

// node 2.ecoValtherion.js
