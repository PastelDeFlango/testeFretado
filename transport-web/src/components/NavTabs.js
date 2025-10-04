import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function NavTabs() {
  const location = useLocation();
  return (
    <div style={styles.nav}>
      <Link to="/" style={location.pathname === "/" ? styles.active : styles.link}>Rotas</Link>
      <Link to="/horarios" style={location.pathname === "/horarios" ? styles.active : styles.link}>Horários</Link>
      <Link to="/alertas" style={location.pathname === "/alertas" ? styles.active : styles.link}>Alertas</Link>
    </div>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-around",
    padding: "12px",
    backgroundColor: "#f0f0f0"
  },
  link: {
    textDecoration: "none",
    color: "#333",
    fontWeight: "500"
  },
  active: {
    textDecoration: "none",
    color: "#007BFF",
    fontWeight: "700"
  }
};