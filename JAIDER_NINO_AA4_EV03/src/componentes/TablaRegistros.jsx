import FilaRegistro from "./FilaRegistro.jsx";

/**
 * Tabla con la lista de registros de mortalidad.
 * Props: registros y onEliminar.
 */
function TablaRegistros({ registros, onEliminar }) {
  if (registros.length === 0) {
    return <p>No hay registros para mostrar.</p>;
  }

  return (
    <table className="tabla">
      <thead>
        <tr>
          <th>ID</th>
          <th>Galpón</th>
          <th>Fecha</th>
          <th>Aves muertas</th>
          <th>Descartes</th>
          <th>Observaciones</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {/* map crea una fila por cada registro; key ayuda a React a identificarlas */}
        {registros.map((registro) => (
          <FilaRegistro key={registro.id} registro={registro} onEliminar={onEliminar} />
        ))}
      </tbody>
    </table>
  );
}

export default TablaRegistros;
