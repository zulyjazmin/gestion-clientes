import React, { useEffect, useState } from "react";

/* validaciones simples */
function validateRUTFormat(rut) {
  return /^\d{7,8}-[0-9kK]$/.test(rut);
}
function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/*
 ClientForm:
  - Si recibe editingClient, llena los campos para editar.
  - onAdd: callback para crear.
  - onUpdate: callback para actualizar (recibe objeto con id).
*/
export default function ClientForm({ onAdd, onUpdate, editingClient, onCancel }) {
  const [nombre, setNombre] = useState("");
  const [rut, setRut] = useState("");
  const [email, setEmail] = useState("");
  const [estado, setEstado] = useState("Activo");
  const [errors, setErrors] = useState({});

  // cuando editingClient cambia, precarga el formulario
  useEffect(() => {
    if (editingClient) {
      setNombre(editingClient.nombre || "");
      setRut(editingClient.rut || "");
      setEmail(editingClient.email || "");
      setEstado(editingClient.estado || "Activo");
      setErrors({});
    } else {
      // limpiar si no hay editing
      setNombre("");
      setRut("");
      setEmail("");
      setEstado("Activo");
      setErrors({});
    }
  }, [editingClient]);

  function handleSubmit(e) {
    e.preventDefault();
    const newErrors = {};
    if (!nombre.trim()) newErrors.nombre = "El nombre es obligatorio";
    if (!validateRUTFormat(rut)) newErrors.rut = "RUT inválido (ej: 12345678-9)";
    if (!validateEmail(email)) newErrors.email = "Email inválido";
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const data = { nombre: nombre.trim(), rut: rut.trim(), email: email.trim(), estado };
    if (editingClient) {
      onUpdate({ ...data, id: editingClient.id });
    } else {
      onAdd(data);
    }
    // limpiar solo si agregué (si edité, la prop editingClient controla)
    if (!editingClient) {
      setNombre("");
      setRut("");
      setEmail("");
      setEstado("Activo");
      setErrors({});
    }
  }

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h5 className="card-title">{editingClient ? "Editar cliente" : "Agregar cliente"}</h5>

        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-2">
            <label className="form-label">Nombre</label>
            <input className={`form-control ${errors.nombre ? "is-invalid" : ""}`} value={nombre} onChange={(e) => setNombre(e.target.value)} />
            {errors.nombre && <div className="invalid-feedback">{errors.nombre}</div>}
          </div>

          <div className="mb-2">
            <label className="form-label">RUT</label>
            <input className={`form-control ${errors.rut ? "is-invalid" : ""}`} value={rut} onChange={(e) => setRut(e.target.value)} placeholder="12345678-9" />
            {errors.rut && <div className="invalid-feedback">{errors.rut}</div>}
          </div>

          <div className="mb-2">
            <label className="form-label">Email</label>
            <input className={`form-control ${errors.email ? "is-invalid" : ""}`} value={email} onChange={(e) => setEmail(e.target.value)} />
            {errors.email && <div className="invalid-feedback">{errors.email}</div>}
          </div>

          <div className="mb-3">
            <label className="form-label">Estado</label>
            <select className="form-select" value={estado} onChange={(e) => setEstado(e.target.value)}>
              <option>Activo</option>
              <option>Inactivo</option>
            </select>
          </div>

          <div className="d-flex gap-2">
            <button className="btn btn-primary w-100" type="submit">{editingClient ? "Guardar cambios" : "Guardar cliente"}</button>
            {editingClient ? (
              <button type="button" className="btn btn-outline-secondary" onClick={onCancel}>Cancelar</button>
            ) : null}
          </div>
        </form>
      </div>
    </div>
  );
}
