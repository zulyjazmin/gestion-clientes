import React, { useState, useEffect } from "react";

/*
 ClientTable:
  - recibe clients (ya filtrados por App)
  - soporta onEdit(id) y onDelete(id)
  - paginación simple (pageSize prop)
*/
export default function ClientTable({ clients, onDelete, onEdit, pageSize = 5 }) {
  const [page, setPage] = useState(1);

  // si la lista cambia y la página actual queda fuera, volver a la 1
  useEffect(() => {
    const totalPages = Math.max(1, Math.ceil(clients.length / pageSize));
    if (page > totalPages) setPage(1);
  }, [clients, pageSize, page]);

  const totalPages = Math.max(1, Math.ceil(clients.length / pageSize));
  const start = (page - 1) * pageSize;
  const visible = clients.slice(start, start + pageSize);

  function confirmDelete(id, nombre) {
    if (window.confirm(`¿Eliminar a "${nombre}"? Esta acción no se puede deshacer.`)) {
      onDelete(id);
    }
  }

  return (
    <div className="shadow-sm bg-white p-2 rounded">
      <div className="table-responsive">
        <table className="table table-striped align-middle mb-0">
          <thead className="table-light">
            <tr>
              <th>Nombre</th>
              <th>RUT</th>
              <th>Email</th>
              <th>Estado</th>
              <th style={{ width: "120px" }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {visible.length === 0 ? (
              <tr><td colSpan="5" className="text-center py-4">No hay clientes en esta página.</td></tr>
            ) : (
              visible.map((c) => (
                <tr key={c.id}>
                  <td>{c.nombre}</td>
                  <td>{c.rut}</td>
                  <td>{c.email}</td>
                  <td>{c.estado}</td>
                  <td>
                    <div className="d-flex gap-2">
                      <button className="btn btn-sm btn-outline-primary" onClick={() => onEdit(c)}>Editar</button>
                      <button className="btn btn-sm btn-danger" onClick={() => confirmDelete(c.id, c.nombre)}>Eliminar</button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Paginación */}
      <div className="d-flex justify-content-between align-items-center mt-3">
        <small className="text-muted">Mostrando {clients.length} cliente(s) — página {page} de {totalPages}</small>

        <nav>
          <ul className="pagination mb-0">
            <li className={`page-item ${page === 1 ? "disabled" : ""}`}>
              <button className="page-link" onClick={() => setPage((p) => Math.max(1, p - 1))}>Anterior</button>
            </li>

            {/* mostrar algunos números de página — simple */}
            {Array.from({ length: totalPages }).map((_, i) => {
              const pageNum = i + 1;
              return (
                <li key={pageNum} className={`page-item ${page === pageNum ? "active" : ""}`}>
                  <button className="page-link" onClick={() => setPage(pageNum)}>{pageNum}</button>
                </li>
              );
            })}

            <li className={`page-item ${page === totalPages ? "disabled" : ""}`}>
              <button className="page-link" onClick={() => setPage((p) => Math.min(totalPages, p + 1))}>Siguiente</button>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
}
