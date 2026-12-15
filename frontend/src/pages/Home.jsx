
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <main className="home-page">

      <header className="home-header">
        <Link to="/" className="home-logo">
          Munchi
        </Link>

        <nav className="home-nav">
          <Link to="/login">Iniciar sesión</Link>

          <Link
            to="/registro"
            className="home-btn"
          >
            Registrarme
          </Link>
        </nav>
      </header>

      <section className="home-hero">
        <div className="home-hero-content">

          <span className="home-etiqueta">
            Tu heladera, siempre organizada
          </span>

          <h1>
            Organizá tus alimentos,
            simplificá tu vida.
          </h1>

          <p>
            Con Munchi podés gestionar los alimentos
            de tu hogar, controlar sus fechas de
            vencimiento y reducir el desperdicio
            de comida.
          </p>

          <div className="home-hero-actions">
            <Link
              to="/registro"
              className="home-btn"
            >
              Empezar ahora
            </Link>

            <a
              href="#beneficios"
              className="home-btn-secondary"
            >
              Conocer más
            </a>
          </div>
        </div>

        <div className="home-hero-visual">
          <div className="home-fridge">
            <div className="home-fridge-top">
              <span>❄️</span>
            </div>

            <div className="home-fridge-bottom">
              <span>🍓</span>
              <span>🥑</span>
              <span>🥛</span>
              <span>🥕</span>
              <span>🍎</span>
              <span>🥦</span>
            </div>

            <strong>Munchi</strong>
          </div>
        </div>
      </section>

      <section
        className="home-beneficios"
        id="beneficios"
      >
        <h2>¿Qué podés hacer con Munchi?</h2>

        <p className="home-section-subtitle">
          Todo lo que necesitás para organizar
          tus alimentos en un solo lugar.
        </p>

        <div className="home-cards">

          <article className="home-card">
            <span className="home-card-icon">🥑</span>

            <h3>Organizá tus alimentos</h3>

            <p>
              Registrá los alimentos de tu hogar,
              sus cantidades y categorías.
            </p>
          </article>

          <article className="home-card">
            <span className="home-card-icon">📅</span>

            <h3>Controlá los vencimientos</h3>

            <p>
              Identificá qué alimentos están por
              vencer y cuáles ya vencieron.
            </p>
          </article>

          <article className="home-card">
            <span className="home-card-icon">🌱</span>

            <h3>Reducí el desperdicio</h3>

            <p>
              Aprovechá mejor tus alimentos y
              evitá compras innecesarias.
            </p>
          </article>

        </div>
      </section>

      <section className="home-como-funciona">
        <h2>¿Cómo funciona?</h2>

        <div className="home-pasos">

          <article>
            <span>1</span>
            <h3>Creá tu cuenta</h3>
            <p>Registrate gratis en Munchi.</p>
          </article>

          <article>
            <span>2</span>
            <h3>Agregá tus alimentos</h3>
            <p>
              Registrá lo que tenés en tu heladera
              o alacena.
            </p>
          </article>

          <article>
            <span>3</span>
            <h3>Organizate fácilmente</h3>
            <p>
              Consultá cantidades, categorías
              y vencimientos.
            </p>
          </article>

        </div>
      </section>

      <section className="home-cta">
        <h2>¡Empezá a organizarte hoy!</h2>

        <p>
          Una forma más simple de cuidar tus
          alimentos y tu economía.
        </p>

        <Link
          to="/registro"
          className="home-btn"
        >
          Crear mi cuenta
        </Link>
      </section>

      <footer className="home-footer">
        <h2>Munchi</h2>

        <p>Tu heladera, siempre organizada.</p>

        <p>
          © {new Date().getFullYear()} Munchi.
          Todos los derechos reservados.
        </p>
      </footer>

    </main>
  );
}

export default Home;
