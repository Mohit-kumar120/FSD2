import { Link, useNavigate } from "react-router-dom";
import { getRole, logout } from "../utils/auth";

function Navbar() {
  const navigate = useNavigate();
  const role = getRole();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar">

      <h2>JWT RBAC Demo</h2>

      <div>

        <Link to="/dashboard">Dashboard</Link>

        {role === "Admin" && (
          <Link to="/admin">Admin</Link>
        )}

        {(role === "Admin" || role === "Editor") && (
          <Link to="/editor">Editor</Link>
        )}

        <Link to="/viewer">Viewer</Link>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>

      </div>

    </nav>
  );
}

export default Navbar;