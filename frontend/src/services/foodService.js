
import { apiRequest } from "./api";

// Obtener alimentos
export const obtenerAlimentos = () => {
  return apiRequest("/foods");
};

// Crear alimento
export const crearAlimento = (alimento) => {
  return apiRequest("/foods", {
    method: "POST",
    body: JSON.stringify(alimento),
  });
};

// Modificar alimento
export const modificarAlimento = (id, alimento) => {
  return apiRequest(`/foods/${id}`, {
    method: "PUT",
    body: JSON.stringify(alimento),
  });
};

// Eliminar alimento
export const eliminarAlimento = (id) => {
  return apiRequest(`/foods/${id}`, {
    method: "DELETE",
  });
};
