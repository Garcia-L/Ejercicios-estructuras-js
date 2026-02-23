// En el reino de Eldrya, los mensajes mágicos deben ser simétricos para activar los portales.

// Un mensaje es válido si se lee igual de izquierda a derecha y de derecha a izquierda.
// Los sabios lo llaman: El Eco Perfecto

// Ejemplo: "radar" → válido, "level" → válido, "portal" → inválido, "oro" → válido

// ⚠️ Regla importante: No uses .reverse().

const mensaje = "radara";


function validador (mensaje) {
    let izquierda = 0;
    let derecha = mensaje.length - 1

    while (izquierda < derecha) {

        if (mensaje[izquierda] !== mensaje[derecha]) {
            console.log(`Error ${mensaje[izquierda]} diferentes a ${mensaje[derecha]} `)
            return
        }

        izquierda ++;
        derecha --;
    }

    return console.log("Es valido")
}

validador(mensaje);

// node 5.ecoEldrya.js