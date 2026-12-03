import { useState } from "react";
import { MAX_AVES, MAX_GALPONES, MAX_OBSERVACIONES } from "../constantes.js";

/** Devuelve la fecha de hoy en formato AAAA-MM-DD (hora local). */
function fechaHoy() {
  const hoy = new Date();
  const mes = String(hoy.getMonth() + 1).padStart(2, "0");
  const dia = String(hoy.getDate()).padStart(2, "0");
  return `${hoy.getFullYear()}-${mes}-${dia}`;
}

/** Revisa que un valor sea un numero entero dentro de un rango. */
function errorDeEntero(valor, minimo, maximo, nombre) {
  if (valor === "") {
    return `${nombre} es obligatorio`;
  }
  const numero = Number(valor);
  if (!Number.isInteger(numero)) {
    return `${nombre} debe ser un número entero`;
  }
  if (numero < minimo || numero > maximo) {
    return `${nombre} debe estar entre ${minimo} y ${maximo}`;
  }
  return "";
}

/** Valida todos los campos y devuelve un objeto con los errores encontrados. */
function validar(campos) {
  const errores = {};

  const errorGalpon = errorDeEntero(campos.galpon, 1, MAX_GALPONES, "El galpón");
  if (errorGalpon) errores.galpon = errorGalpon;

  if (!campos.fecha) {
    errores.fecha = "La fecha es obligatoria";
  } else if (campos.fecha > fechaHoy()) {
    errores.fecha = "La fecha no puede ser futura";
  }

  const errorAves = errorDeEntero(campos.avesMuertas, 0, MAX_AVES, "Las aves muertas");
  if (errorAves) errores.avesMuertas = errorAves;

  const errorDescartes = errorDeEntero(campos.descartes, 0, MAX_AVES, "Los descartes");
  if (errorDescartes) errores.descartes = errorDescartes;

  if (campos.observaciones.length > MAX_OBSERVACIONES) {
    errores.observaciones = `Máximo ${MAX_OBSERVACIONES} caracteres`;
  }

  return errores;
}

/**
 * Formulario para registrar o editar la mortalidad de un galpon.
 * Props:
 *  - registroInicial: registro a editar (o null si es uno nuevo)
 *  - onGuardar: funcion que recibe el registro validado
 */
function FormularioRegistro({ registroInicial, onGuardar }) {
  // Estado: valores de los campos (como texto) y errores de validacion
  const [campos, setCampos] = useState({
    galpon: registroInicial ? String(registroInicial.galpon) : "",
    fecha: registroInicial ? registroInicial.fecha : fechaHoy(),
    avesMuertas: registroInicial ? String(registroInicial.avesMuertas) : "0",
    descartes: registroInicial ? String(registroInicial.descartes) : "0",
    observaciones: registroInicial ? registroInicial.observaciones : "",
  });
  const [errores, setErrores] = useState({});

  /** Evento onChange: actualiza el campo que el usuario esta escribiendo. */
  function manejarCambio(evento) {
    const { name, value } = evento.target;
    setCampos((anteriores) => ({ ...anteriores, [name]: value }));
  }

  /** Evento onSubmit: valida y, si todo esta bien, entrega el registro. */
  function manejarEnvio(evento) {
    evento.preventDefault(); // evita que la pagina se recargue
    const erroresEncontrados = validar(campos);
    setErrores(erroresEncontrados);

    if (Object.keys(erroresEncontrados).length > 0) {
      return; // hay errores: no se guarda
    }

    onGuardar({
      id: registroInicial ? registroInicial.id : null,
      galpon: Number(campos.galpon),
      fecha: campos.fecha,
      avesMuertas: Number(campos.avesMuertas),
      descartes: Number(campos.descartes),
      observaciones: campos.observaciones.trim(),
    });
  }

  return (
    <form className="formulario" onSubmit={manejarEnvio} noValidate>
      <label htmlFor="galpon">Galpón (1-{MAX_GALPONES})</label>
      <input id="galpon" name="galpon" type="number" value={campos.galpon} onChange={manejarCambio} />
      {errores.galpon && <span className="error">{errores.galpon}</span>}

      <label htmlFor="fecha">Fecha</label>
      <input id="fecha" name="fecha" type="date" value={campos.fecha} onChange={manejarCambio} />
      {errores.fecha && <span className="error">{errores.fecha}</span>}

      <label htmlFor="avesMuertas">Aves muertas</label>
      <input id="avesMuertas" name="avesMuertas" type="number" value={campos.avesMuertas} onChange={manejarCambio} />
      {errores.avesMuertas && <span className="error">{errores.avesMuertas}</span>}

      <label htmlFor="descartes">Descartes</label>
      <input id="descartes" name="descartes" type="number" value={campos.descartes} onChange={manejarCambio} />
      {errores.descartes && <span className="error">{errores.descartes}</span>}

      <label htmlFor="observaciones">Observaciones</label>
      <textarea id="observaciones" name="observaciones" rows="3" value={campos.observaciones} onChange={manejarCambio} />
      {errores.observaciones && <span className="error">{errores.observaciones}</span>}

      <button className="boton" type="submit">Guardar</button>
    </form>
  );
}

export default FormularioRegistro;
