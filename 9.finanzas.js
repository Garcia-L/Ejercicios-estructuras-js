// Una API devuelve estas transacciones:
const transacciones = [
  { id: 1, tipo: "ingreso", monto: 2000 },
  { id: 2, tipo: "gasto", monto: 500 },
  { id: 3, tipo: "gasto", monto: 300 },
  { id: 4, tipo: "ingreso", monto: 1500 },
  { id: 5, tipo: "gasto", monto: 1200 }
];

// 🎯 Debes:

// 1️⃣ Calcular total de ingresos
const ingresos = transacciones.filter((movimiento) => movimiento.tipo === "ingreso");
const totalIngresos = ingresos.reduce((total, value) => total + value.monto, 0);


// 2️⃣ Calcular total de gastos

const gastos = transacciones.filter((movimiento) => movimiento.tipo === "gasto");
const totalGastos = gastos.reduce((total, value) => total + value.monto, 0);

// 3️⃣ Calcular utilidad (ingresos - gastos)
const utilidad = totalIngresos - totalGastos;

// 4️⃣ Obtener transacciones mayores a 1000
const mayorMil = transacciones.filter((producto) => producto.monto > 1000);

// 5️⃣ Agrupar en un objeto, lo solicitado anteriormente
const analisis = {
    ingresos: [...ingresos],
    gastos: [...gastos],
    mayorMil: [...mayorMil],
    utilidad: {utilidad},
}
console.log(analisis)

// ⚠️ Reglas:

// No usar for
// Usa reduce para agrupar

// node 9.finanzas.js