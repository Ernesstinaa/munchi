
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import {
  obtenerUsuariosAPI,
  actualizarUsuarioAPI,
  eliminarUsuarioAPI
} from "../services/userService";

import "./AdminUsuarios.css";

function AdminUsuarios() {
  const { cerrarSesion } = useAuth();

  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [mensaje, setMensaje] = useState("");
  const [busqueda, setBusqueda] = useState("");

  const [editando, setEditando] = useState(null);
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    const cargarUsuarios = async () => {
      try {
        const datos = await obtenerUsuariosAPI();
        setUsuarios(datos);
      } catch (error) {
        setMensaje(error.message);
      } finally {
        setCargando(false);
      }
    };

    cargarUsuarios();
  }, []);

  const editarUsuario = (usuario) => {
    setEditando(usuario._id);
    setNombre(usuario.nombre);
    setEmail(usuario.email);
    setMensaje("");
  };

  const guardarUsuario = async (e) => {
    e.preventDefault();

    try {
      const actualizado = await actualizarUsuarioAPI(
        editando,
        {
          nombre: nombre.trim(),
          email: email.trim()
        }
      );

      setUsuarios((anteriores) =>
        anteriores.map((usuario) =>
          usuario._id === editando
            ? actualizado
            : usuario
        )
      );

      setEditando(null);
      setMensaje("Usuario actualizado correctamente");

    } catch (error) {
      setMensaje(error.message);
    }
  };

  const eliminarUsuario = async (usuario) => {
    const confirmar = window.confirm(
      `¿Querés eliminar a ${usuario.nombre}?`
    );

    if (!confirmar) return;

    try {
      await eliminarUsuarioAPI(usuario._id);

      setUsuarios((anteriores) =>
        anteriores.filter(
          (item) => item._id !== usuario._id
        )
      );

      setMensaje("Usuario eliminado correctamente");

    } catch (error) {
      setMensaje(error.message);
    }
  };

  const usuariosFiltrados = usuarios.filter(
    (usuario) =>
      usuario.nombre.toLowerCase().includes(
        busqueda.toLowerCase()
      ) ||
      usuario.email.toLowerCase().includes(
        busqueda.toLowerCase()
      )
  );

  return (
    <main className="admin-panel">

      <header className="admin-header">
        <div>
          <h1>Munchi</h1>
          <p>Panel de administración</p>
        </div>

        <nav>
          <Link to="/dashboard">Mi despensa</Link>

          <button onClick={cerrarSesion}>
            Cerrar sesión
          </button>
        </nav>
      </header>

      <section className="admin-bienvenida">
        <h2>Gestión de usuarios</h2>
        <p>Administrá las cuentas de Munchi.</p>
      </section>

      <section className="admin-estadisticas">
        <article>
          <h3>Usuarios registrados</h3>
          <strong>{usuarios.length}</strong>
        </article>

        <article>
          <h3>Administradores</h3>
          <strong>
            {usuarios.filter(
              (u) => u.rol === "admin"
            ).length}
          </strong>
        </article>

        <article>
          <h3>Usuarios comunes</h3>
          <strong>
            {usuarios.filter(
              (u) => u.rol !== "admin"
            ).length}
          </strong>
        </article>
      </section>

      {mensaje && (
        <p className="admin-mensaje" role="status">
          {mensaje}
        </p>
      )}

      {editando && (
        <form
          className="admin-formulario"
          onSubmit={guardarUsuario}
        >
          <h3>Editar usuario</h3>

          <label htmlFor="admin-nombre">Nombre</label>
          <input
            id="admin-nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
          />

          <label htmlFor="admin-email">
            Correo electrónico
          </label>
          <input
            id="admin-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <button type="submit">
            Guardar cambios
          </button>

          <button
            type="button"
            onClick={() => setEditando(null)}
          >
            Cancelar
          </button>
        </form>
      )}

      <section className="admin-listado">
        <h2>Usuarios registrados</h2>

        <input
          type="search"
          aria-label="Buscar usuarios"
          placeholder="Buscar por nombre o correo..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />

        {cargando ? (
          <p>Cargando usuarios...</p>
        ) : (
          <div className="admin-tabla-contenedor">
            <table className="admin-tabla">
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Correo</th>
                  <th>Rol</th>
                  <th>Acciones</th>
                </tr>
              </thead>

              <tbody>
                {usuariosFiltrados.map((usuario) => (
                  <tr key={usuario._id}>
                    <td>{usuario.nombre}</td>
                    <td>{usuario.email}</td>

                    <td>
                      <span className="admin-rol">
                        {usuario.rol || "usuario"}
                      </span>
                    </td>

                    <td className="admin-acciones">
                      <button
                        onClick={() =>
                          editarUsuario(usuario)
                        }
                      >
                        Editar
                      </button>

                      {usuario.rol !== "admin" && (
                        <button
                          className="admin-eliminar"
                          onClick={() =>
                            eliminarUsuario(usuario)
                          }
                        >
                          Eliminar
                        </button>
                      )}
                    </td>
                  </tr>
                ))}

                {usuariosFiltrados.length === 0 && (
                  <tr>
                    <td colSpan={4}>
                      No se encontraron usuarios.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}

export default AdminUsuarios;
