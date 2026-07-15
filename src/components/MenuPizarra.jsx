import PlatoCard from "./PlatoCard";

function MenuPizarra({ menu }) {
  return (
    <section>
      {menu.map((plato) => (
        <PlatoCard
          key={plato.idMeal}
          plato={plato}
        />
      ))}
    </section>
  );
}

export default MenuPizarra;