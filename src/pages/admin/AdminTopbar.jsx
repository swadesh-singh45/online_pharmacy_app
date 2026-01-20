import {
  FaUserCircle,
  FaSignOutAlt,
  FaCog,
  FaKey,
  FaMoon,
  FaSun,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";

function AdminTopbar() {
  const navigate = useNavigate();
  const { dark, setDark } = useTheme();

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/admin");
  };

  return (
    <nav
      className={`navbar shadow-sm position-fixed top-0 ${
        dark ? "navbar-dark bg-dark" : "navbar-light bg-white"
      }`}
      style={{
        left: "240px",
        right: "0",
        height: "60px",
        zIndex: 1000,
      }}
    >
      <div className="container-fluid d-flex justify-content-end align-items-center gap-3">

        {/* 🌙 Dark / Light Toggle Button */}
        <button
          className="btn btn-outline-secondary"
          onClick={() => setDark(!dark)}
          title="Toggle theme"
        >
          {dark ? <FaSun /> : <FaMoon />}
        </button>

        {/* 👤 Admin Dropdown */}
        <div className="dropdown me-3">
          <button
            className={`btn dropdown-toggle d-flex align-items-center ${
              dark ? "btn-dark" : "btn-light"
            }`}
            type="button"
            data-bs-toggle="dropdown"
          >
            <FaUserCircle size={22} className="me-2" />
            Admin
          </button>

          <ul
            className={`dropdown-menu dropdown-menu-end shadow ${
              dark ? "bg-dark text-light" : ""
            }`}
          >
            <li>
              <button
                className="dropdown-item d-flex align-items-center"
                onClick={() => navigate("/admin/profile")}
              >
                <FaCog className="me-2" /> Profile Settings
              </button>
            </li>

            <li>
              <button
                className="dropdown-item d-flex align-items-center"
                onClick={() => navigate("/admin/change-password")}
              >
                <FaKey className="me-2" /> Change Password
              </button>
            </li>

            <li>
              <hr className="dropdown-divider" />
            </li>

            <li>
              <button
                className="dropdown-item text-danger d-flex align-items-center"
                onClick={handleLogout}
              >
                <FaSignOutAlt className="me-2" /> Logout
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default AdminTopbar;
