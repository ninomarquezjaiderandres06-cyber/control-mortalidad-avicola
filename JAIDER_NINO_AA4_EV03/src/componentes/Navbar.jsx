import { NavLink } from "react-router-dom";

/**
 * Menu de navegacion. Se repite en todas las pantallas.
 * NavLink agrega la clase "active" al enlace de la pagina actual.
 */
function Navbar() {
  return (
    <nav className="navbar">
      <span className="navbar-titulo">Control de mortalidad avícola</span>
      <div className="navbar-enlaces">
        <NavLink to="/" end>Inicio</NavLink>
        <NavLink to="/galpones">Galpones</NavLink>
        <NavLink to="/registro" end>Registro</NavLink>
        <NavLink to="/reportes">Reportes</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
