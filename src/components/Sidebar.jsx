import React from "react";

/*
 Sidebar: menu principal + controles de búsqueda y filtro.
 Recibe setSearch y setFilterEstado desde App para comunicar el filtro.
*/
export default function Sidebar({ setSearch, setFilterEstado }) {
  return (
    <div>
      <h6 className="mb-3">Menú</h6>
      <ul className="nav flex-column mb-3">
        <li className="nav-item"><span className="nav-link">Clientes</span></li>
        <li className="nav-item"><span className="nav-link">Ventas</span></li>
        <li className="nav-item"><span className="nav-link">Productos</span></li>
      </ul>

      <div>
        <label className="form-label">Buscar por nombre</label>
        <input className="form-control mb-2" placeholder="Ej: Alpha" onChange={(e) => setSearch(e.target.value)} />

        <label className="form-label">Estado</label>
        <select className="form-select" onChange={(e) => setFilterEstado(e.target.value)}>
          <option value="Todos">Todos</option>
          <option value="Activo">Activo</option>
          <option value="Inactivo">Inactivo</option>
        </select>
      </div>
    </div>
  );
}
