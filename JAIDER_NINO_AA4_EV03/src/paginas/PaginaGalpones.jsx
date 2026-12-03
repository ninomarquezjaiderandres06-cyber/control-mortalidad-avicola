import TarjetaGalpon from "../componentes/TarjetaGalpon.jsx";
import { MAX_GALPONES } from "../constantes.js";

/** Pantalla con una tarjeta por cada galpon (del 1 al MAX_GALPONES). */
function PaginaGalpones({ registros }) {
  const numeros = Array.from({ length: MAX_GALPONES }, (_, i) => i + 1);

  return (
    <section>
      <h1>Galpones</h1>
      <div className="tarjetas">
        {numeros.map((numero) => {
          // Se filtran los registros de este galpon y se calculan sus totales
          const delGalpon = registros.filter((r) => r.galpon === numero);
          return (
            <TarjetaGalpon
              key={numero}
              numero={numero}
              totalAvesMuertas={delGalpon.reduce((suma, r) => suma + r.avesMuertas, 0)}
              totalDescartes={delGalpon.reduce((suma, r) => suma + r.descartes, 0)}
              cantidadRegistros={delGalpon.length}
            />
          );
        })}
      </div>
    </section>
  );
}

export default PaginaGalpones;
