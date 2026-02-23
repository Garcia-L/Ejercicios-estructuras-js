// En el reino de Aethoria, los mensajes secretos están formados por letras mezcladas.
// Tu misión es ayudar a validar los mensajes.

// Pero los guardianes tienen una regla:
// Una palabra es válida si todas sus letras aparecen el mismo número de veces.

const palabra = "abcabca";
const contador = {};

for (let index = 0; index < palabra.length; index++) {
    
    let caracter = palabra[index];
    
    if (contador[caracter]) {
        contador[caracter] += 1;
    } else {
        contador[caracter] = 1;
    }
}

function validar() {
    let valores = Object.values(contador);
    let valida = false;

    for (let index = 0; index < valores.length; index++) {
        if (valores[index] !== valores[0]) {
            console.log("La palabra no es valida")
            return
        }
        
    }

    console.log(`La palabra es válida`)
}

validar();



console.log(contador)

// node 4.secretoAethoria.js
