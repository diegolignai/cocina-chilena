function PlatoCard({ plato }) {
  return (
    <article>
      <img
        src={plato.strMealThumb}
        alt={plato.strMeal}
        width="200"
      />

      <h3>{plato.strMeal}</h3>

      <p>Precio: ${plato.precio}</p>

      <p>
        Estado: {plato.disponible ? "Disponible" : "No disponible"}
      </p>
    </article>
  );
}

export default PlatoCard;