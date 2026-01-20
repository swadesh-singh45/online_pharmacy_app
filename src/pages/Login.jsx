import { Link } from "react-router-dom";

function Login() {
  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "80vh" }}>
      <div className="card shadow p-4" style={{ width: "400px" }}>
        <h4 className="text-center mb-3">Login</h4>

        <form>
          {/* Email */}
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter email"
            />
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter password"
            />
          </div>

          {/* Button */}
          <button type="submit" className="btn btn-primary w-100">
            Login
          </button>
        </form>

        {/* Extra */}
        <p className="text-center mt-3 small">
          Don’t have an account?{" "}
          <Link to="/register" className="text-primary text-decoration-none">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
