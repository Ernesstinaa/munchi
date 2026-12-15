
import { apiRequest } from "./api";

export const obtenerUsuariosAPI = () => {
  return apiRequest("/users");
};

export const obtenerUsuarioAPI = (id) => {
  return apiRequest(`/users/${id}`);
};

export const actualizarUsuarioAPI = (id, datos) => {
  return apiRequest(`/users/${id}`, {
    method: "PUT",
    body: JSON.stringify(datos)
  });
};

export const eliminarUsuarioAPI = (id) => {
  return apiRequest(`/users/${id}`, {
    method: "DELETE"
  });
};
