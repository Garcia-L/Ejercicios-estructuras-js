// En el reino de Dravok, un mensaje mágico es considerado “equilibrado” si: 
// Cada carácter aparece exactamente dos veces.

// Ejemplo: "aabbcc" → válido ; "aaaabb" → inválido

const palabra = "aabbcc";
const contador = {};

for (let index = 0; index < palabra.length; index++) {
    let key =  palabra[index];
    if (!contador[key]) {
        contador[key] = 1;
    } else {
        contador[key]++;
    }
}

let NumComun = Object.values(contador); 

for (let index = 0; index < NumComun.length; index++) {
    if ( NumComun[index] !== 2) {
        console.log("Valores mayores a dos");
        return
    }
}

console.log("Valores iguales")

console.log(NumComun)


// node 6.forjaDravok.js