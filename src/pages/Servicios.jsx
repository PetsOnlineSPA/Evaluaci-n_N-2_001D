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
          <div key={srv.id} className="col-12 col-sm-6 col-md-4 col-lg-3 mb-3">
            <div className="card h-100 shadow-sm">
              <div className="card-body text-center">
                <img
                  src={srv.imageUrl}
                  alt={srv.nombre}
                  className="img-fluid rounded mb-2"
                  style={{ height: "180px", objectFit: "cover" }}
                />
                <h5>{srv.nombre}</h5>
                <p className="text-muted">{srv.tipo}</p>
                <p>${srv.precio}</p>
                <button className="btn btn-primary">Reservar</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
