import { Link } from "react-router";

function Navigation() {
  return (
    <nav>
      <Link to="/">Accueil</Link>
      <Link to="/competitions">Compétitions</Link>
    </nav>
  );
}

export default Navigation;