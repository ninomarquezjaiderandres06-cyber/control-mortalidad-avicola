import { Link } from "react-router-dom";

/**
 * Una fila de la tabla de registros. Se repite por cada registro.
 * Props: registro y onEliminar (funcion que recibe el id a eliminar).
 */
function FilaRegistro({ registro, onEliminar }) {
  /** Pide confirmacion antes de eliminar. */
  function confirmarEliminar() {
    if (window.confirm("¿Eliminar este registro?")) {
      onEliminar(registro.id);
    }
  }

  return (
    <tr>
      <td>{registro.id}</td>
      <td>{registro.galpon}</td>
      <td>{registro.fecha}</td>
      <td>{registro.avesMuertas}</td>
      <td>{registro.descartes}</td>
      <td>{registro.observaciones}</td>
      <td>
        <Link className="boton" to={`/registro/${registro.id}`}>Editar</Link>
        {/* Evento onClick: se dispara al hacer clic */}
        <button className="boton boton-peligro" onClick={confirmarEliminar}>Eliminar</button>
      </td>
    </tr>
  );
}

export default FilaRegistro;
