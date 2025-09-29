import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import ClientTable from "./components/ClientTable";
import ClientForm from "./components/ClientForm";

export default function App() {

  // Estados de la aplicación
  const [clients, setClients] = useState([]);
  const [search, setSearch] = useState("");
  const [filterEstado, setFilterEstado] = useState("Todos");
  const [editingClient, setEditingClient] = useState(null);

  //  Carga clientes iniciales desde /clientes.json
  useEffect(() => {
    fetch("/clientes.json")
      .then((r) => r.json())
      .then((data) => setClients(data))
      .catch((err) => console.error("Error al cargar clientes:", err));
  }, []);

  function addClient(client) {
    const nuevo = { ...client, id: Date.now() };
    setClients((prev) => [nuevo, ...prev]);
  }

  function updateClient(updated) {
    setClients((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
    setEditingClient(null);
  }

  function deleteClient(id) {
    setClients((prev) => prev.filter((c) => c.id !== id));
    if (editingClient && editingClient.id === id) setEditingClient(null);
  }

  function startEdit(client) {
    setEditingClient(client);
  }

  // filtrado por nombre y estado
  const filteredClients = clients.filter((c) => {
    const matchesName = c.nombre.toLowerCase().includes(search.toLowerCase());
    const matchesEstado =
      filterEstado === "Todos" ? true : c.estado === filterEstado;
    return matchesName && matchesEstado;
  });

  return (
    <div className="d-flex flex-column vh-100">
      <Header />

      <main className="flex-grow-1 p-4">
        <h2>Gestión de Clientes</h2>

        {/* Controles de búsqueda */}
        <div className="row mb-4">
          <div className="col-md-6">
            <input
              className="form-control"
              placeholder="Buscar por nombre..."
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="col-md-3">
            <select
              className="form-select"
              onChange={(e) => setFilterEstado(e.target.value)}
            >
              <option value="Todos">Todos</option>
              <option value="Activo">Activo</option>
              <option value="Inactivo">Inactivo</option>
            </select>
          </div>
        </div>

        <div className="row">
          <div className="col-lg-8 mb-4">
            <ClientTable
              clients={filteredClients}
              onDelete={deleteClient}
              onEdit={startEdit}
              pageSize={6}
            />
          </div>

          <div className="col-lg-4">
            <ClientForm
              key={editingClient ? editingClient.id : "new"}
              onAdd={addClient}
              onUpdate={updateClient}
              editingClient={editingClient}
              onCancel={() => setEditingClient(null)}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
