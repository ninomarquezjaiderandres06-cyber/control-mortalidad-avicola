/**
 * Aviso para el usuario (exito o error).
 * Props: texto (si esta vacio no se muestra nada) y tipo ("exito" o "error").
 */
function Mensaje({ texto, tipo }) {
  if (!texto) {
    return null;
  }
  return <p className={`mensaje mensaje-${tipo}`}>{texto}</p>;
}

export default Mensaje;
