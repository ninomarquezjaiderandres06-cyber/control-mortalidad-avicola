import { Link } from "react-router-dom";
import ResumenMortalidad from "../componentes/ResumenMortalidad.jsx";

/** Pantalla de bienvenida con el resumen general de la mortalidad. */
function PaginaInicio({ registros }) {
  return (
    <section>
      <h1>Control de mortalidad avícola</h1>
      <p>Registra cuántos pollos mueren cada día en cada galpón y consulta los reportes.</p>
      <ResumenMortalidad registros={registros} />
      <Link className="boton" to="/registro">+ Nuevo registro</Link>
    </section>
  );
}

export default PaginaInicio;
