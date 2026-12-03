import { MAX_GALPONES } from "../constantes.js";

/**
 * Lista desplegable para filtrar por galpon.
 * Props: valor (galpon elegido o "") y onCambiar (funcion que recibe el nuevo valor).
 */
function FiltroGalpon({ valor, onCambiar }) {
  // Crea la lista [1, 2, ..., MAX_GALPONES]
  const galpones = Array.from({ length: MAX_GALPONES }, (_, i) => i + 1);

  return (
    <div className="filtro">
      <label htmlFor="filtroGalpon">Filtrar por galpón: </label>
      {/* Evento onChange: se dispara al elegir otra opcion */}
      <select id="filtroGalpon" value={valor} onChange={(e) => onCambiar(e.target.value)}>
        <option value="">Todos</option>
        {galpones.map((numero) => (
          <option key={numero} value={numero}>{numero}</option>
        ))}
      </select>
    </div>
  );
}

export default FiltroGalpon;
