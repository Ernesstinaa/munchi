
import { apiRequest } from "./api";

// Iniciar sesión
export const iniciarSesionAPI = (email, password) => {
  return apiRequest("/auth/login", {
    method: "POST",
    body: JSON.stringify({
      email: email.trim().toLowerCase(),
      password,
    }),
  });
};

// Registrar usuario
export const registrarUsuarioAPI = (nombre, email, password) => {
  return apiRequest("/auth/register", {
    method: "POST",
    body: JSON.stringify({
      nombre: nombre.trim(),
      email: email.trim().toLowerCase(),
      password,
    }),
  });
};
