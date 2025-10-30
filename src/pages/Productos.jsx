import { useState } from "react";
import { productos } from "../data/data";
import { useApp } from "../context/AppContext";

export default function Productos() {
  const { add } = useApp();
  const [filtro, setFiltro] = useState("Todos");

  const categorias = ["Todos", ...new Set(productos.map((p) => p.categoria))];

  const productosFiltrados =
    filtro === "Todos"
      ? productos
      : productos.filter((p) => p.categoria === filtro);

  return (
    <div>
      <h2>Productos disponibles 🛍️</h2>

      <div className="my-3">
        <label className="me-2 fw-bold">Filtrar por categoría:</label>
        <select
          className="form-select w-auto d-inline"
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
        >
          {categorias.map((cat) => (
            <option key={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div className="row">
        {productosFiltrados.map((prod) => (
          <div key={prod.id} className="col-12 col-sm-6 col-md-4 col-lg-3 mb-3">
            <div className="card h-100 shadow-sm">
              <div className="card-body text-center">
              <img
            src={prod.imageUrl}
            alt={prod.nombre}
            className="img-fluid rounded mb-2"
    style={{ height: "180px", objectFit: "cover" }}
  />
  <h5>{prod.nombre}</h5>
  <p className="text-muted">{prod.categoria}</p>
  <p>${prod.precio}</p>
  <button className="btn btn-success" onClick={add}>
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
