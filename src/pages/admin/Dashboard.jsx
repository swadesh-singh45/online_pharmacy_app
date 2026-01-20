import Sidebar from "./Sidebar";
import AdminTopbar from "./AdminTopbar";
import { FaPills, FaShoppingCart, FaUsers, FaRupeeSign } from "react-icons/fa";

function Dashboard() {
  return (
    <div className="d-flex">
      <Sidebar />
      <AdminTopbar />

      {/* Right content */}
      <div
        className="p-4 w-100"
        style={{
          marginLeft: "240px",
          height: "100vh",
          overflowY: "auto", 
          marginTop:"60px",
        }}
      >
        <h3 className="mb-4">Admin Dashboard</h3>

        {/* Stats Cards */}
        <div className="row g-4">
          <div className="col-md-3">
            <div className="card shadow-sm border-0">
              <div className="card-body d-flex align-items-center">
                <FaPills size={35} className="text-primary me-3" />
                <div>
                  <h6 className="mb-0">Total Medicines</h6>
                  <h4 className="fw-bold">128</h4>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card shadow-sm border-0">
              <div className="card-body d-flex align-items-center">
                <FaShoppingCart size={35} className="text-success me-3" />
                <div>
                  <h6 className="mb-0">Total Orders</h6>
                  <h4 className="fw-bold">56</h4>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card shadow-sm border-0">
              <div className="card-body d-flex align-items-center">
                <FaUsers size={35} className="text-warning me-3" />
                <div>
                  <h6 className="mb-0">Total Users</h6>
                  <h4 className="fw-bold">342</h4>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card shadow-sm border-0">
              <div className="card-body d-flex align-items-center">
                <FaRupeeSign size={35} className="text-danger me-3" />
                <div>
                  <h6 className="mb-0">Revenue</h6>
                  <h4 className="fw-bold">₹18,450</h4>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity Section */}
        <div className="card shadow-sm border-0 mt-5">
          <div className="card-body">
            <h5 className="mb-3">Recent Orders</h5>

            <table className="table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>User</th>
                  <th>Status</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>#1023</td>
                  <td>Rahul</td>
                  <td>
                    <span className="badge bg-success">Delivered</span>
                  </td>
                  <td>₹540</td>
                </tr>
                <tr>
                  <td>#1024</td>
                  <td>Amit</td>
                  <td>
                    <span className="badge bg-warning">Pending</span>
                  </td>
                  <td>₹320</td>
                </tr>
                <tr>
                  <td>#1025</td>
                  <td>Neha</td>
                  <td>
                    <span className="badge bg-danger">Cancelled</span>
                  </td>
                  <td>₹210</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
