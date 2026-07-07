import { useState } from "react";
import AgregarContacto from "./components/AgregarContacto";
import ListaContactos from "./components/ListaContactos";
import "./App.css";

function App() {
  const [contactos, setContactos] = useState([]);

  const agregarContacto = (contacto) => {
    setContactos([...contactos, contacto]);
  };

  const eliminarContacto = (id) => {
    const contactosActualizados = contactos.filter(
      (contacto) => contacto.id !== id
    );

    setContactos(contactosActualizados);
  };

  return (
    <div className="app">
      <h1>📒 Agenda de Contactos</h1>

      <AgregarContacto agregarContacto={agregarContacto} />

      <ListaContactos
        contactos={contactos}
        eliminarContacto={eliminarContacto}
      />
    </div>
  );
}

export default App;