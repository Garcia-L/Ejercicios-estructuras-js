// En el reino de Luminara, los pasillos del laberinto cambian de color según los pasos de los aventureros. Cada color está representado por una letra:

// R → rojo
// G → verde
// B → azul
// Y → amarillo

// Los magos del reino quieren saber: ¿Cuál es el primer color que se repite consecutivamente en el recorrido del aventurero?

// 📜 Reglas

// Recibes un string de letras ("RGBBRGYY") que representan los colores en orden.
// Debes devolver el primer color que aparece dos veces seguidas.
// Si no hay repeticiones consecutivas, devuelve null.

const colores = "RGGBY";
let repetido = null;

for (let index = 0; index < colores.length -1; index++) {
    
    const A = colores[index] 
    const B = colores[index+1] 

    if ( A === B) {
        repetido = A
        break
    }   
}
console.log(repetido)

//node 3.laberintoLuminara.js