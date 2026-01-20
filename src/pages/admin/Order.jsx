import { useState } from "react";
import Sidebar from "./Sidebar";
import AdminTopbar from "./AdminTopbar";

function Orders() {
  const [orders, setOrders] = useState([
    { id: 101, user: "Rahul", status: "Delivered", amount: 540 },
    { id: 102, user: "Amit", status: "Pending", amount: 320 },
    { id: 103, user: "Neha", status: "Cancelled", amount: 210 },
    { id: 104, user: "Pooja", status: "Pending", amount: 410 },
  ]);

  const handleStatusChange = (id, newStatus) => {
    const updatedOrders = orders.map((order) =>
      order.id === id ? { ...order, status: newStatus } : order
    );
    setOrders(updatedOrders);
  };

  const getStatusBadge = (status) => {
    if (status === "Delivered") return "success";
    if (status === "Pending") return "warning";
    if (status === "Cancelled") return "danger";
    return "secondary";
  };

  return (
    <div className="d-flex">
      <Sidebar />
      <AdminTopbar />
      <div
        className="p-4 w-100"
        style={{
          marginLeft: "240px",
          height: "100vh",
          overflowY: "auto",
          marginTop:"60px",
        }}
      >
        <h3 className="mb-4">Orders Management</h3>

        <div className="card shadow-sm border-0">
          <div className="card-body table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-dark">
                <tr>
                  <th>Order ID</th>
                  <th>User</th>
                  <th>Status</th>
                  <th>Update Status</th>
                  <th>Amount</th>
                </tr>
              </thead>

              <tbody>
                {orders.map((order) => (
                  <tr key={order.id}>
                    <td>#{order.id}</td>
                    <td>{order.user}</td>

                    <td>
                      <span
                        className={`badge bg-${getStatusBadge(order.status)}`}
                      >
                        {order.status}
                      </span>
                    </td>

                    <td style={{ width: "160px" }}>
                      <select
                        className="form-select form-select-sm"
                        value={order.status}
                        onChange={(e) =>
                          handleStatusChange(order.id, e.target.value)
                        }
                      >
                        <option>Pending</option>
                        <option>Delivered</option>
                        <option>Cancelled</option>
                      </select>
                    </td>

                    <td>₹{order.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {orders.length === 0 && (
              <p className="text-center text-muted mt-3">
                No orders found.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Orders;
