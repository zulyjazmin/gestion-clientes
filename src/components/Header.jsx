import React from "react";
import logo from "../assets/logo.png";

//Barra de navegación superior con logo y menú colapsable (Bootstrap).

export default function Header() {
  return (
    <nav className="navbar navbar-expand-md navbar-dark bg-primary px-3">
      <div className="container-fluid">
        {/* Logo + nombre */}
        <a className="navbar-brand d-flex align-items-center" href="#">
          <img
            src={logo}
            alt="Logo"
            className="brand-logo me-2"
          />
          <span className="brand-text">Servicios informáticos</span>
        </a>

        {/* Botón hamburguesa */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarMenu"
          aria-controls="navbarMenu"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menú colapsable */}
        <div className="collapse navbar-collapse bg-primary" id="navbarMenu">
          <ul className="navbar-nav ms-auto mb-2 mb-md-0">
            <li className="nav-item">
              <a className="nav-link active" href="#">
                Clientes
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">
                Ventas
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">
                Productos
              </a>
            </li>
          </ul>

          <button className="btn btn-outline-light ms-md-3 logout-btn">
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
