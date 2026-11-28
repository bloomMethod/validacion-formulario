import { obtenerError } from "./validation.js";

describe("obtenerError", () => {
  // Name validation
  test("should return an error when the name is empty", () => {
    expect(obtenerError("name", "")).toBe("Debes insertar un nombre");
  });

  test("should accept a valid name", () => {
    expect(obtenerError("name", "Michael")).toBe("");
  });

  // Email validation
  test("should return an error when the email is empty", () => {
    expect(obtenerError("email", "")).toBe("Debes insertar un correo");
  });

  test("should return an error when the email is invalid", () => {
    expect(obtenerError("email", "correo-invalido")).toBe(
      "Debes agregar un correo válido"
    );
  });

  test("should accept a valid email", () => {
    expect(obtenerError("email", "test@example.com")).toBe("");
  });

  // Password validation
  test("should return an error when the password is empty", () => {
    expect(obtenerError("password", "")).toBe(
      "Debes insertar una contraseña"
    );
  });

  test("should return an error when the password has fewer than 6 characters", () => {
    expect(obtenerError("password", "12345")).toBe(
      "Utiliza al menos 6 caracteres"
    );
  });

  test("should accept a password with at least 6 characters", () => {
    expect(obtenerError("password", "clave123")).toBe("");
  });

  // Password confirmation
  test("should return an error when the confirmation is empty", () => {
    expect(obtenerError("confirmarPassword", "", "clave123")).toBe(
      "Debes confirmar tu contraseña"
    );
  });

  test("should return an error when passwords do not match", () => {
    expect(obtenerError("confirmarPassword", "clave456", "clave123")).toBe(
      "Las contraseñas no coinciden"
    );
  });

  test("should accept matching passwords", () => {
    expect(obtenerError("confirmarPassword", "clave123", "clave123")).toBe("");
  });
});