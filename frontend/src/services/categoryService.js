
import { apiRequest } from "./api";

// Obtener categorías
export const obtenerCategorias = () => {
  return apiRequest("/categories");
};

// Crear categoría
export const crearCategoria = (categoria) => {
  return apiRequest("/categories", {
    method: "POST",
    body: JSON.stringify(categoria),
  });
};

// Modificar categoría
export const modificarCategoria = (id, categoria) => {
  return apiRequest(`/categories/${id}`, {
    method: "PUT",
    body: JSON.stringify(categoria),
  });
};

// Eliminar categoría
export const eliminarCategoria = (id) => {
  return apiRequest(`/categories/${id}`, {
    method: "DELETE",
  });
};
