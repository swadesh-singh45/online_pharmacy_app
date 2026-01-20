import Sidebar from "./Sidebar";
import AdminTopbar from "./AdminTopbar";

function ProfileSettings() {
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
        <h4 className="mb-4">Profile Settings</h4>

        <div className="card p-4 shadow" style={{ maxWidth: "500px" }}>
          <input
            className="form-control mb-3"
            placeholder="Admin Name"
            defaultValue="Admin"
          />

          <input
            className="form-control mb-3"
            placeholder="Admin Email"
            defaultValue="admin@gmail.com"
          />

          <button className="btn btn-dark w-100">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProfileSettings;
