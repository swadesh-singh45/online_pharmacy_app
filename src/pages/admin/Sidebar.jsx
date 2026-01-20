import "./sidebar.css";
import { NavLink, useNavigate } from "react-router-dom";
import { FaHome, FaPlus, FaList, FaBox, FaSignOutAlt } from "react-icons/fa";

function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/admin");
  };

  const linkStyle = ({ isActive }) =>
    `sidebar-link ${isActive ? "active" : ""}`;

  return (
    <div className="sidebar">
      <h5 className="sidebar-title">Admin Panel</h5>

      <NavLink to="/admin/dashboard" className={linkStyle}>
        <FaHome className="icon" /> Dashboard
      </NavLink>

      <NavLink to="/admin/add-medicine" className={linkStyle}>
        <FaPlus className="icon" /> Add Medicine
      </NavLink>

      <NavLink to="/admin/manage-medicines" className={linkStyle}>
        <FaList className="icon" /> Manage Medicines
      </NavLink>

      <NavLink to="/admin/orders" className={linkStyle}>
        <FaBox className="icon" /> Orders
      </NavLink>

      <button className="sidebar-logout" onClick={handleLogout}>
        <FaSignOutAlt /> Logout
      </button>
    </div>
  );
}

export default Sidebar;
