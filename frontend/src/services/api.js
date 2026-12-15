
const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3000/api";

// Función general para comunicarse con el backend
export const apiRequest = async (ruta, opciones = {}) => {
  const token = localStorage.getItem("token");

  const respuesta = await fetch(`${API_URL}${ruta}`, {
    ...opciones,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...opciones.headers,
    },
  });

  const datos = await respuesta.json().catch(() => ({}));

  if (!respuesta.ok) {
    throw new Error(
      datos.mensaje || "Ocurrió un error al comunicarse con el servidor."
    );
  }

  return datos;
};
