import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import FiltroGalpon from "../componentes/FiltroGalpon.jsx";
import Mensaje from "../componentes/Mensaje.jsx";
import ResumenMortalidad from "../componentes/ResumenMortalidad.jsx";
import TablaRegistros from "../componentes/TablaRegistros.jsx";

/** Pantalla de reportes: filtro por galpon, tabla de registros y totales. */
function PaginaReportes({ registros, onEliminar }) {
  // El galpon filtrado se guarda en la direccion (?galpon=3)
  const [parametros, setParametros] = useSearchParams();
  const galponFiltro = parametros.get("galpon") || "";
  const [mensaje, setMensaje] = useState("");

  /** Cambia el filtro: sin valor muestra todos los galpones. */
  function cambiarFiltro(valor) {
    setParametros(valor === "" ? {} : { galpon: valor });
  }

  /** Elimina un registro y avisa al usuario. */
  function eliminar(id) {
    onEliminar(id);
    setMensaje("Registro eliminado");
  }

  // Aplica el filtro y ordena del mas reciente al mas antiguo
  const filtrados = registros
    .filter((r) => galponFiltro === "" || r.galpon === Number(galponFiltro))
    .sort((a, b) => b.fecha.localeCompare(a.fecha) || b.id - a.id);

  return (
    <section>
      <h1>Reportes</h1>
      <Mensaje texto={mensaje} tipo="exito" />
      <FiltroGalpon valor={galponFiltro} onCambiar={cambiarFiltro} />
      <ResumenMortalidad registros={filtrados} />
      <TablaRegistros registros={filtrados} onEliminar={eliminar} />
    </section>
  );
}

export default PaginaReportes;
