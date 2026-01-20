import { useParams } from "react-router-dom";
import { FaDownload, FaPrint } from "react-icons/fa";

function Invoice() {
  const { id } = useParams();

  const order = {
    id,
    date: "12 Jan 2026",
    customer: "Rahul Sharma",
    address: "Delhi, India",
    items: [
      { name: "Paracetamol 500mg", price: 50, qty: 2 },
      { name: "Vitamin C Tablets", price: 120, qty: 1 },
    ],
  };

  const total = order.items.reduce(
    (sum, i) => sum + i.price * i.qty,
    0
  );

  return (
    <div className="container py-5">
      <div className="card shadow border-0 p-4">

        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h3>🧾 Invoice</h3>
          <div>
            <button
              onClick={() => window.print()}
              className="btn btn-outline-secondary me-2"
            >
              <FaPrint /> Print
            </button>

            <button className="btn btn-dark">
              <FaDownload /> Download PDF
            </button>
          </div>
        </div>

        <hr />

        {/* Info */}
        <div className="row mb-4">
          <div className="col-md-6">
            <h6>From:</h6>
            <p className="mb-1 fw-bold">Online Pharmacy</p>
            <p className="mb-0">Mumbai, India</p>
          </div>

          <div className="col-md-6 text-end">
            <h6>To:</h6>
            <p className="mb-1 fw-bold">{order.customer}</p>
            <p className="mb-0">{order.address}</p>
          </div>
        </div>

        {/* Order Info */}
        <div className="mb-4">
          <p className="mb-1"><strong>Invoice ID:</strong> #{order.id}</p>
          <p className="mb-0"><strong>Date:</strong> {order.date}</p>
        </div>

        {/* Items */}
        <table className="table table-bordered">
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Medicine</th>
              <th>Price</th>
              <th>Qty</th>
              <th>Total</th>
            </tr>
          </thead>

          <tbody>
            {order.items.map((item, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{item.name}</td>
                <td>₹{item.price}</td>
                <td>{item.qty}</td>
                <td>₹{item.price * item.qty}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Total */}
        <div className="text-end mt-3">
          <h5>Total Amount: ₹{total}</h5>
        </div>

        <p className="text-center mt-4 text-muted">
          Thank you for shopping with Online Pharmacy 💊
        </p>
      </div>
    </div>
  );
}

export default Invoice;
