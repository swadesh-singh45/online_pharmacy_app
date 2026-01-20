import { FaBoxOpen, FaTruck, FaCheckCircle } from "react-icons/fa";

function MyOrders() {
  const orders = [
    {
      id: 1012,
      date: "15 Jan 2026",
      status: "Delivered",
      total: 540,
      items: [
        {
          name: "Paracetamol 500mg",
          price: 50,
          qty: 2,
          image: "https://via.placeholder.com/70",
        },
        {
          name: "Vitamin C Tablets",
          price: 120,
          qty: 1,
          image: "https://via.placeholder.com/70",
        },
      ],
    },
    {
      id: 1013,
      date: "18 Jan 2026",
      status: "Shipped",
      total: 320,
      items: [
        {
          name: "Cough Syrup",
          price: 85,
          qty: 2,
          image: "https://via.placeholder.com/70",
        },
      ],
    },
  ];

  const statusBadge = (status) => {
    if (status === "Delivered") return "bg-success";
    if (status === "Shipped") return "bg-primary";
    return "bg-warning";
  };

  return (
    <div className="container py-5">
      <h3 className="mb-4">My Orders</h3>

      {orders.map((order) => (
        <div key={order.id} className="card shadow-sm border-0 mb-4">
          <div className="card-body">
            {/* Order Header */}
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div>
                <strong>Order #{order.id}</strong>
                <div className="text-muted small">
                  Ordered on {order.date}
                </div>
              </div>

              <span className={`badge ${statusBadge(order.status)}`}>
                {order.status}
              </span>
            </div>

            <hr />

            {/* Items */}
            {order.items.map((item, index) => (
              <div
                key={index}
                className="d-flex align-items-center mb-3"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  width="70"
                  className="me-3 rounded"
                />

                <div className="flex-grow-1">
                  <h6 className="mb-1">{item.name}</h6>
                  <small className="text-muted">
                    Qty: {item.qty}
                  </small>
                </div>

                <strong>₹{item.price * item.qty}</strong>
              </div>
            ))}

            <hr />

            {/* Footer */}
            <div className="d-flex justify-content-between align-items-center">
              <strong>Total: ₹{order.total}</strong>

              <div className="text-muted small">
                {order.status === "Delivered" && (
                  <>
                    <FaCheckCircle className="text-success me-1" />
                    Delivered Successfully
                  </>
                )}
                {order.status === "Shipped" && (
                  <>
                    <FaTruck className="text-primary me-1" />
                    On the way
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default MyOrders;
