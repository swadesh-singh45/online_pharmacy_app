import Sidebar from "./Sidebar";
import AdminTopbar from "./AdminTopbar";

function ManageMedicines() {
  const medicines = [
    {
      id: 1,
      name: "Paracetamol 500mg",
      price: 50,
      stock: 120,
      image: "/images/paracetamol.jpeg",
    },
    {
      id: 2,
      name: "Cough Syrup",
      price: 85,
      stock: 60,
      image: "/images/cough.jpeg",
    },
    {
      id: 3,
      name: "Vitamin C Tablets",
      price: 120,
      stock: 40,
      image: "/images/vitamin-c.jpeg",
    },
  ];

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
        <h3 className="mb-4">Manage Medicines</h3>

        <div className="card shadow-sm">
          <div className="card-body table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-dark">
                <tr>
                  <th>#</th>
                  <th>Image</th>
                  <th>Medicine Name</th>
                  <th>Price (₹)</th>
                  <th>Stock</th>
                  <th className="text-center">Actions</th>
                </tr>
              </thead>

              <tbody>
                {medicines.map((med, index) => (
                  <tr key={med.id}>
                    <td>{index + 1}</td>

                    <td>
                      <img
                        src={med.image}
                        alt={med.name}
                        style={{
                          width: "55px",
                          height: "55px",
                          objectFit: "cover",
                          borderRadius: "6px",
                        }}
                      />
                    </td>

                    <td>{med.name}</td>
                    <td>₹{med.price}</td>

                    <td>
                      {med.stock > 0 ? (
                        <span className="badge bg-success">
                          In Stock ({med.stock})
                        </span>
                      ) : (
                        <span className="badge bg-danger">Out of Stock</span>
                      )}
                    </td>

                    <td className="text-center">
                      <button className="btn btn-sm btn-outline-primary me-2">
                        Edit
                      </button>
                      <button className="btn btn-sm btn-outline-danger">
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {medicines.length === 0 && (
              <p className="text-center text-muted mt-3">
                No medicines found.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ManageMedicines;
