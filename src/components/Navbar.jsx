import { Link } from "react-router-dom";

function Navbar() {
  return (

    <nav className="navbar">

      <h2 className="logo">
        SMS
      </h2>

      <div className="nav-links">

        <Link to="/">Dashboard</Link>

        <Link to="/students">Students</Link>

        <Link to="/add-student">Add Student</Link>

      </div>

    </nav>

  );
}

export default Navbar;