import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAuth } from "./context/AuthContext";

import {
  obtenerAlimentos,
  crearAlimento as crearAlimentoAPI,
  modificarAlimento,
  eliminarAlimento as eliminarAlimentoAPI,
} from "./services/foodService";

import {
  obtenerCategorias,
  crearCategoria as crearCategoriaAPI,
  modificarCategoria,
  eliminarCategoria as eliminarCategoriaAPI,
} from "./services/categoryService";

function Dashboard() {
  const { usuario, cerrarSesion } = useAuth();

  const [alimentos, setAlimentos] = useState([]);
  const [categorias, setCategorias] = useState([]);

  const [cargando, setCargando] = useState(true);
  const [mensaje, setMensaje] = useState("");
  const [mensajeCategoria, setMensajeCategoria] = useState("");
  const [mensajeAlimento, setMensajeAlimento] = useState("");

  const [nuevaCategoria, setNuevaCategoria] = useState("");
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [alimentoEditando, setAlimentoEditando] = useState(null);

  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [fechaVencimiento, setFechaVencimiento] = useState("");
  const [cantidad, setCantidad] = useState(1);
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState("");

  const [busqueda, setBusqueda] = useState("");
  const [filtroCategoria, setFiltroCategoria] = useState("");
  const [filtroEstado, setFiltroEstado] = useState("");
  const [filtroConservacion, setFiltroConservacion] = useState("");

  // Obtener alimentos y categorías
  useEffect(() => {
    const obtenerDatos = async () => {
      try {
        const [datosAlimentos, datosCategorias] = await Promise.all([
          obtenerAlimentos(),
          obtenerCategorias(),
        ]);

        setAlimentos(
          Array.isArray(datosAlimentos)
            ? datosAlimentos
            : datosAlimentos.alimentos || []
        );

        setCategorias(
          Array.isArray(datosCategorias)
            ? datosCategorias
            : datosCategorias.categorias || []
        );
      } catch (error) {
        setMensaje(error.message || "No se pudieron cargar los datos.");
      } finally {
        setCargando(false);
      }
    };

    obtenerDatos();
  }, []);

  // Contadores
  const porVencer = alimentos.filter(
    (alimento) => alimento.estado === "por vencer"
  ).length;

  const vencidos = alimentos.filter(
    (alimento) => alimento.estado === "vencido"
  ).length;

  // Crear categoría
  const crearCategoria = async (e) => {
    e.preventDefault();
    setMensajeCategoria("");

    try {
      const datos = await crearCategoriaAPI({
        nombre: nuevaCategoria.trim(),
      });

      setCategorias((anteriores) => [
        ...anteriores,
        datos.categoria || datos,
      ]);

      setNuevaCategoria("");
      setMensajeCategoria("¡Categoría creada correctamente!");
    } catch (error) {
      setMensajeCategoria(error.message);
    }
  };

  // Editar categoría
  const editarCategoria = async (categoria) => {
    const nuevoNombre = window.prompt(
      "Ingresá el nuevo nombre:",
      categoria.nombre
    );

    if (!nuevoNombre || !nuevoNombre.trim()) return;

    setMensajeCategoria("");

    try {
      const datos = await modificarCategoria(categoria._id, {
        nombre: nuevoNombre.trim(),
      });

      setCategorias((anteriores) =>
        anteriores.map((item) =>
          item._id === categoria._id
            ? datos.categoria || {
                ...item,
                nombre: nuevoNombre.trim(),
              }
            : item
        )
      );

      setMensajeCategoria("¡Categoría actualizada correctamente!");
    } catch (error) {
      setMensajeCategoria(error.message);
    }
  };

  // Eliminar categoría
  const eliminarCategoria = async (categoria) => {
    const confirmar = window.confirm(
      `¿Querés eliminar la categoría "${categoria.nombre}"?`
    );

    if (!confirmar) return;

    setMensajeCategoria("");

    try {
      await eliminarCategoriaAPI(categoria._id);

      setCategorias((anteriores) =>
        anteriores.filter((item) => item._id !== categoria._id)
      );

      setMensajeCategoria("¡Categoría eliminada correctamente!");
    } catch (error) {
      setMensajeCategoria(error.message);
    }
  };

  // Limpiar formulario
  const limpiarFormulario = () => {
    setNombre("");
    setDescripcion("");
    setFechaVencimiento("");
    setCantidad(1);
    setCategoriaSeleccionada("");
    setAlimentoEditando(null);
    setMostrarFormulario(false);
  };

  // Crear o editar alimento
  const guardarAlimento = async (e) => {
    e.preventDefault();
    setMensajeAlimento("");

const alimento = {
  nombre: nombre.trim(),
  descripcion: descripcion.trim(),
  ...(fechaVencimiento && { fechaVencimiento }),
  cantidad: Number(cantidad),
  categoria: categoriaSeleccionada,
};

    try {
      if (alimentoEditando) {
        const datos = await modificarAlimento(
          alimentoEditando,
          alimento
        );

        setAlimentos((anteriores) =>
          anteriores.map((item) =>
            item._id === alimentoEditando
              ? datos.alimento || datos
              : item
          )
        );

        setMensajeAlimento("¡Alimento actualizado correctamente!");
      } else {
        const datos = await crearAlimentoAPI(alimento);

        setAlimentos((anteriores) => [
          ...anteriores,
          datos.alimento || datos,
        ]);

        setMensajeAlimento("¡Alimento agregado correctamente!");
      }

      limpiarFormulario();
    } catch (error) {
      setMensajeAlimento(error.message);
    }
  };

  // Preparar edición de alimento
  const editarAlimento = (alimento) => {
    setAlimentoEditando(alimento._id);
    setNombre(alimento.nombre || "");
    setDescripcion(alimento.descripcion || "");

setFechaVencimiento(
  alimento.fechaVencimiento
    ? new Date(alimento.fechaVencimiento).toISOString().split("T")[0]
    : ""
);
    setCantidad(alimento.cantidad || 1);

    const idCategoria =
      alimento.categoria?._id || alimento.categoria || "";

    setCategoriaSeleccionada(idCategoria);
    setMensajeAlimento("");
    setMostrarFormulario(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Eliminar alimento
  const eliminarAlimento = async (id) => {
    const confirmar = window.confirm(
      "¿Estás segura de que querés eliminar este alimento?"
    );

    if (!confirmar) return;

    try {
      await eliminarAlimentoAPI(id);

      setAlimentos((anteriores) =>
        anteriores.filter((alimento) => alimento._id !== id)
      );

      setMensajeAlimento("¡Alimento eliminado correctamente!");
    } catch (error) {
      setMensajeAlimento(error.message);
    }
  };

  // Buscar y filtrar alimentos
  const alimentosFiltrados = alimentos.filter((alimento) => {
    const coincideConservacion =
      !filtroConservacion ||
      alimento.tipoConservacion === filtroConservacion;

    const coincideNombre = (alimento.nombre || "")
      .toLowerCase()
      .includes(busqueda.toLowerCase());

    const idCategoria =
      alimento.categoria?._id || alimento.categoria || "";

    const coincideCategoria =
      !filtroCategoria || idCategoria === filtroCategoria;

    const coincideEstado =
      !filtroEstado || alimento.estado === filtroEstado;

    return (
      coincideNombre &&
      coincideCategoria &&
      coincideEstado &&
      coincideConservacion
    );
  });

  return (
    <main className="dashboard">
      <header className="dashboard-header">
        <div>
          <h1>Munchi</h1>
          <p>Tu heladera, siempre organizada.</p>
        </div>


<div className="user-profile">
  <div>
    <strong>{usuario?.nombre || "Usuario"}</strong>
    <p>{usuario?.email || ""}</p>
  </div>

  {usuario?.rol === "admin" && (
    <Link to="/admin">
      Panel de administración
    </Link>
  )}

  <button type="button" onClick={cerrarSesion}>
    Cerrar sesión
  </button>
</div>

      </header>

      <section className="welcome-section">
        <h2>¡Hola!</h2>
        <p>¿Qué vamos a organizar hoy?</p>
      </section>

      {/* CONTADORES */}
      <section className="summary">
        <article className="summary-card">
          <h3>Mis alimentos</h3>
          <p>{alimentos.length}</p>
        </article>

        <article className="summary-card">
          <h3>Por vencer</h3>
          <p>{porVencer}</p>
        </article>

        <article className="summary-card">
          <h3>Vencidos</h3>
          <p>{vencidos}</p>
        </article>
      </section>

      {/* ALERTAS DE VENCIMIENTO */}
      {(porVencer > 0 || vencidos > 0) && (
        <section className="expiration-alerts">
          <h2>¡Atención con tus alimentos!</h2>

          {porVencer > 0 && (
            <p className="alert-soon">
              Tenés {porVencer} alimento(s) por vencer.
              ¡Aprovechá para consumirlos pronto!
            </p>
          )}

          {vencidos > 0 && (
            <p className="alert-expired">
              Tenés {vencidos} alimento(s) vencido(s).
              Revisá sus fechas antes de consumirlos.
            </p>
          )}
        </section>
      )}

      {/* ALIMENTOS */}
      <section className="foods-section">
        <div className="section-header">
          <h2>Mis alimentos</h2>

          <button
            type="button"
            onClick={() => {
              if (mostrarFormulario) {
                limpiarFormulario();
              } else {
                setMensajeAlimento("");
                setAlimentoEditando(null);
                setMostrarFormulario(true);
              }
            }}
          >
            {mostrarFormulario ? "Cancelar" : "+ Agregar alimento"}
          </button>
        </div>

        {/* FORMULARIO */}
        {mostrarFormulario && (
          <form className="food-form" onSubmit={guardarAlimento}>
            <h3>
              {alimentoEditando ? "Editar alimento" : "Nuevo alimento"}
            </h3>

            <label htmlFor="nombre">Nombre del alimento</label>
            <input
              type="text"
              id="nombre"
              placeholder="Ej: Leche"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
            />

            <label htmlFor="descripcion">Descripción</label>
            <input
              type="text"
              id="descripcion"
              placeholder="Ej: Leche entera"
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
            />

            <label htmlFor="fechaVencimiento">
              Fecha de vencimiento
            </label>
            <input
  type="date"
  id="fechaVencimiento"
  value={fechaVencimiento}
  onChange={(e) => setFechaVencimiento(e.target.value)}
/>

            <label htmlFor="cantidad">Cantidad</label>
            <input
              type="number"
              id="cantidad"
              min="1"
              value={cantidad}
              onChange={(e) => setCantidad(e.target.value)}
              required
            />

            <label htmlFor="categoria">Categoría</label>
            <select
              id="categoria"
              value={categoriaSeleccionada}
              onChange={(e) => setCategoriaSeleccionada(e.target.value)}
              required
            >
              <option value="">Seleccioná una categoría</option>

              {categorias.map((categoria) => (
                <option key={categoria._id} value={categoria._id}>
                  {categoria.nombre}
                </option>
              ))}
            </select>

            <button type="submit">
              {alimentoEditando ? "Guardar cambios" : "Guardar alimento"}
            </button>

            <button type="button" onClick={limpiarFormulario}>
              Cancelar
            </button>

            {mensajeAlimento && (
              <p className="mensaje">{mensajeAlimento}</p>
            )}
          </form>
        )}

        {!mostrarFormulario && mensajeAlimento && (
          <p className="mensaje">{mensajeAlimento}</p>
        )}

        {/* BUSCADOR Y FILTROS */}
        <div className="filter-bar">
          <input
            type="text"
            placeholder="Buscar alimento..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />

          <select
            value={filtroCategoria}
            onChange={(e) => setFiltroCategoria(e.target.value)}
          >
            <option value="">Todas las categorías</option>

            {categorias.map((categoria) => (
              <option key={categoria._id} value={categoria._id}>
                {categoria.nombre}
              </option>
            ))}
          </select>

          <select
            value={filtroEstado}
            onChange={(e) => setFiltroEstado(e.target.value)}
          >
            <option value="">Todos los estados</option>
            <option value="en buen plazo">En buen plazo</option>
            <option value="por vencer">Por vencer</option>
            <option value="vencido">Vencido</option>
          </select>

          <select
            value={filtroConservacion}
            onChange={(e) => setFiltroConservacion(e.target.value)}
          >
            <option value="">Todos los lugares</option>
            <option value="heladera">Heladera</option>
            <option value="alacena">Alacena</option>
          </select>
        </div>

        {cargando && <p>Cargando alimentos...</p>}

        {mensaje && <p className="mensaje">{mensaje}</p>}

        {/* LISTA VACÍA */}
        {!cargando && !mensaje && alimentos.length === 0 && (
          <div className="empty-state">
            <h3>¡Todavía no hay alimentos!</h3>
            <p>
              Agregá tus primeros alimentos para comenzar a organizarte.
            </p>
          </div>
        )}

        {/* RESULTADOS */}
        {!cargando && alimentos.length > 0 && (
          <div className="foods-list">
            {alimentosFiltrados.length === 0 ? (
              <p>No se encontraron alimentos.</p>
            ) : (
              alimentosFiltrados.map((alimento) => {
                const idCategoria =
                  alimento.categoria?._id ||
                  alimento.categoria ||
                  "";

                const categoriaNombre =
                  categorias.find(
                    (categoria) => categoria._id === idCategoria
                  )?.nombre || "Sin categoría";

                return (
                  <article className="food-card" key={alimento._id}>
                    <div>
                      <h3>{alimento.nombre}</h3>
                      <p>{alimento.descripcion}</p>
                      <p>Cantidad: {alimento.cantidad}</p>
                      <p>Categoría: {categoriaNombre}</p>
                      <p>
                        Conservación: {alimento.tipoConservacion}
                      </p>
                      <p>
                        Vencimiento:{" "}
                        {new Date(
                          alimento.fechaVencimiento
                        ).toLocaleDateString("es-AR")}
                      </p>

                      <span
                        className={`food-status ${
                          (alimento.estado || "").replaceAll(" ", "-")
                        }`}
                      >
                        {alimento.estado}
                      </span>

                      <div className="food-actions">
                        <button
                          type="button"
                          onClick={() => editarAlimento(alimento)}
                        >
                          Editar
                        </button>

                        <button
                          type="button"
                          onClick={() => eliminarAlimento(alimento._id)}
                        >
                          Eliminar
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        )}
      </section>

      {/* CATEGORÍAS */}
      <section className="foods-section">
        <h2>Mis categorías</h2>

        <form onSubmit={crearCategoria}>
          <input
            type="text"
            placeholder="Nombre de la categoría"
            value={nuevaCategoria}
            onChange={(e) => setNuevaCategoria(e.target.value)}
            required
          />

          <button type="submit">Crear categoría</button>
        </form>

        {mensajeCategoria && (
          <p className="mensaje">{mensajeCategoria}</p>
        )}

        <ul>
          {categorias.map((categoria) => (
            <li key={categoria._id} className="category-item">
              <span>{categoria.nombre}</span>

              <div className="category-actions">
                <button
                  type="button"
                  onClick={() => editarCategoria(categoria)}
                >
                  Editar
                </button>

                <button
                  type="button"
                  onClick={() => eliminarCategoria(categoria)}
                >
                  Eliminar
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

export default Dashboard;
