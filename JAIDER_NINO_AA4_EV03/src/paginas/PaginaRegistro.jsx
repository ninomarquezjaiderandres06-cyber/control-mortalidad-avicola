import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import FormularioRegistro from "../componentes/FormularioRegistro.jsx";
import Mensaje from "../componentes/Mensaje.jsx";

/**
 * Pantalla para registrar un registro nuevo (/registro)
 * o editar uno existente (/registro/:id).
 */
function PaginaRegistro({ registros, onGuardar }) {
  const { id } = useParams(); // id de la direccion, si existe
  const navegar = useNavigate();

  // Estado: mensaje para el usuario y un contador para limpiar el formulario
  const [mensaje, setMensaje] = useState(null);
  const [versionFormulario, setVersionFormulario] = useState(0);

  const esEdicion = id !== undefined;
  const registroAEditar = esEdicion ? registros.find((r) => r.id === Number(id)) : null;

  /** Guarda el registro y avisa al usuario. */
  function guardar(registro) {
    onGuardar(registro);
    if (esEdicion) {
      navegar("/reportes"); // al editar, vuelve a la lista
    } else {
      setMensaje({ texto: "Registro guardado correctamente", tipo: "exito" });
      setVersionFormulario((v) => v + 1); // cambia la key y limpia el formulario
    }
  }

  // Si se intenta editar un registro que no existe, se muestra un error
  if (esEdicion && !registroAEditar) {
    return (
      <section>
        <h1>Editar registro</h1>
        <Mensaje texto="El registro no existe" tipo="error" />
      </section>
    );
  }

  return (
    <section>
      <h1>{esEdicion ? `Editar registro #${id}` : "Nuevo registro de mortalidad"}</h1>
      <Mensaje texto={mensaje ? mensaje.texto : ""} tipo={mensaje ? mensaje.tipo : "exito"} />
      <FormularioRegistro
        key={versionFormulario}
        registroInicial={registroAEditar}
        onGuardar={guardar}
      />
    </section>
  );
}

export default PaginaRegistro;
