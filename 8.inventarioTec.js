// Trabajas en una empresa que tiene este inventario:
const productos = [
  { id: 1, nombre: "Laptop", precio: 800, stock: 3 },
  { id: 2, nombre: "Mouse", precio: 20, stock: 15 },
  { id: 3, nombre: "Teclado", precio: 50, stock: 0 },
  { id: 4, nombre: "Monitor", precio: 300, stock: 5 }
];

// Sin modificar el array original, debes:

// 1️⃣ Calcular el valor total del inventario
// (precio × stock)

const totalPrecio = productos.reduce(
  (total, producto) => total + (producto.precio * producto.stock), 0
);

// 2️⃣ Mostrar los productos sin stock
const filterStock = productos.filter((producto) => producto.stock === 0);
const sinStock = filterStock.map((producto) => producto.nombre)

// 3️⃣ Obtener los productos cuyo valor total individual
// (precio × stock) sea mayor a 1000
const mayorMil = productos.filter((producto) => (producto.precio * producto.stock) > 1000);

// 4️⃣ Ordenar los productos por precio descendente
const ordenadoReverse = [...productos].sort((a, b) => b.precio - a.precio).reverse();


// 🎯 Reglas
// No usar for tradicional.

// Usa métodos como:
// map
// filter
// reduce
// sort


// node 8.inventarioTec.js