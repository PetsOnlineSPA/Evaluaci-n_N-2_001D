import { useState } from "react";
import { servicios } from "../data/data";
import { useApp } from "../context/AppContext";

export default function Servicios() {
  const { add } = useApp();
  const [filtro, setFiltro] = useState("Todos");

  const tipos = ["Todos", ...new Set(servicios.map((s) => s.tipo))];

  const serviciosFiltrados =
    filtro === "Todos"
      ? servicios
      : servicios.filter((s) => s.tipo === filtro);

  return (
    <div>
      <h2>Servicios Veterinarios 🐾</h2>

      <div className="my-3">
        <label className="me-2 fw-bold">Filtrar por tipo:</label>
        <select
          className="form-select w-auto d-inline"
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
        >
          {tipos.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>

      <div className="row">
        {serviciosFiltrados.map((srv) => (
          <div key={srv.id} className="col-md-4 mb-3">
            <div className="card">
              <div className="card-body text-center">
                <h5>{srv.nombre}</h5>
                <p className="text-muted">{srv.tipo}</p>
                <p>${srv.precio}</p>
                <button className="btn btn-primary" onClick={add}>
                  Añadir al contador
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
