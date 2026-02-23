// Naira, una aprendiz de hechicera, ha encontrado un antiguo códice en las ruinas de Arkanus. Este códice está lleno de símbolos arcanos que, según los manuscritos, ocultan un poderoso conjuro olvidado. Para descifrar el conjuro, debe interpretar correctamente los símbolos según un antiguo sistema numérico mágico. Estos son los símbolos conocidos y sus equivalencias:

// Símbolo	Valor
// ☽	1
// ☾	5
// ♁	10
// ⚕	50
// ⚡	100

// Pero cuidado: la energía mágica es caprichosa: 

// 1. Si un símbolo de menor valor aparece justo antes que uno de mayor valor, su energía se resta en lugar de sumarse.
// 2. Debes crear una función que reciba una cadena con los símbolos y retorne su valor numérico total. 
// 3. Si encuentras un símbolo desconocido, el conjuro se corrompe, y la función debe devolver NaN.

const poderesNaira = "♁♁⚕";

const cajaPoderes = {
    "☽": 1,
    "☾": 5,
    "♁": 10,
    "⚕": 50,
    "⚡": 100,
}

function descifrar(cadena) {
    let total = 0;

    for (let i = 0; i < cadena.length; i++) {

        let valueCurrent = cajaPoderes[cadena[i]];
        if (valueCurrent === undefined) {
            total = NaN;
            break;
        }

        let valueNext = cajaPoderes[cadena[i + 1]];
        if (valueCurrent < valueNext) {
            total -= valueCurrent;
        } else {
            total += valueCurrent;
        }
    }
    console.log(total)
    return total
}

descifrar(poderesNaira)

// node 1.codiceArkanus.js