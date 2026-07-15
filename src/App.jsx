import { useEffect, useState } from "react";
import "./App.css";
import NavBar from "./components/NavBar";
import MenuPizarra from "./components/MenuPizarra";
import { obtenerPlatos } from "./services/api";

function App() {
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const cargarPlatos = async () => {
    try {
      setLoading(true);
      setError("");

      const platos = await obtenerPlatos();
      setMenu(platos);
    } catch (err) {
      setError("Error al cargar los platos.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarPlatos();
  }, []);

  return (
    <>
      <NavBar />

      {loading && <p>Cargando platos...</p>}

      {error && (
        <div>
          <p>{error}</p>
          <button onClick={cargarPlatos}>Reintentar</button>
        </div>
      )}

      {!loading && !error && (
        <MenuPizarra menu={menu} />
      )}
    </>
  );
}

export default App;