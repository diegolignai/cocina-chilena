import { useState } from "react";

function FormularioPlato({ agregarPlato }) {
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");

  const manejarSubmit = (e) => {
    e.preventDefault();

    if (nombre.trim() === "" || precio.trim() === "") {
      alert("Complete todos los campos.");
      return;
    }

    agregarPlato(nombre, Number(precio));

    setNombre("");
    setPrecio("");
  };

  return (
    <form onSubmit={manejarSubmit}>
      <input
        type="text"
        placeholder="Nombre del plato"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />

      <input
        type="number"
        placeholder="Precio"
        value={precio}
        onChange={(e) => setPrecio(e.target.value)}
      />

      <button type="submit">
        Agregar
      </button>
    </form>
  );
}

export default FormularioPlato;