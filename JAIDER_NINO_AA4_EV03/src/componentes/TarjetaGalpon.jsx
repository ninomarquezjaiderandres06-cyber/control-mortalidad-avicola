import { Link } from "react-router-dom";

/**
 * Tarjeta con el resumen de un galpon. Se repite una vez por galpon.
 * Props: numero, totalAvesMuertas, totalDescartes, cantidadRegistros.
 */
function TarjetaGalpon({ numero, totalAvesMuertas, totalDescartes, cantidadRegistros }) {
  return (
    <div className="tarjeta-galpon">
      <h3>Galpón {numero}</h3>
      <p>Aves muertas: <strong>{totalAvesMuertas}</strong></p>
      <p>Descartes: <strong>{totalDescartes}</strong></p>
      <p>Registros: <strong>{cantidadRegistros}</strong></p>
      <Link className="boton" to={`/reportes?galpon=${numero}`}>Ver registros</Link>
    </div>
  );
}

export default TarjetaGalpon;
