
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registrarUsuarioAPI } from "../services/authService";

function Registro() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [cargando, setCargando] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje("");

    if (!nombre.trim() || !email.trim() || !password) {
      setMensaje("Completá todos los campos.");
      return;
    }

    if (password.length < 6) {
      setMensaje("La contraseña debe tener al menos 6 caracteres.");
      return;
    }

    try {
      setCargando(true);

      await registrarUsuarioAPI(nombre, email, password);

      navigate("/", {
        state: { mensaje: "¡Cuenta creada! Ya podés iniciar sesión." },
      });
    } catch (error) {
      setMensaje(error.message);
    } finally {
      setCargando(false);
    }
  };

  return (
    <main className="contenedor-login">
      <section className="formulario-login">
        <h1>Munchi</h1>
        <p>Tu heladera, siempre organizada.</p>

        <h2>Crear cuenta</h2>

        <form onSubmit={handleSubmit}>
          <label htmlFor="nombre">Nombre</label>
          <input
            id="nombre"
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Ingresá tu nombre"
            required
          />

          <label htmlFor="email">Correo electrónico</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Ingresá tu correo"
            required
          />

          <label htmlFor="password">Contraseña</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Mínimo 6 caracteres"
            minLength={6}
            required
          />

          {mensaje && <p className="mensaje-error">{mensaje}</p>}

          <button type="submit" disabled={cargando}>
            {cargando ? "Creando cuenta..." : "Registrarme"}
          </button>
        </form>

        <p>
          ¿Ya tenés cuenta? <Link to="/login">Iniciar sesión</Link>
        </p>
      </section>
    </main>
  );
}

export default Registro;
