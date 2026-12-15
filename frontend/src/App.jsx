
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import {
  AuthProvider,
  useAuth
} from "./context/AuthContext";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Registro from "./pages/Registro";
import AdminUsuarios from "./pages/AdminUsuarios";
import Dashboard from "./Dashboard";

import "./App.css";

function RutaProtegida({ children }) {
  const { estaAutenticado } = useAuth();

  return estaAutenticado
    ? children
    : <Navigate to="/" replace />;
}

function RutaAdmin({ children }) {
  const { estaAutenticado, usuario } = useAuth();

  if (!estaAutenticado) {
    return <Navigate to="/" replace />;
  }

  if (usuario?.rol !== "admin") {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

function Rutas() {
  const { estaAutenticado, usuario } = useAuth();

  const destino = usuario?.rol === "admin"
    ? "/admin"
    : "/dashboard";

  return (
    <Routes>

      <Route
        path="/"
        element={
          estaAutenticado
            ? <Navigate to={destino} replace />
            : <Home />
        }
      />

      <Route
        path="/login"
        element={
          estaAutenticado
            ? <Navigate to={destino} replace />
            : <Login />
        }
      />

      <Route
        path="/registro"
        element={
          estaAutenticado
            ? <Navigate to={destino} replace />
            : <Registro />
        }
      />

      <Route
        path="/dashboard"
        element={
          <RutaProtegida>
            <Dashboard />
          </RutaProtegida>
        }
      />

      <Route
        path="/admin"
        element={
          <RutaAdmin>
            <AdminUsuarios />
          </RutaAdmin>
        }
      />

      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />

    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Rutas />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
