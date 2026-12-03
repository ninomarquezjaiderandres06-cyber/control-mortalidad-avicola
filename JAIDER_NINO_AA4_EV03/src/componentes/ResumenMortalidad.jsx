/**
 * Muestra los totales de una lista de registros.
 * Props: registros (lista de registros de mortalidad).
 */
function ResumenMortalidad({ registros }) {
  // reduce recorre la lista y va sumando los valores
  const totalAvesMuertas = registros.reduce((suma, r) => suma + r.avesMuertas, 0);
  const totalDescartes = registros.reduce((suma, r) => suma + r.descartes, 0);

  return (
    <div className="resumen">
      <div className="resumen-dato">
        <span className="resumen-numero">{registros.length}</span>
        <span>Registros</span>
      </div>
      <div className="resumen-dato">
        <span className="resumen-numero">{totalAvesMuertas}</span>
        <span>Aves muertas</span>
      </div>
      <div className="resumen-dato">
        <span className="resumen-numero">{totalDescartes}</span>
        <span>Descartes</span>
      </div>
    </div>
  );
}

export default ResumenMortalidad;
