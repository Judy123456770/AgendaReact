function ListaContactos({ contactos, eliminarContacto }) {
  return (
    <div className="lista-contactos">
      <h2>Lista de Contactos</h2>

      {contactos.length === 0 ? (
        <p>No hay contactos registrados</p>
      ) : (
        contactos.map((contacto) => (
          <div className="contacto" key={contacto.id}>
            <h3>{contacto.nombre}</h3>
            <p>📞 {contacto.telefono}</p>
            <p>✉️ {contacto.correo}</p>

            <button onClick={() => eliminarContacto(contacto.id)}>
              Eliminar
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default ListaContactos;