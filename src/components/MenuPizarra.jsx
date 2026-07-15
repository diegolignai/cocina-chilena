import PlatoCard from "./PlatoCard";

function MenuPizarra({
  menu,
  editarPrecio,
  cambiarDisponibilidad,
  eliminarPlato,
}) {
  return (
    <section>
      {menu.map((plato) => (
        <PlatoCard
          key={plato.idMeal}
          plato={plato}
          editarPrecio={editarPrecio}
          cambiarDisponibilidad={cambiarDisponibilidad}
          eliminarPlato={eliminarPlato}
        />
      ))}
    </section>
  );
}

export default MenuPizarra;