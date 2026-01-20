import Sidebar from "./Sidebar";
import AdminTopbar from "./AdminTopbar";

function AddMedicine() {
  return (
    <div className="d-flex">
      <Sidebar />
      <AdminTopbar />

      {/* Main Content */}
      <div
        className="p-4 w-100"
        style={{
          marginLeft: "240px",
          height: "100vh",
          overflowY: "auto",
          marginTop:"60px",
        }}
      >
        <h3 className="mb-4">Add Medicine</h3>

        <div className="card shadow-sm p-4" style={{ maxWidth: "700px" }}>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Medicine Name</label>
              <input
                className="form-control"
                placeholder="Enter medicine name"
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Price (₹)</label>
              <input
                type="number"
                className="form-control"
                placeholder="Enter price"
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Stock</label>
              <input
                type="number"
                className="form-control"
                placeholder="Enter stock"
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Category</label>
              <select className="form-select">
                <option>Select category</option>
                <option>Fever</option>
                <option>Pain Relief</option>
                <option>Cough & Cold</option>
                <option>Diabetes</option>
              </select>
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">Description</label>
            <textarea
              className="form-control"
              rows="3"
              placeholder="Enter description"
            ></textarea>
          </div>

          <div className="mb-3">
            <label className="form-label">Medicine Image</label>
            <input type="file" className="form-control" />
          </div>

          <button className="btn btn-primary">Save Medicine</button>
        </div>
      </div>
    </div>
  );
}

export default AddMedicine;
