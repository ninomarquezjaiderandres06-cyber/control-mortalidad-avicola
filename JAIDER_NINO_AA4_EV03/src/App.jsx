import { useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import Navbar from "./componentes/Navbar.jsx";
import PaginaInicio from "./paginas/PaginaInicio.jsx";
import PaginaGalpones from "./paginas/PaginaGalpones.jsx";
import PaginaRegistro from "./paginas/PaginaRegistro.jsx";
import PaginaReportes from "./paginas/PaginaReportes.jsx";
import { CLAVE_ALMACENAMIENTO, DATOS_INICIALES } from "./constantes.js";

/**
 * Lee los registros guardados en el navegador (localStorage).
 * Si no hay nada guardado, usa los datos de ejemplo.
 */
function cargarRegistros() {
  try {
    const guardado = localStorage.getItem(CLAVE_ALMACENAMIENTO);
    return guardado ? JSON.parse(guardado) : DATOS_INICIALES;
  } catch (error) {
    return DATOS_INICIALES;
  }
}

/**
 * Componente raiz. Guarda la lista de registros (estado compartido)
 * y define las rutas de la aplicacion.
 */
function App() {
  // Estado: lista de registros. La funcion inicial se ejecuta una sola vez.
  const [registros, setRegistros] = useState(cargarRegistros);

  // Cada vez que cambia la lista, se guarda en el navegador.
  useEffect(() => {
    localStorage.setItem(CLAVE_ALMACENAMIENTO, JSON.stringify(registros));
  }, [registros]);

  /** Agrega un registro nuevo (sin id) o actualiza uno existente (con id). */
  function guardarRegistro(registro) {
    setRegistros((anteriores) => {
      if (registro.id) {
        return anteriores.map((r) => (r.id === registro.id ? registro : r));
      }
      const siguienteId = anteriores.reduce((mayor, r) => Math.max(mayor, r.id), 0) + 1;
      return [...anteriores, { ...registro, id: siguienteId }];
    });
  }

  /** Elimina el registro con el id indicado. */
  function eliminarRegistro(id) {
    setRegistros((anteriores) => anteriores.filter((r) => r.id !== id));
  }

  return (
    <>
      <Navbar />
      <main className="contenedor">
        <Routes>
          <Route path="/" element={<PaginaInicio registros={registros} />} />
          <Route path="/galpones" element={<PaginaGalpones registros={registros} />} />
          <Route
            path="/registro"
            element={<PaginaRegistro registros={registros} onGuardar={guardarRegistro} />}
          />
          <Route
            path="/registro/:id"
            element={<PaginaRegistro registros={registros} onGuardar={guardarRegistro} />}
          />
          <Route
            path="/reportes"
            element={<PaginaReportes registros={registros} onEliminar={eliminarRegistro} />}
          />
        </Routes>
      </main>
    </>
  );
}

export default App;
