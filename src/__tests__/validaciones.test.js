import { describe, it, expect } from "vitest";
import {
  validarEmail,
  formatearNombre,
  calcularNivelEstudio,
  formatearSalario,
  calcularCompletitudPerfil,
} from "../utils/validaciones";

// ═══════════════════════════════════════════════════
// validarEmail
// ═══════════════════════════════════════════════════
describe("validarEmail", () => {
  // ─── Casos VÁLIDOS ─────────────────────────
  it("acepta un email con formato correcto", () => {
    expect(validarEmail("usuario@dominio.com")).toBe(true);
  });

  it("acepta email con subdominio", () => {
    expect(validarEmail("nombre@empresa.co.bo")).toBe(true);
  });

  it("acepta email con números y puntos", () => {
    expect(validarEmail("juan.perez123@uni.edu.bo")).toBe(true);
  });

  // ─── Casos INVÁLIDOS ───────────────────────
  it("rechaza texto sin arroba", () => {
    expect(validarEmail("esto-no-es-email")).toBe(false);
  });

  it("rechaza texto sin dominio", () => {
    expect(validarEmail("usuario@")).toBe(false);
  });

  it("rechaza texto sin punto en el dominio", () => {
    expect(validarEmail("usuario@dominio")).toBe(false);
  });

  // ─── Casos BORDE (edge cases) ──────────────
  it("rechaza string vacío", () => {
    expect(validarEmail("")).toBe(false);
  });

  it("rechaza null", () => {
    expect(validarEmail(null)).toBe(false);
  });

  it("rechaza undefined", () => {
    expect(validarEmail(undefined)).toBe(false);
  });

  it("rechaza números (no es string)", () => {
    expect(validarEmail(12345)).toBe(false);
  });

  it("limpia espacios al inicio y final", () => {
    expect(validarEmail("  test@test.com  ")).toBe(true);
  });
});

// ═══════════════════════════════════════════════════
// formatearNombre
// ═══════════════════════════════════════════════════
describe("formatearNombre", () => {
  it("capitaliza nombre y apellido correctamente", () => {
    const resultado = formatearNombre("juan", "pérez");

    expect(resultado).toBe("Juan Pérez");
  });

  it("capitaliza aunque vengan en mayúsculas", () => {
    const resultado = formatearNombre("MARÍA", "GARCÍA");

    expect(resultado).toBe("María García");
  });

  it("maneja nombres compuestos", () => {
    const resultado = formatearNombre("carlos", "de la torre");

    expect(resultado).toBe("Carlos De la torre");
  });

  it("funciona si solo hay nombre (sin apellido)", () => {
    expect(formatearNombre("ana", "")).toBe("Ana");
  });

  it("funciona si solo hay apellido (sin nombre)", () => {
    expect(formatearNombre("", "lópez")).toBe("López");
  });

  it("devuelve string vacío si ambos están vacíos", () => {
    expect(formatearNombre("", "")).toBe("");
  });

  it("limpia espacios extra", () => {
    expect(formatearNombre("  pedro  ", "  suárez  ")).toBe("Pedro Suárez");
  });

  it("no falla con null", () => {
    expect(() => formatearNombre(null, "gómez")).not.toThrow();
  });
});

// ═══════════════════════════════════════════════════
// calcularNivelEstudio
// ═══════════════════════════════════════════════════
describe("calcularNivelEstudio", () => {
  it('formatea "Estudiando" correctamente', () => {
    const resultado = calcularNivelEstudio(
      "UNIFRANZ",
      "Ingeniería de Sistemas",
      "Estudiando",
    );

    expect(resultado).toBe("Cursando Ingeniería de Sistemas en UNIFRANZ");
  });

  it('formatea "Egresado" correctamente', () => {
    const resultado = calcularNivelEstudio("UPB", "Administración", "Egresado");

    expect(resultado).toBe("Egresado de Administración (UPB)");
  });

  it('formatea "Titulado" correctamente', () => {
    const resultado = calcularNivelEstudio("UMSS", "Derecho", "Titulado");

    expect(resultado).toBe("Titulado en Derecho (UMSS)");
  });

  it("usa texto genérico para estados no reconocidos", () => {
    const resultado = calcularNivelEstudio("UCB", "Contaduría", "Pausado");

    expect(resultado).toBe("Estudiante de Contaduría en UCB");
  });

  it("avisa cuando no hay datos registrados", () => {
    expect(calcularNivelEstudio("", "", "")).toBe("Sin estudios registrados");
  });

  it("avisa cuando falta la carrera", () => {
    expect(calcularNivelEstudio("UNIFRANZ", "", "Estudiando")).toBe(
      "Estudiante sin carrera definida",
    );
  });

  it("avisa cuando falta la universidad", () => {
    expect(calcularNivelEstudio("", "Medicina", "Estudiando")).toBe(
      "Estudiante sin universidad registrada",
    );
  });
});

// ═══════════════════════════════════════════════════
// formatearSalario
// ═══════════════════════════════════════════════════
describe("formatearSalario", () => {
  it("formatea un rango de salario completo", () => {
    expect(formatearSalario(3000, 5000)).toBe("Bs. 3.000 - Bs. 5.000");
  });

  it('muestra "Desde" cuando solo hay mínimo', () => {
    expect(formatearSalario(2500, null)).toBe("Desde Bs. 2.500");
  });

  it('muestra "Hasta" cuando solo hay máximo', () => {
    expect(formatearSalario(null, 8000)).toBe("Hasta Bs. 8.000");
  });

  it("muestra valor único si mínimo y máximo son iguales", () => {
    expect(formatearSalario(4000, 4000)).toBe("Bs. 4.000");
  });

  it('muestra "No especificado" si ambos son null', () => {
    expect(formatearSalario(null, null)).toBe("No especificado");
  });

  it("maneja undefined igual que null", () => {
    expect(formatearSalario(undefined, undefined)).toBe("No especificado");
  });

  it("formatea números grandes con separadores de miles", () => {
    expect(formatearSalario(10000, 25000)).toBe("Bs. 10.000 - Bs. 25.000");
  });
});

// ═══════════════════════════════════════════════════
// calcularCompletitudPerfil
// ═══════════════════════════════════════════════════
describe("calcularCompletitudPerfil", () => {
  it("devuelve 100% si todos los campos están llenos", () => {
    const perfil = {
      nombre: "Juan",
      apellido: "Pérez",
      email: "juan@test.com",
      universidad: "UNIFRANZ",
      carrera: "Sistemas",
      telefono: "77777777",
      foto: "foto.jpg",
    };

    // 7 de 7 campos → 100%
    expect(calcularCompletitudPerfil(perfil)).toBe(100);
  });

  it("devuelve 0% si el perfil está vacío", () => {
    const perfil = {
      nombre: "",
      apellido: "",
      email: "",
      universidad: "",
      carrera: "",
      telefono: "",
      foto: "",
    };

    // 0 de 7 campos → 0%
    expect(calcularCompletitudPerfil(perfil)).toBe(0);
  });

  it("devuelve ~43% si 3 de 7 campos están llenos", () => {
    const perfil = {
      nombre: "Ana",
      apellido: "García",
      email: "",
      universidad: "",
      carrera: "",
      telefono: "77777777",
      foto: "",
    };

    // 3 de 7 campos → 43%
    const resultado = calcularCompletitudPerfil(perfil);
    expect(resultado).toBe(43);
  });

  it("devuelve ~57% si 4 de 7 campos están llenos", () => {
    const perfil = {
      nombre: "Carlos",
      apellido: "López",
      email: "carlos@mail.com",
      universidad: "",
      carrera: "Medicina",
      telefono: "",
      foto: "",
    };

    const resultado = calcularCompletitudPerfil(perfil);
    expect(resultado).toBe(57);
  });

  it("devuelve 0 si el argumento es null", () => {
    expect(calcularCompletitudPerfil(null)).toBe(0);
  });

  it("devuelve 0 si el argumento no es un objeto", () => {
    expect(calcularCompletitudPerfil("no-soy-objeto")).toBe(0);
  });
});
