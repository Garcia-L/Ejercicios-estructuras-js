// Simulamos respuesta de una API que simula: Panel administrativo real, Dashboard de empresa, Backend summary statistics

const usuarios = [
  { id: 1, nombre: "Ana", rol: "admin", activo: true },
  { id: 2, nombre: "Luis", rol: "user", activo: true },
  { id: 3, nombre: "Carlos", rol: "user", activo: false },
  { id: 4, nombre: "Marta", rol: "guest", activo: true },
  { id: 5, nombre: "Elena", rol: "admin", activo: false },
  { id: 6, nombre: "Pedro", rol: "user", activo: true }
];

// 🎯 Debes construir un objeto dashboard usando UN SOLO reduce
// Debe contener: totalUsuarios, activos, inactivos, rol, adminActivos

const Admin = usuarios.reduce( (acc, element ) => {
  // 1️⃣ Total de usuarios
  acc.totalUsuarios += 1;
  // 2️⃣ Usuarios activos
  if(element.activo) {
    acc.activos.push(element)
  } else {
    acc.inactivos.push(element)
  }
  // agrupar por roles
  acc.rol[element.rol] = (acc.rol[element.rol] || 0 ) +1;   

  // agrupar roles admin activos 
  let rolAdmin = element.rol == "admin";
  let activoAdmin = element.activo;

  if (rolAdmin && activoAdmin) {
    acc.adminActivo.push(element)
  }

  return acc
}, {
  totalUsuarios: 0,
  activos: [],
  inactivos: [],
  rol: {},
  adminActivo: [],
})

console.log(Admin)
// ⚠️ Reglas

// Todo debe salir de un solo reduce
// No usar for
// No usar múltiples filter
// No modificar el array original

// node 10.usuarios.js