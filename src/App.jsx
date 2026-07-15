import { useEffect, useState } from "react";
import "./App.css";
import NavBar from "./components/NavBar";
import MenuPizarra from "./components/MenuPizarra";
import FormularioPlato from "./components/FormularioPlato";
import { obtenerPlatos } from "./services/api";

function App() {
  const [menu, setMenu] = useState(() => {
    try {
      const menuGuardado = localStorage.getItem(
        "cocina_chilena_menu"
      );

      return menuGuardado
        ? JSON.parse(menuGuardado)
        : [];
    } catch (error) {
      console.error(
        "Error cargando persistencia:",
        error
      );

      return [];
    }
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const cargarPlatos = async () => {
    try {
      setLoading(true);
      setError("");

      const platos = await obtenerPlatos();

      setMenu(platos);

    } catch (error) {
      setError("Error al cargar los platos.");

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (menu.length === 0) {
      cargarPlatos();
    } else {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "cocina_chilena_menu",
      JSON.stringify(menu)
    );
  }, [menu]);


  const agregarPlato = (nombre, precio) => {
    const nuevoPlato = {
      idMeal: Date.now().toString(),
      strMeal: nombre,
      strMealThumb: "",
      precio: Number(precio),
      disponible: true,
    };

    setMenu([...menu, nuevoPlato]);
  };


  const cambiarDisponibilidad = (id) => {
    const nuevoMenu = menu.map((plato) => {

      if (plato.idMeal === id) {
        return {
          ...plato,
          disponible: !plato.disponible,
        };
      }

      return plato;
    });

    setMenu(nuevoMenu);
  };


  const editarPrecio = (id, nuevoPrecio) => {
    const precioNumero = Number(nuevoPrecio);

    if (
      nuevoPrecio === "" ||
      Number.isNaN(precioNumero) ||
      precioNumero < 0
    ) {
      alert("Ingrese un precio válido.");
      return;
    }

    const nuevoMenu = menu.map((plato) => {

      if (plato.idMeal === id) {
        return {
          ...plato,
          precio: precioNumero,
        };
      }

      return plato;
    });

    setMenu(nuevoMenu);
  };


  const eliminarPlato = (id) => {
    const nuevoMenu = menu.filter(
      (plato) => plato.idMeal !== id
    );

    setMenu(nuevoMenu);
  };


  return (
    <>
      <NavBar />

      {loading && (
        <p>Cargando platos...</p>
      )}

      {error && (
        <div>
          <p>{error}</p>

          <button onClick={cargarPlatos}>
            Reintentar
          </button>
        </div>
      )}

      {!loading && !error && (
        <>
          <FormularioPlato
            agregarPlato={agregarPlato}
          />

          <MenuPizarra
            menu={menu}
            editarPrecio={editarPrecio}
            cambiarDisponibilidad={cambiarDisponibilidad}
            eliminarPlato={eliminarPlato}
          />
        </>
      )}
    </>
  );
}

export default App;