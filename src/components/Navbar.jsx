import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm ">
      <div className="container">
        {/* Left: Brand + Nav Links */}
        <div className="d-flex align-items-center">
          <Link className="navbar-brand fw-bold me-4" to="/">
            Online Pharmacy
          </Link>

          <ul className="navbar-nav me-0 d-flex flex-row fw-bold">
            <li className="nav-item mx-2">
              <Link className="nav-link" to="/">Home</Link>
            </li>
            <li className="nav-item mx-2">
              <Link className="nav-link" to="/medicines">Medicines</Link>
            </li>
            <li className="nav-item mx-2">
              <Link className="nav-link" to="/health-products">Health Products</Link>
            </li>
          </ul>
        </div>

        {/* Center: Search Box */}
        <form className="d-none d-lg-flex mx-auto" style={{ width: "400px" }}>
          <input
            className="form-control me-2"
            type="search"
            placeholder="Search for products"
          />
          <button className="btn btn-outline-primary" type="submit">
            Search
          </button>
        </form>

        {/* Right: Cart + Login */}
        <div className="d-flex align-items-center">
          <Link className="nav-link position-relative me-3" to="/cart">
            🛒 Cart
            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
              0
            </span>
          </Link>

          <Link className="btn btn-primary" to="/login">
            Login
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="navbar-toggler ms-2"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarMobile"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        
      </div>
    </nav>
  );
}

export default Navbar;
