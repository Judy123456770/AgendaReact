import { useState } from "react";

function AgregarContacto({ agregarContacto }) {
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [correo, setCorreo] = useState("");

  const manejarEnvio = (e) => {
    e.preventDefault();

    if (!nombre || !telefono || !correo) {
      alert("Completa todos los campos");
      return;
    }

    const nuevoContacto = {
      id: Date.now(),
      nombre,
      telefono,
      correo,
    };

    agregarContacto(nuevoContacto);

    setNombre("");
    setTelefono("");
    setCorreo("");
  };

  return (
    <div className="formulario">
      <h2>Agregar Contacto</h2>

      <form onSubmit={manejarEnvio}>
        <input
          type="text"
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />

        <input
          type="text"
          placeholder="Teléfono"
          value={telefono}
          onChange={(e) => setTelefono(e.target.value)}
        />

        <input
          type="email"
          placeholder="Correo"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
        />

        <button type="submit">
          Agregar
        </button>
      </form>
    </div>
  );
}

export default AgregarContacto;