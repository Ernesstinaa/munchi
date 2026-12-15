
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { iniciarSesionAPI } from "../services/authService";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [cargando, setCargando] = useState(false);

  const { iniciarSesion } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje("");

    if (!email.trim() || !password) {
      setMensaje("Completá todos los campos.");
      return;
    }

    try {
      setCargando(true);

      const datos = await iniciarSesionAPI(email, password);

      iniciarSesion(datos);
      navigate("/dashboard");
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

        <h2>Iniciar sesión</h2>

        <form onSubmit={handleSubmit}>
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
            placeholder="Ingresá tu contraseña"
            required
          />

          {mensaje && <p className="mensaje-error">{mensaje}</p>}

          <button type="submit" disabled={cargando}>
            {cargando ? "Ingresando..." : "Ingresar"}
          </button>
        </form>

        <p>
          ¿Todavía no tenés cuenta? <Link to="/registro">Registrate</Link>
        </p>
      </section>
    </main>
  );
}

export default Login;
