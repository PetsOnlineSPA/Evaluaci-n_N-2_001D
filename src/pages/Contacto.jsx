import { useState } from "react";

export default function Contacto() {
  const [form, setForm] = useState({
    nombre: "",
    email: "",
    mensaje: "",
  });
  const [errores, setErrores] = useState({});
  const [enviado, setEnviado] = useState(false);

  const validar = () => {
    const nuevosErrores = {};

    if (!form.nombre.trim()) {
      nuevosErrores.nombre = "El nombre es obligatorio.";
    }

    if (!form.email.trim()) {
      nuevosErrores.email = "El correo es obligatorio.";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      nuevosErrores.email = "El formato del correo no es válido.";
    }

    if (!form.mensaje.trim()) {
      nuevosErrores.mensaje = "El mensaje no puede estar vacío.";
    }

    return nuevosErrores;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const erroresValidados = validar();

    if (Object.keys(erroresValidados).length === 0) {
      setEnviado(true);
      setErrores({});
      setForm({ nombre: "", email: "", mensaje: "" });
    } else {
      setErrores(erroresValidados);
      setEnviado(false);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="container">
      <h2>Contacto 📨</h2>
      <p>Completa el formulario para contactarnos o agendar una cita veterinaria.</p>

      <form onSubmit={handleSubmit} className="mt-4">
        <div className="mb-3">
          <label className="form-label">Nombre:</label>
          <input
            type="text"
            name="nombre"
            className="form-control"
            value={form.nombre}
            onChange={handleChange}
          />
          {errores.nombre && (
            <div className="text-danger small">{errores.nombre}</div>
          )}
        </div>

        <div className="mb-3">
          <label className="form-label">Correo electrónico:</label>
          <input
            type="email"
            name="email"
            className="form-control"
            value={form.email}
            onChange={handleChange}
          />
          {errores.email && (
            <div className="text-danger small">{errores.email}</div>
          )}
        </div>

        <div className="mb-3">
          <label className="form-label">Mensaje:</label>
          <textarea
            name="mensaje"
            rows="4"
            className="form-control"
            value={form.mensaje}
            onChange={handleChange}
          />
          {errores.mensaje && (
            <div className="text-danger small">{errores.mensaje}</div>
          )}
        </div>

        <button type="submit" className="btn btn-dark">
          Enviar
        </button>
      </form>

      {enviado && (
        <div className="alert alert-success mt-4" role="alert">
          ✅ Mensaje enviado correctamente. ¡Gracias por contactarnos!
        </div>
      )}
    </div>
  );
}
