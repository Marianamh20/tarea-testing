export function validarEmail(email) {
  if (!email || typeof email !== "string") return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function formatearNombre(nombre, apellido) {
  const capitalizar = (texto) => {
    if (!texto) return "";
    return texto.charAt(0).toUpperCase() + texto.slice(1).toLowerCase();
  };
  const n = capitalizar(nombre?.trim());
  const a = capitalizar(apellido?.trim());
  if (!n && !a) return "";
  if (!n) return a;
  if (!a) return n;
  return `${n} ${a}`;
}

export function calcularNivelEstudio(universidad, carrera, estado) {
  if (!universidad && !carrera) return "Sin estudios registrados";
  if (!carrera) return "Estudiante sin carrera definida";
  if (!universidad) return "Estudiante sin universidad registrada";

  switch (estado) {
    case "Titulado":
      return `Titulado en ${carrera} (${universidad})`;
    case "Egresado":
      return `Egresado de ${carrera} (${universidad})`;
    case "Estudiando":
      return `Cursando ${carrera} en ${universidad}`;
    default:
      return `Estudiante de ${carrera} en ${universidad}`;
  }
}

export function formatearSalario(minimo, maximo) {
  if (minimo == null && maximo == null) return "No especificado";
  if (minimo == null)
    return `Hasta Bs. ${Number(maximo).toLocaleString("es-BO")}`;
  if (maximo == null)
    return `Desde Bs. ${Number(minimo).toLocaleString("es-BO")}`;
  if (minimo === maximo) return `Bs. ${Number(minimo).toLocaleString("es-BO")}`;
  return `Bs. ${Number(minimo).toLocaleString("es-BO")} - Bs. ${Number(maximo).toLocaleString("es-BO")}`;
}

export function calcularCompletitudPerfil(perfil) {
  if (!perfil || typeof perfil !== "object") return 0;

  const campos = [
    "nombre",
    "apellido",
    "email",
    "universidad",
    "carrera",
    "telefono",
    "foto",
  ];
  const llenos = campos.filter((campo) => {
    const valor = perfil[campo];
    return valor !== undefined && valor !== null && valor !== "";
  });

  return Math.round((llenos.length / campos.length) * 100);
}
