import { useState } from "react";

function PlatoCard({
  plato,
  editarPrecio,
  cambiarDisponibilidad,
  eliminarPlato,
}) {
  const [editando, setEditando] = useState(false);
  const [precio, setPrecio] = useState(plato.precio);

  const guardarPrecio = () => {
    editarPrecio(plato.idMeal, precio);
    setEditando(false);
  };

  return (
    <article>
      {plato.strMealThumb && (
        <img
          src={plato.strMealThumb}
          alt={plato.strMeal}
          width="200"
        />
      )}

      <h3>{plato.strMeal}</h3>

      {editando ? (
        <>
          <input
            type="number"
            value={precio}
            onChange={(e) => setPrecio(e.target.value)}
          />

          <button onClick={guardarPrecio}>
            Guardar
          </button>
        </>
      ) : (
        <>
          <p>Precio: ${plato.precio}</p>

          <button onClick={() => setEditando(true)}>
            Editar precio
          </button>
        </>
      )}

      <p>
        Estado: {plato.disponible ? "Disponible" : "No disponible"}
      </p>

      <button
        onClick={() => cambiarDisponibilidad(plato.idMeal)}
      >
        {plato.disponible
          ? "Marcar no disponible"
          : "Marcar disponible"}
      </button>

      <button
        onClick={() => eliminarPlato(plato.idMeal)}
      >
        Eliminar
      </button>
    </article>
  );
}

export default PlatoCard;