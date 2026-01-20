import { useState } from "react";
import { FaCheckCircle } from "react-icons/fa";

function Checkout() {
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <div className="container py-5 text-center">
        <FaCheckCircle size={80} className="text-success mb-3" />
        <h2 className="text-success">Order Placed Successfully!</h2>
        <p className="mt-3">
          Thank you for shopping with us. Your medicines will be
          delivered soon 🚚
        </p>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <h3 className="mb-4">Checkout</h3>

      <div className="row">
        {/* Shipping Form */}
        <div className="col-md-7">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h5 className="mb-3">Shipping Details</h5>

              <form onSubmit={handlePlaceOrder}>
                <div className="mb-3">
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    className="form-control"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Mobile Number</label>
                  <input
                    type="text"
                    className="form-control"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Address</label>
                  <textarea
                    className="form-control"
                    rows="3"
                    required
                  ></textarea>
                </div>

                <div className="mb-3">
                  <label className="form-label">City</label>
                  <input
                    type="text"
                    className="form-control"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Pincode</label>
                  <input
                    type="text"
                    className="form-control"
                    required
                  />
                </div>

                <button className="btn btn-success w-100 mt-2">
                  Place Order
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="col-md-5">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h5>Order Summary</h5>
              <hr />

              <div className="d-flex justify-content-between">
                <span>Items Total</span>
                <span>₹220</span>
              </div>

              <div className="d-flex justify-content-between">
                <span>Delivery</span>
                <span className="text-success">Free</span>
              </div>

              <hr />

              <div className="d-flex justify-content-between fw-bold">
                <span>Total Payable</span>
                <span>₹220</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
