// Se encarga de comprobar si se cumplen las condiciones de una persona con las del grupo
function cumple(persona, grupo) {
  const { tipo, valor } = persona.condicion;
  switch (tipo) {
    // Minimo de personas (se tiene en cuenta tambien a la persona propia)
    case "minimo":
      return grupo.length >= valor;

    //Alguien del grupo lleva coche
    case "coche":
      return grupo.some((p) => p.llevaCoche);

    case "persona":
      return grupo.some((p) => p.nombre === valor);

    // Se pueden añadir mas opciones

    // Sin condicion o tipo desconocido devuelve true
    default:
      return true;
  }
}

// Calcula el grupo mas grande de personas que cumplen su condicion.
export function calcularGrupo(personas) {
  let grupo = personas;
  let alguienSeHaCaido;

  do {
    // Se quedan solo los que cumplen y se crea una lista nueva
    const quedan = grupo.filter((p) => cumple(p, grupo));
    // Compara tamaños para comprobar si alguien se ha caido, si es true vuelve
    alguienSeHaCaido = quedan.length < grupo.length;
    // la lista nueva pasa a ser el grupo para la siguiente vez
    grupo = quedan;
  } while (alguienSeHaCaido);
  return grupo;
}
