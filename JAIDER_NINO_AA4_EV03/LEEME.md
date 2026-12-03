# Control de Mortalidad Avícola - Front-end con React (AA4-EV03)

Aplicación web hecha con **React + Vite** y **React Router**. Permite registrar la mortalidad diaria de cada galpón,
consultar reportes con filtro por galpón, editar y eliminar registros.

## Cómo ejecutarla
1. Instalar **Node.js 18 o superior** (https://nodejs.org).
2. En la carpeta del proyecto: `npm install`
3. Iniciar el servidor de desarrollo: `npm run dev`
4. Abrir en el navegador la dirección que muestra la consola (normalmente http://localhost:5173).

Los datos se guardan en el navegador (localStorage), por lo que no necesita servidor ni base de datos.

## Componentes
| Carpeta | Archivos |
|---|---|
| `src/` | `main.jsx`, `App.jsx`, `App.css`, `constantes.js` |
| `src/componentes/` | `Navbar`, `TarjetaGalpon`, `FormularioRegistro`, `Mensaje`, `FiltroGalpon`, `TablaRegistros`, `FilaRegistro`, `ResumenMortalidad` |
| `src/paginas/` | `PaginaInicio`, `PaginaGalpones`, `PaginaRegistro`, `PaginaReportes` |

## Estándares de codificación
- Componentes y archivos de componentes en PascalCase (`FormularioRegistro.jsx`).
- Funciones y variables en camelCase (`manejarCambio`, `totalAvesMuertas`).
- Constantes en MAYUSCULAS_CON_GUION_BAJO (`MAX_GALPONES`).
- Comentarios en cada componente y función, indentación de 2 espacios.
