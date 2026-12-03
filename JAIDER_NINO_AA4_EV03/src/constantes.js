// Constantes compartidas por toda la aplicacion (reglas del negocio)
export const MAX_GALPONES = 8;
export const MAX_AVES = 28000;
export const MAX_OBSERVACIONES = 255;
export const CLAVE_ALMACENAMIENTO = "registrosMortalidad";

// Registros de ejemplo con los que arranca la aplicacion la primera vez
export const DATOS_INICIALES = [
  { id: 1, galpon: 1, fecha: "2026-11-01", avesMuertas: 12, descartes: 2, observaciones: "Dia normal" },
  { id: 2, galpon: 2, fecha: "2026-11-01", avesMuertas: 8, descartes: 1, observaciones: "Sin novedad" },
  { id: 3, galpon: 3, fecha: "2026-11-02", avesMuertas: 25, descartes: 4, observaciones: "Calor fuerte" },
  { id: 4, galpon: 1, fecha: "2026-11-02", avesMuertas: 10, descartes: 0, observaciones: "" },
];
