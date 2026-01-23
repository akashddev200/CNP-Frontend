import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  const isActive = (path) =>
    location.pathname === path
      ? "btn btn-light btn-sm me-2"
      : "btn btn-outline-light btn-sm me-2";

  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark shadow"
      style={{
        background: "linear-gradient(90deg, #0f2027, #203a43, #2c5364)",
      }}
    >
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          🏫 Campus News Portal
        </Link>

        <div className="d-flex">
          <Link className={isActive("/")} to="/">
            Student
          </Link>
          <Link
            className={
              location.pathname.startsWith("/admin")
                ? "btn btn-warning btn-sm"
                : "btn btn-outline-warning btn-sm"
            }
            to="/admin"
          >
            Admin
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
