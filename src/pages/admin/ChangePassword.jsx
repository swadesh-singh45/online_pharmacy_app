import Sidebar from "./Sidebar";
import AdminTopbar from "./AdminTopbar";
import { useState } from "react";

function ChangePassword() {
  const [msg, setMsg] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setMsg("Password updated successfully (demo)");
  };

  return (
    <div>
      <Sidebar />
      <AdminTopbar />

      <div
        style={{
          marginLeft: "240px",
          marginTop: "60px",
          padding: "30px",
        }}
      >
        <h4 className="mb-4">Change Password</h4>

        <div className="card p-4 shadow" style={{ maxWidth: "500px" }}>
          {msg && <div className="alert alert-success">{msg}</div>}

          <form onSubmit={handleSubmit}>
            <input
              type="password"
              className="form-control mb-3"
              placeholder="Current Password"
              required
            />

            <input
              type="password"
              className="form-control mb-3"
              placeholder="New Password"
              required
            />

            <input
              type="password"
              className="form-control mb-3"
              placeholder="Confirm New Password"
              required
            />

            <button className="btn btn-dark w-100">
              Update Password
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ChangePassword;
