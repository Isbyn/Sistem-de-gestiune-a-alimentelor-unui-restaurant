import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../auth/AuthContext.jsx";

function temaInitiala() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export default function Layout() {
  const [tema, setTema] = useState(temaInitiala);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleTema() {
    const noua = tema === "dark" ? "light" : "dark";
    setTema(noua);
    document.documentElement.dataset.theme = noua;
  }

  function handleLogout() {
    logout();
    navigate("/login");
  }

  const linkStyle = {
    color: "white",
    textDecoration: "none",
    margin: "0 10px",
    padding: "5px 10px",
    borderRadius: "5px",
  };

  const navStyle = ({ isActive }) => ({
    ...linkStyle,
    backgroundColor: isActive ? "rgba(255,255,255,0.2)" : "transparent",
  });

  const logoutBtnStyle = {
    background: "transparent",
    border: "1px solid rgba(255, 255, 255, 0.6)",
    color: "white",
    borderRadius: "8px",
    padding: "5px 12px",
    font: "inherit",
    cursor: "pointer",
    marginLeft: "8px",
  };

  return (
    <>
      <header className="app-header">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px" }}>
          <div>
            <h1>Gestiune Alimente</h1>
          </div>

          <nav data-testid="nav" style={{ display: "flex", alignItems: "center", flexWrap: "wrap" }}>
            {user && (
              <NavLink to="/" end style={navStyle}>
                Lista Alimente
              </NavLink>
            )}
            <NavLink to="/despre" style={navStyle}>
              Despre
            </NavLink>
            <NavLink to="/joc" style={navStyle}>
              Chop &amp; Cook
            </NavLink>

            {user ? (
              <>
                <span style={{ color: "white", fontWeight: "600", margin: "0 8px" }}>
                  {user.nume}
                </span>
                <button
                  type="button"
                  onClick={handleLogout}
                  style={logoutBtnStyle}
                  data-testid="logout"
                >
                  Ieșire
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login" style={navStyle}>
                  Autentificare
                </NavLink>
                <NavLink to="/register" style={navStyle}>
                  Cont nou
                </NavLink>
              </>
            )}
          </nav>
        </div>

        <button className="theme-toggle" onClick={handleTema} aria-pressed={tema === "dark"}>
          {tema === "dark" ? "Mod luminos" : "Mod întunecat"}
        </button>
      </header>

      <main className="container">
        <Outlet />
      </main>
    </>
  );
}