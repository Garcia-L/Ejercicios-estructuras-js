// En Dravok, un mensaje mágico es considerado “armónico” si cumple todas estas reglas:

// 1. Cada carácter aparece exactamente dos veces,
// 2. Los caracteres están organizados en bloques consecutivos (no pueden estar separados),
// 3. Los bloques están ordenados alfabéticamente.

// 🎯 Tu misión

// Crear una función: Que devuelva: "Mensaje armónico" o "Mensaje corrupto"

const palabra = "ccaabb";

function armonia(palabra) {
    const contador = {};

    // Contador por caracter
    for (let index = 0; index < palabra.length; index++) {
        let clave = palabra[index];

        if (!contador[clave]) {
            contador[clave] = 1;
        } else {
            contador[clave]++;
        }        
    }
    // validador de repeticion de caracteres
    for (const key in contador) {
        contador[key] !== 2 && console.log("Caracter repetido");
        break;
    }
    // validador de bloque consecutivo
    const bloque = [];
    for (let index = 1; index < palabra.length; index++) {
        if (palabra[index] !== palabra[index-1]) {
            bloque.push(palabra[index-1]);
            let existe = bloque.includes(palabra[index]);
            existe && console.log("No consecutivo");
            break;
        }
    }
    bloque.push(palabra[palabra.length-1])
    // validador de bloques ordenado alfabeticamente
    const ordenado = [...bloque].sort(); 
    for (let index = 0; index < bloque.length; index++) {
        if(bloque[index] !== ordenado[index]) {
            console.log("No ordenado");
            break;
        }
    }
    console.log(bloque)

}

armonia(palabra)





// node 7.selloArcano.js