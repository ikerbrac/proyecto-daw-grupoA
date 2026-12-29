import { calcularGrupo } from "./services/grupo-service.mjs";

const ana = { nombre: "Ana", condicion: { tipo: "minimo", valor: 2 } };
const luis = { nombre: "Luis", condicion: { tipo: "minimo", valor: 4 } };
const marta = { nombre: "Marta", condicion: { tipo: "minimo", valor: 2 } };

console.log(calcularGrupo([ana, luis])); // <-- sale []
console.log(calcularGrupo([ana, luis, marta])); // <-- sale Ana y Marta
console.log(calcularGrupo([])); // <-- sale []
