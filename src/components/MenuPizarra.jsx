import PlatoCard from "./PlatoCard";

function MenuPizarra({
  menu,
  editarPrecio,
  cambiarDisponibilidad,
  eliminarPlato,
}) {
  return (
    <section className="menu">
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